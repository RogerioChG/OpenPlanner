import { activeImportResult } from '@/services/importTypes';
import { clearRecovery, fullRecoverySave, loadRecovery, saveRecovery } from '@/services/recovery/recoveryStore';
import { readXER } from '@/services/xer/xerReader';
import { detectXerExportLoss } from '@/services/xerExportLoss';
import { decodeXerSourceArchive, sha256Hex } from '@/services/xerSourceArchive';
import { createAppStore, type AppState } from '@/state/appStore';
import { payloadFromImport, type RecoveryDocInput } from '@/state/documentContract';
import { readRecoveryEntry } from '@/state/readRecoveryDocument';
import { recoveryArchivesOf, xerArchiveRef } from './recoveryArchiveRefs';
import { opnRecoverySnapshot } from '@/services/recovery/recoveryOpnSnapshot';
import { opnRoundTrip } from './opnRoundTrip';
import { installFakeRecoveryIndexedDb } from './fakeRecoveryIndexedDb';
import { checkVoltooid } from './checkKit';

declare const process: { env: Record<string, string | undefined>; exit(code: number): never };

const mutantNames = [
  'import-hydrate',
  'run-cpm',
  'snapshot-undo-redo',
  'document-switch',
  'duplicate',
  'recovery-write-load-restore',
] as const;
type MutantName = typeof mutantNames[number];
const mutant = process.env.OPS_XER_RETENTION_MUTANT as MutantName | undefined;
if (mutant && !mutantNames.includes(mutant)) throw new Error(`Onbekende retentiemutant: ${mutant}`);

const failures: string[] = [];
let checks = 0;
const normalize = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [
      key, normalize((value as Record<string, unknown>)[key]),
    ]));
  }
  return value;
};
const firstDifference = (actual: unknown, expected: unknown, path = '$'): string => {
  const left = normalize(actual);
  const right = normalize(expected);
  if (JSON.stringify(left) === JSON.stringify(right)) return path;
  if (Array.isArray(left) && Array.isArray(right)) {
    const size = Math.max(left.length, right.length);
    for (let index = 0; index < size; index += 1) {
      if (JSON.stringify(left[index]) !== JSON.stringify(right[index])) {
        return firstDifference(left[index], right[index], `${path}[${index}]`);
      }
    }
  }
  if (left && right && typeof left === 'object' && typeof right === 'object') {
    const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
    for (const key of keys) {
      const leftValue = (left as Record<string, unknown>)[key];
      const rightValue = (right as Record<string, unknown>)[key];
      if (JSON.stringify(leftValue) !== JSON.stringify(rightValue)) {
        return firstDifference(leftValue, rightValue, `${path}.${key}`);
      }
    }
  }
  return path;
};
const equal = (label: string, actual: unknown, expected: unknown) => {
  checks += 1;
  if (JSON.stringify(normalize(actual)) !== JSON.stringify(normalize(expected))) {
    failures.push(`${label}: inhoud wijkt af bij ${firstDifference(actual, expected)}`);
  }
};
const truthy = (label: string, value: boolean) => {
  checks += 1;
  if (!value) failures.push(`${label}: voorwaarde is niet vervuld`);
};

installFakeRecoveryIndexedDb();

const unknownPayload = 'onbekende-bronwaarde-'.repeat(24_000);
const bytes = new TextEncoder().encode([
  'ERMHDR\t23.12\t2025-12-31\t\t\t\t\t\tEUR',
  '%T\tCURRTYPE',
  '%F\tcurr_short_name\tdecimal_symbol\tdigit_group_symbol',
  '%R\tEUR\tcomma\tperiod',
  '%T\tPROJECT',
  '%F\tproj_id\tproj_short_name\tclndr_id\tlast_recalc_date',
  '%R\tP-RET\tBronretentie\tC-RET\t2025-12-31 08:00',
  '%T\tSCHEDOPTIONS',
  '%F\tschedoptions_id\tproj_id\tsched_use_expect_end_flag',
  '%R\tSO-RET\tP-RET\tY',
  '%R\tSO-DUP\tP-RET\tY',
  '%T\tCALENDAR',
  '%F\tclndr_id\tclndr_name\tclndr_type\tday_hr_cnt\tweek_hr_cnt\tclndr_data',
  '%R\tC-RET\tBronkalender\tCA_Base\t\t40\t(0||CalendarData()((0||DaysOfWeek()((0||1()())(0||2()((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||3()((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||4()((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||5()((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||6()((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||7()())))(0||Exceptions()((0||0(d|46025)())(0||1(d|46027)())(0||2(d|46027)())(0||3(d|46028)((0||0(s|08:00|f|12:00)())(0||1(s|13:00|f|17:00)())))(0||4(d|46027)())))))',
  '%T\tTASK',
  '%F\ttask_id\tproj_id\tclndr_id\ttask_code\ttask_name\ttask_type\tduration_type\tstatus_code\tcomplete_pct_type\tcomplete_pct\ttarget_drtn_hr_cnt\tremain_drtn_hr_cnt\ttarget_start_date\ttarget_end_date\texpect_end_date\tsuspend_date\tresume_date\tfuture_vendor_field',
  '%R\tT-PRED\tP-RET\tC-RET\tPRED\tVoorganger\tTT_Task\tDT_FixedDUR2\tTK_NotStart\tCP_Drtn\t0\t8\t8\t2025-12-31 08:00\t2025-12-31 17:00\t2025-12-31 17:00\t2025-12-31 10:00\t2025-12-31 12:00\tbehouden-A',
  '%R\tT-SUCC\tP-RET\tC-RET\tSUCC\tOpvolger\tTT_Task\tDT_FixedDUR2\tTK_NotStart\tCP_Drtn\t0\t8\t8\t2025-12-31 17:00\t2026-01-01 17:00\t2026-01-01 17:00\t2026-01-01 10:00\t2026-01-01 12:00\tbehouden-B',
  '%T\tTASKPRED',
  '%F\ttask_pred_id\ttask_id\tpred_task_id\tproj_id\tpred_proj_id\tpred_type\tlag_hr_cnt',
  '%R\tREL-RET\tT-SUCC\tT-PRED\tP-RET\tP-RET\tPR_FS\t0',
  '%T\tRSRC',
  '%F\trsrc_id\trsrc_name\trsrc_type\tclndr_id\tdef_qty_per_hr',
  '%R\tR-RET\tVakman\tRT_Labor\tC-RET\t1',
  '%T\tTASKRSRC',
  '%F\ttaskrsrc_id\tproj_id\ttask_id\trsrc_id\ttarget_qty_per_hr\tremain_qty\ttarget_qty',
  '%R\tAS-RET\tP-RET\tT-SUCC\tR-RET\t1\t8\t8',
  '%T\tACTVTYPE',
  '%F\tactv_code_type_id\tactv_code_type\tseq_num',
  '%R\tTYPE-RET\tFase\t1',
  '%T\tACTVCODE',
  '%F\tactv_code_id\tactv_code_type_id\tshort_name\tseq_num',
  '%R\tVALUE-RET\tTYPE-RET\tBouw\t1',
  '%T\tTASKACTV',
  '%F\tproj_id\ttask_id\tactv_code_type_id\tactv_code_id',
  '%R\tP-RET\tT-SUCC\tTYPE-RET\tVALUE-RET',
  '%T\tUDFTYPE',
  '%F\tudf_type_id\ttable_name\tudf_type_label\tlogical_data_type',
  '%R\tUDF-RET\tTASK\tBronlabel\tFT_STATICTYPE',
  '%T\tUDFVALUE',
  '%F\tudf_type_id\tproj_id\tfk_id\tudf_text',
  '%R\tUDF-RET\tP-RET\tT-SUCC\tNiet verliezen',
  '%T\tVENDOR_UNKNOWN',
  '%F\tvendor_payload',
  '%R\t' + unknownPayload,
  '%E',
].join('\r\n'));

const expectedP6 = {
  taskFields: [
    { p6DurationType: 'DT_FixedDUR2', p6ActivityType: 'TT_Task', p6ProjectId: 'P-RET', p6TaskId: 'T-PRED', p6ExplicitTargetWindow: true, p6CompletePctType: 'CP_Drtn', p6ExpectedFinish: '2025-12-31T17:00', p6SuspendResume: true },
    { p6DurationType: 'DT_FixedDUR2', p6ActivityType: 'TT_Task', p6ProjectId: 'P-RET', p6TaskId: 'T-SUCC', p6ExplicitTargetWindow: true, p6CompletePctType: 'CP_Drtn', p6ExpectedFinish: '2026-01-01T17:00', p6SuspendResume: true },
  ],
  calendar: {
    p6Source: 'XER',
    p6NonWorkPenaltyDates: ['2026-01-03', '2026-01-05'],
    p6NonWorkPenaltyDatesState: 'VALID_VALUES',
  },
  sequenceBoundary: [true],
};
const expectedLossCategories = [
  'exact-source-bytes',
  'unknown-tables-and-fields',
  'typed-diagnostics',
  'udfs',
  'activity-codes',
  'raw-curves-and-assignment-quantities',
  'schedule-options-and-provenance',
];

type SourceState = Pick<AppState,
  | 'xerSourceArchive' | 'xerSourceProjectId' | 'xerImportMetadata'
  | 'project' | 'calendar' | 'calendars' | 'tasks' | 'sequences'
  | 'assignments' | 'activityCodeTypes' | 'customFieldDefs'
  | 'baselines' | 'activeBaselineId'
>;
const lossCategories = (state: SourceState) =>
  detectXerExportLoss('p6', {
    sourceArchive: state.xerSourceArchive,
    importMetadata: state.xerImportMetadata,
    project: state.project,
    tasks: state.tasks,
    sequences: state.sequences,
    assignments: state.assignments,
    calendar: state.calendar,
    resourceCalendars: state.calendars,
    activityCodeTypes: state.activityCodeTypes,
    customFieldDefs: state.customFieldDefs,
    baselines: state.baselines,
    activeBaselineId: state.activeBaselineId,
  })[0]?.categories ?? [];

const chunkPins = (chunks: readonly string[]) => chunks.map((chunk, index) => ({
  index,
  base64Length: chunk.length,
  sha256: sha256Hex(new TextEncoder().encode(chunk)),
}));
const taskP6Fields = (state: SourceState) => state.tasks
  .map(task => ({
    p6DurationType: task.p6DurationType,
    p6ActivityType: task.p6ActivityType,
    p6ProjectId: task.p6ProjectId,
    p6TaskId: task.p6TaskId,
    p6ExplicitTargetWindow: task.p6ExplicitTargetWindow,
    p6CompletePctType: task.p6CompletePctType,
    p6ExpectedFinish: task.p6ExpectedFinish,
    p6SuspendResume: task.p6SuspendResume,
  }))
  .sort((a, b) => (a.p6TaskId ?? '').localeCompare(b.p6TaskId ?? ''));
const p6Projection = (state: SourceState) => ({
  taskFields: taskP6Fields(state),
  calendar: {
    p6Source: state.calendar.p6Source,
    p6NonWorkPenaltyDates: state.calendar.p6NonWorkPenaltyDates,
    p6NonWorkPenaltyDatesState: state.calendar.p6NonWorkPenaltyDatesState,
  },
  sequenceBoundary: state.sequences.map(sequence => sequence.p6StartAtPredecessorFinishBoundary),
});
const sourceSignature = (state: SourceState) => {
  const archive = state.xerSourceArchive;
  if (!archive) throw new Error('P0-fixture verloor het XER-bronarchief');
  const decoded = decodeXerSourceArchive(archive);
  return {
    raw: {
      byteLength: decoded.byteLength,
      sha256: sha256Hex(decoded),
      archiveSha256: archive.sha256,
      chunks: chunkPins(archive.byteChunks),
    },
    selector: state.xerSourceProjectId,
    diagnostics: archive.diagnostics,
    importMetadata: state.xerImportMetadata,
    readModel: {
      schemaVersion: archive.readModel.schemaVersion,
      numberFormat: archive.readModel.numberFormat,
      scheduleRows: archive.readModel.scheduleOptionsSourceArchive.rows,
      scheduleDiagnostics: archive.readModel.scheduleOptionsSourceArchive.diagnostics,
      resourceCatalog: archive.readModel.resourceCatalog,
      metadataCatalog: archive.readModel.metadataCatalog,
      taskSourceRowsByProject: archive.readModel.taskSourceRowsByProject,
    },
    p6: p6Projection(state),
    lossDetectorInput: {
      archiveSha256: archive.sha256,
      selector: state.xerSourceProjectId,
      importSourceProjectId: state.xerImportMetadata?.sourceProjectId,
      taskFields: taskP6Fields(state),
      sequenceBoundary: state.sequences.map(sequence => sequence.p6StartAtPredecessorFinishBoundary),
    },
    lossCategories: lossCategories(state),
  };
};
const scheduleProjection = (state: AppState) => state.tasks
  .map(task => ({
    id: task.id,
    duration: task.time.scheduleDuration,
    durationMinutes: task.time.durationMinutes,
    scheduleStart: task.time.scheduleStart,
    scheduleFinish: task.time.scheduleFinish,
    earlyStart: task.time.earlyStart,
    earlyFinish: task.time.earlyFinish,
    lateStart: task.time.lateStart,
    lateFinish: task.time.lateFinish,
    freeFloat: task.time.freeFloat,
    totalFloat: task.time.totalFloat,
  }))
  .sort((a, b) => a.id.localeCompare(b.id));

const directActive = activeImportResult(readXER(bytes));
equal('0 readXER leidt kalenderstate, kalenderbron en sequence-boundary uit bronregels af',
  p6Projection(payloadFromImport(directActive, null)), expectedP6);

let hydrateInput = directActive;
if (mutant === 'import-hydrate') {
  hydrateInput = {
    ...directActive,
    xerSourceArchive: directActive.xerSourceArchive && {
      ...directActive.xerSourceArchive,
      readModel: {
        ...directActive.xerSourceArchive.readModel,
        numberFormat: { decimal: '.', group: ',', source: 'default' as const, currencyCode: 'USD' },
      },
    },
  };
}
const app = createAppStore();
const state = () => app.getState();
state().applyLoadedProject(hydrateInput, {
  filePath: null,
  fileHandle: null,
  recompute: false,
  fit: false,

  linkedOpen: true,
});
const baseline = sourceSignature(state());
equal('1 import/hydrate pinnt exact drie bronchunks', baseline.raw.chunks.length, 3);
equal('2 import/hydrate pinnt onbekend, diagnostics, CURRTYPE, bronrijen en catalogi', {
  unknownTables: baseline.diagnostics.file.tableReport.unknownTables,
  unknownFields: baseline.diagnostics.file.tableReport.unknownFields,
  numberFormat: baseline.readModel.numberFormat,
  scheduleRows: baseline.readModel.scheduleRows.length,
  scheduleDiagnostics: baseline.readModel.scheduleDiagnostics.length,
  resourceRows: baseline.readModel.resourceCatalog.rows.assignments.length,
  metadataTypes: baseline.readModel.metadataCatalog.activityCodeTypes.length,
  taskProjects: Object.keys(baseline.readModel.taskSourceRowsByProject),
}, {
  unknownTables: [{ name: 'VENDOR_UNKNOWN', rows: 1 }],
  unknownFields: [{ table: 'TASK', name: 'future_vendor_field', rows: 2 }],
  numberFormat: { decimal: ',', group: '.', source: 'currtype', currencyCode: 'EUR' },
  scheduleRows: 3,
  scheduleDiagnostics: 1,
  resourceRows: 1,
  metadataTypes: 1,
  taskProjects: ['P-RET'],
});
equal('3 import/hydrate pinnt alle P6-provenance', baseline.p6, expectedP6);
equal('4 import/hydrate herberekent alle losscategorieën', baseline.lossCategories, expectedLossCategories);
const retains = (label: string, source: SourceState = state()) =>
  equal(label, sourceSignature(source), baseline);

state().runCPM();
const beforeEdit = scheduleProjection(state());
const predecessor = state().tasks.find(task => task.p6TaskId === 'T-PRED');
if (!predecessor) throw new Error('P0-fixture mist de voorganger');
state().updateTask(predecessor.id, {
  time: { ...predecessor.time, scheduleDuration: 3, durationMinutes: 1_440 },
});
if (mutant !== 'run-cpm') state().runCPM();
const afterEdit = scheduleProjection(state());
truthy('5 live edit verandert CPM-relevante duurinvoer',
  afterEdit.some((task, index) =>
    task.duration !== beforeEdit[index]?.duration
    || task.durationMinutes !== beforeEdit[index]?.durationMinutes));
truthy('6 runCPM verandert minstens één afgeleide datum of float',
  afterEdit.some((task, index) =>
    task.earlyStart !== beforeEdit[index]?.earlyStart
    || task.earlyFinish !== beforeEdit[index]?.earlyFinish
    || task.lateStart !== beforeEdit[index]?.lateStart
    || task.lateFinish !== beforeEdit[index]?.lateFinish
    || task.freeFloat !== beforeEdit[index]?.freeFloat
    || task.totalFloat !== beforeEdit[index]?.totalFloat));
retains('7 live edit/runCPM behoudt bytes, digest, chunks en alle bronvelden');

state().undo();
equal('8 undo herstelt live invoer en afgeleide toestand exact', scheduleProjection(state()), beforeEdit);
if (mutant === 'snapshot-undo-redo') app.setState({ xerSourceProjectId: null });
retains('9 undo herstelt ook de volledige bronretentie');
if (mutant === 'snapshot-undo-redo') app.setState({ xerSourceProjectId: 'P-RET' });
state().redo();
equal('10 redo zet live invoer en afgeleide toestand exact terug', scheduleProjection(state()), afterEdit);
retains('11 redo zet de volledige bronretentie exact terug');

const sourceDocumentId = state().activeDocumentId;
state().newDocument();
const temporaryDocumentId = state().activeDocumentId;
state().switchDocument(sourceDocumentId);
if (mutant === 'document-switch') app.setState({ xerSourceProjectId: null });
retains('12 documentwissel behoudt de volledige bronretentie');
if (mutant === 'document-switch') app.setState({ xerSourceProjectId: 'P-RET' });
state().closeDocument(temporaryDocumentId);
equal('13 documentwissel houdt exact het brondocument open', {
  count: state().documents.length,
  ids: state().documents.map(document => document.id),
  activeId: state().activeDocumentId,
}, { count: 1, ids: [sourceDocumentId], activeId: sourceDocumentId });

const duplicateId = state().duplicateDocument('Bronretentie-kopie');
const sourcePayload = state().documents.find(document => document.id === sourceDocumentId)?.payload;
if (!sourcePayload) throw new Error('Duplicatie verloor bronpayload');
equal('14 duplicatie maakt precies één unieke document-id', {
  count: state().documents.length,
  uniqueIds: new Set(state().documents.map(document => document.id)).size,
  activeId: state().activeDocumentId,
}, { count: 2, uniqueIds: 2, activeId: duplicateId });
truthy('15 duplicatie deelt alleen het immutable XER-archief',
  sourcePayload.xerSourceArchive === state().xerSourceArchive
  && sourcePayload.project !== state().project
  && sourcePayload.tasks !== state().tasks
  && sourcePayload.sequences !== state().sequences
  && sourcePayload.resources !== state().resources
  && sourcePayload.assignments !== state().assignments
  && sourcePayload.calendars !== state().calendars
  && sourcePayload.activityCodeTypes !== state().activityCodeTypes
  && sourcePayload.customFieldDefs !== state().customFieldDefs);
const duplicateTask = state().tasks.find(task => task.p6TaskId === 'T-PRED');
const sourceTaskName = sourcePayload.tasks.find(task => task.p6TaskId === 'T-PRED')?.name;
if (!duplicateTask) throw new Error('Duplicatie verloor voorganger');
state().updateTask(duplicateTask.id, { name: 'Alleen in kopie' });
equal('16 mutatie in kopie raakt brondocument niet',
  sourcePayload.tasks.find(task => task.p6TaskId === 'T-PRED')?.name, sourceTaskName);
if (mutant === 'duplicate') app.setState({ xerSourceProjectId: null });
retains('17 duplicatie behoudt de volledige bronretentie');
if (mutant === 'duplicate') app.setState({ xerSourceProjectId: 'P-RET' });

const openDocs = state().getOpenDocumentPayloads();
const recoveryWrites = await Promise.all(openDocs.map(async document => ({
  id: document.id,
  ifc: await opnRecoverySnapshot(document.payload),
  filePath: null,
  isDirty: true,
  datesAsRecorded: false,
  ...xerArchiveRef(document.payload),
})));
const expectedRecovery = recoveryWrites.map((document, index) => ({
  id: document.id,
  ifcSha256: sha256Hex(new TextEncoder().encode(document.ifc)),
  source: sourceSignature(openDocs[index]!.payload),
}));
await clearRecovery();
if (mutant !== 'recovery-write-load-restore') {
  await saveRecovery(fullRecoverySave(duplicateId, recoveryWrites, recoveryArchivesOf(openDocs.map(document => document.payload))));
}
const loadedRecovery = await loadRecovery();
equal('18 recovery write/load pinnt exacte aantallen, ids, actieve id en .opn-inhoud', {
  count: loadedRecovery.docs.length,
  ids: loadedRecovery.docs.map(document => document.id),
  activeId: loadedRecovery.activeDocumentId,
  ifcSha256: loadedRecovery.docs.map(document => sha256Hex(new TextEncoder().encode(document.ifc))),
}, {
  count: expectedRecovery.length,
  ids: expectedRecovery.map(document => document.id),
  activeId: duplicateId,
  ifcSha256: expectedRecovery.map(document => document.ifcSha256),
});
const recoveryShapeOk =
  loadedRecovery.docs.length === expectedRecovery.length
  && loadedRecovery.docs.every((document, index) => document.id === expectedRecovery[index]?.id);
const loadedInputs = (await Promise.all(loadedRecovery.docs.map(document => readRecoveryEntry(document))))
  .filter((input): input is RecoveryDocInput => input !== null);
if (recoveryShapeOk) {
  loadedInputs.forEach((input, index) => {
    equal(`19 recovery load pinnt bronhandtekening document ${index + 1}`,
      sourceSignature(payloadFromImport(input, null)), expectedRecovery[index]!.source);
  });
}
const recoveredApp = createAppStore();
const initialFreshDocumentId = recoveredApp.getState().activeDocumentId;
recoveredApp.getState().newDocument();
const freshDocumentId = recoveredApp.getState().activeDocumentId;
recoveredApp.getState().closeDocument(initialFreshDocumentId);
if (recoveryShapeOk) {
  recoveredApp.getState().restoreDocuments(loadedInputs, duplicateId);
}
equal('20 recovery restore vervangt de verse lege toestand volledig', {
  count: recoveredApp.getState().documents.length,
  ids: recoveredApp.getState().documents.map(document => document.id),
  activeId: recoveredApp.getState().activeDocumentId,
  freshIdPresent: recoveredApp.getState().documents.some(document => document.id === freshDocumentId),
}, {
  count: expectedRecovery.length,
  ids: expectedRecovery.map(document => document.id),
  activeId: duplicateId,
  freshIdPresent: false,
});
if (recoveryShapeOk) {
  recoveredApp.getState().getOpenDocumentPayloads().forEach((document, index) => {
    equal(`21 recovery restore pinnt bronhandtekening document ${index + 1}`,
      sourceSignature(document.payload), expectedRecovery[index]!.source);
  });
}
await clearRecovery();

const finalState = recoveryShapeOk ? recoveredApp.getState() : state();
const reloaded = await opnRoundTrip(finalState);
equal('31 .opn writer/read behoudt volledige bronretentie',
  sourceSignature(payloadFromImport(reloaded, null)), baseline);
equal('32 onafhankelijke raw digest blijft gelijk aan originele bronbytes',
  baseline.raw.sha256, sha256Hex(bytes));

if (failures.length === 0) {
  console.log(`OK  xer-source-retention: alle checks groen (${checks})${mutant ? `; mutant=${mutant}` : ''}`);
  checkVoltooid();
  process.exit(0);
}
console.log(`XX  xer-source-retention: ${failures.length} inhoudelijke afwijking(en) van ${checks}${mutant ? `; mutant=${mutant}` : ''}`);
for (const failure of failures) console.log(`   - ${failure}`);
process.exit(1);
