import { isMultiDocumentImport } from '@/services/importTypes';
import { readXER } from '@/services/xer/xerReader';
import {
  decodeXerSourceArchive,
  sha256Hex,
  XerSourceArchiveValidationError,
} from '@/services/xerSourceArchive';
import { readOpn } from '@/services/opn';
import { documentDataFromImport } from '@/services/documentData';
import { useAppStore } from '@/state/appStore';
import { recoveryInputFromParsed } from '@/state/documentContract';
import { opnBytes, opnRoundTrip } from './opnRoundTrip';
import { checkVoltooid } from './checkKit';

declare const process: { exit(code: number): never };
const failures: string[] = [];
let checks = 0;
const equal = (label: string, actual: unknown, expected: unknown) => {
  checks += 1;
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    failures.push(`${label}: verwacht ${JSON.stringify(expected)}, kreeg ${JSON.stringify(actual)}`);
  }
};
const truthy = (label: string, condition: boolean) => {
  checks += 1;
  if (!condition) failures.push(label);
};

const source = new TextEncoder().encode([
  'ERMHDR\t23.12\t2026-08-01\t\t\t\t\t\tEUR',
  '%T\tCURRTYPE',
  '%F\tcurr_short_name\tdecimal_symbol\tdigit_group_symbol',
  '%R\tEUR\tcomma\tperiod',
  '%T\tPROJECT',
  '%F\tproj_id\tproj_short_name\tclndr_id\tlast_recalc_date\tsum_base_proj_id',
  '%R\tP-A\tProject A\tC\t2026-08-01 08:00\tP-BASE',
  '%R\tP-B\tProject B\tC\t2026-08-01 08:00\tP-MISSING',
  '%R\tP-BASE\tRetained baseline\tC\t2026-07-01 08:00\t',
  '%R\tP-EMPTY\tLeeg legacyproject\tC\t2026-08-01 08:00\t',
  '%T\tSCHEDOPTIONS',
  '%F\tproj_id',
  '%R\tP-A',
  '%R\tP-B',
  '%R\tP-B',
  '%R\tP-UNMATCHED',
  '%T\tCALENDAR',
  '%F\tclndr_id\tclndr_name\tday_hr_cnt\tweek_hr_cnt\tclndr_data',
  '%R\tC\tStandaard\t8\t40\t',
  '%T\tTASK',
  '%F\ttask_id\tproj_id\ttask_code\ttask_name\tclndr_id\ttarget_start_date\ttarget_end_date\ttarget_drtn_hr_cnt\ttask_type\tduration_type\tstatus_code\tcomplete_pct_type\tsuspend_date\tresume_date',
  '%R\tT-A\tP-A\tA-1\tTaak A\tC\t2026-08-01 08:00\t2026-08-01 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart\t\t\t',
  '%R\tT-A2\tP-A\tA-2\tTaak A2\tC\t2026-08-03 08:00\t2026-08-03 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart\t\t\t',
  '%R\tT-B\tP-B\tB-1\tTaak B\tC\t2026-08-02 08:00\t2026-08-02 16:00\t8\tTT_Task\tDT_FixedRate\tTK_NotStart\tCP_Phys\t\t',
  '%R\tT-BASE\tP-BASE\tBL-1\tBaselinedata\tC\t2026-07-01 08:00\t2026-07-01 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart\t\t\t',
  '%T\tTASKPRED',
  '%F\ttask_pred_id\tproj_id\tpred_proj_id\ttask_id\tpred_task_id\tpred_type\tlag_hr_cnt',
  '%R\tREL-AB\tP-B\tP-A\tT-B\tT-A\tPR_FS\t0',
  '%T\tROLES',
  '%F\trole_id\trole_name',
  '%R\tROLE-1\tUitvoerder',
  '%T\tRSRC',
  '%F\trsrc_id\trsrc_name\trsrc_type\tclndr_id\tdef_qty_per_hr\trole_id',
  '%R\tR-1\tVakman\tRT_Labor\tC\t2\tROLE-1',
  '%T\tRSRCRATE',
  '%F\trsrc_rate_id\trsrc_id\tmax_qty_per_hr\tcost_per_qty\tstart_date',
  '%R\tRATE-1\tR-1\t1\t25,50\t2026-08-01 00:00',
  '%T\tTASKRSRC',
  '%F\ttaskrsrc_id\tproj_id\ttask_id\trsrc_id\trole_id\ttarget_qty_per_hr\tremain_qty_per_hr\tremain_qty\ttarget_qty',
  '%R\tAS-A\tP-A\tT-A\tR-1\tROLE-1\t0,5\t0,5\t4\t4',
  '%R\tAS-A-UNLINKED\tP-A\tT-A-MISSING\tR-1\t\t0,1\t0,1\t1\t1',
  '%R\tAS-A-UNLINKED-RESOURCE\tP-A\tT-A-MISSING-2\tR-MISSING\t\t0,1\t0,1\t1\t1',
  '%R\tAS-A-ROLE-MISSING\tP-A\tT-A\t\tROLE-MISSING\t0,1\t0,1\t1\t1',
  '%R\tAS-UNSCOPED\t\tT-A\tR-1\t\t0,1\t0,1\t1\t1',
  '%R\tAS-B\tP-B\tT-B\tR-1\t\t0,25\t0,25\t2\t2',
  '%R\tAS-BASE\tP-BASE\tT-BASE\tR-1\t\t0,2\t0,2\t2\t2',
  '%T\tACTVTYPE',
  '%F\tactv_code_type_id\tactv_code_type\tseq_num',
  '%R\tTYPE\tFase\t1',
  '%T\tACTVCODE',
  '%F\tactv_code_id\tactv_code_type_id\tshort_name\tseq_num',
  '%R\tV-A\tTYPE\tA\t1',
  '%R\tV-B\tTYPE\tB\t2',
  '%T\tTASKACTV',
  '%F\tproj_id\ttask_id\tactv_code_type_id\tactv_code_id',
  '%R\tP-A\tT-A\tTYPE\tV-A',
  '%R\tP-B\tT-B\tTYPE\tV-B',
  '%R\tP-BASE\tT-BASE\tTYPE\tV-A',
  '%T\tUDFTYPE',
  '%F\tudf_type_id\ttable_name\tudf_type_label\tlogical_data_type',
  '%R\tUF\tTASK\tKeuze\tFT_STATICTYPE',
  '%T\tUDFVALUE',
  '%F\tudf_type_id\tproj_id\tfk_id\tudf_text',
  '%R\tUF\tP-A\tT-A\tAlleen A',
  '%E',
].join('\r\n'));

const opened = readXER(source);
if (!isMultiDocumentImport(opened)) throw new Error('De readmodel-fixture moet twee projecten openen');
const [a, b] = opened.results;
if (!a || !b || !a.xerSourceArchive) throw new Error('XER-resultaat mist project of archief');
const archive = a.xerSourceArchive as typeof a.xerSourceArchive & {
  readModel?: {
    schemaVersion: number;
    numberFormat: unknown;
    scheduleOptionsSourceArchive?: unknown;
    resourceCatalog: unknown;
    metadataCatalog: unknown;
  };
  diagnostics: Record<string, unknown> & { schemaVersion?: number; file?: unknown; documentViews?: Record<string, unknown> };
};

equal('1 archive-readmodel is versiegebonden en bewaart CURRTYPE exact',
  [archive.readModel?.schemaVersion, archive.readModel?.numberFormat],
  [1, { decimal: ',', group: '.', source: 'currtype', currencyCode: 'EUR' }]);
truthy('2 beide documenten gebruiken de catalogi uit exact hetzelfde archive-readmodel',
  a.xer?.resources?.catalog === archive.readModel?.resourceCatalog
  && b.xer?.resources?.catalog === archive.readModel?.resourceCatalog
  && a.xer?.metadata?.catalog === archive.readModel?.metadataCatalog
  && b.xer?.metadata?.catalog === archive.readModel?.metadataCatalog);
truthy('2a projectprovenance heeft geen tweede persistente bronkopie naast de immutable documentview',
  a.xer?.resources?.assignments === a.xerSourceArchive?.diagnostics.documentViews['P-A']?.resources?.assignments
  && b.xer?.resources?.assignments === b.xerSourceArchive?.diagnostics.documentViews['P-B']?.resources?.assignments
  && Object.isFrozen(a.xer?.resources?.assignments)
  && Object.isFrozen(a.xer?.resources?.assignments[0]));
truthy('2b X5 bewaart precies één file-wide sourceArchive in het archive-readmodel',
  a.xer?.scheduleOptions.sourceArchive === archive.readModel?.scheduleOptionsSourceArchive
  && b.xer?.scheduleOptions.sourceArchive === archive.readModel?.scheduleOptionsSourceArchive
  && a.xer?.scheduleOptions.sourceArchive === b.xer?.scheduleOptions.sourceArchive);
truthy('2c X5-projectviews verwijzen met sourceRows naar die ene immutable filecache',
  [a, b].every(result => result.xer?.scheduleOptions.sourceRows.every((row, index) =>
    row === result.xer?.scheduleOptions.sourceArchive.rows[result.xer.scheduleOptions.sourceRowIndexes[index]!]))
  && Object.isFrozen(a.xer?.scheduleOptions.sourceArchive)
  && Object.isFrozen(a.xer?.scheduleOptions.sourceRows));
equal('3 diagnostics hebben een getypeerde versie, file-view en beide projectviews',
  [archive.diagnostics.schemaVersion, Boolean(archive.diagnostics.file), Object.keys(archive.diagnostics.documentViews ?? {}).sort()],
  [1, true, ['P-A', 'P-B']]);
equal('3a rijke meerprojectfixture bewaart baseline, dangling verwijzing en leeg legacyproject zonder documentview', {
  report: a.xer?.report,
  baselineNames: a.baselines?.map(item => item.name),
  sourceProjects: Object.keys(archive.readModel?.taskSourceRowsByProject ?? {}).sort(),
  projectRows: archive.readModel?.scheduleOptionsSourceArchive?.rows
    .filter(row => row.table === 'PROJECT').map(row => [row.cells.proj_id, row.cells.sum_base_proj_id]),
  metadataTasks: archive.readModel?.metadataCatalog.taskProjections
    .map(item => `${item.projectId}/${item.taskId}`),
}, {
  report: {
    projectsSeen: 4, documentsOpened: 2, emptyProjectsSkipped: 1,
    baselineProjectsExcluded: 1, baselinesMaterialized: 1, danglingBaselineReferences: 1,
    externalLinksPreserved: 1, baselineExclusionReverted: false, baselineFallbackReasons: [],
  },
  baselineNames: ['Retained baseline'],
  sourceProjects: ['P-A', 'P-B', 'P-BASE'],
  projectRows: [['P-A', 'P-BASE'], ['P-B', 'P-MISSING'], ['P-BASE', ''], ['P-EMPTY', '']],
  metadataTasks: ['P-A/T-A', 'P-B/T-B', 'P-BASE/T-BASE'],
});
equal('3b cross-project TASKPRED blijft brondata in beide endpointviews en wordt nooit lokale solverinvoer',
  [a.xer?.externalRelations.map(item => [item.id, item.direction]),
    b.xer?.externalRelations.map(item => [item.id, item.direction]),
    a.xer?.externalLinks.map(item => item.id), b.xer?.externalLinks.map(item => item.id),
    a.sequences.length, b.sequences.length],
  [[['REL-AB', 'successor']], [['REL-AB', 'predecessor']], ['REL-AB'], ['REL-AB'], 0, 0]);
equal('3c X6 bewaart gekoppelde, ongekoppelde en baseline-TASKRSRC als onderscheiden provenance', {
  canonical: archive.readModel?.resourceCatalog.rows.assignments.map(row => row.cells.taskrsrc_id),
  a: a.xer?.resources?.assignments.map(item => item.sourceId),
  b: b.xer?.resources?.assignments.map(item => item.sourceId),
  missing: a.xer?.resources?.issues.filter(item => item.code === 'XER_ASSIGNMENT_TASK_MISSING').map(item => item.sourceId),
  skipped: a.xer?.resources?.issues.filter(item => item.fallback === 'SKIPPED').map(item => [item.code, item.sourceId]),
}, {
  canonical: ['AS-A', 'AS-A-UNLINKED', 'AS-A-UNLINKED-RESOURCE', 'AS-A-ROLE-MISSING', 'AS-UNSCOPED', 'AS-B', 'AS-BASE'],
  a: ['AS-A', 'AS-A-UNLINKED', 'AS-A-UNLINKED-RESOURCE', 'AS-A-ROLE-MISSING'], b: ['AS-B'],
  missing: ['AS-A-UNLINKED'],
  skipped: [['XER_ASSIGNMENT_TASK_MISSING', 'AS-A-UNLINKED'],
    ['XER_ASSIGNMENT_RESOURCE_MISSING', 'AS-A-UNLINKED-RESOURCE'],
    ['XER_ASSIGNMENT_ROLE_MISSING', 'AS-A-ROLE-MISSING']],
});
equal('3d X5 bewaart gewone, dubbele en unmatched SCHEDOPTIONS zonder bronverlies', {
  diagnostics: archive.readModel?.scheduleOptionsSourceArchive.diagnostics.map(item => [item.projectId, item.rowIndexes.length]),
  unmatched: archive.readModel?.scheduleOptionsSourceArchive.unmatchedScheduleOptionsRowIndexes.length,
  sources: [a.xer?.scheduleOptions.source, b.xer?.scheduleOptions.source],
}, { diagnostics: [['P-B', 2]], unmatched: 1, sources: ['schedoptions', 'xer-defaults'] });

const roundTrips = await Promise.all([a, b].map(result => opnRoundTrip(documentDataFromImport(result))));
equal('4 per zelfstandig .opn herleven X6-resources, rates en projecttoewijzingen werkelijk',
  roundTrips.map(result => ({
    catalogResources: result.xer?.resources?.catalog?.resources.length,
    rates: result.xer?.resources?.catalog?.rows.rates.length,
    assignments: result.xer?.resources?.assignments.map(item => item.sourceId),
  })), [
    { catalogResources: 1, rates: 1, assignments: ['AS-A', 'AS-A-UNLINKED', 'AS-A-UNLINKED-RESOURCE', 'AS-A-ROLE-MISSING'] },
    { catalogResources: 1, rates: 1, assignments: ['AS-B'] },
  ]);
equal('5 per zelfstandig .opn herleven X8-catalogus en documentspecifieke projectie werkelijk',
  roundTrips.map(result => ({
    catalogTypes: result.xer?.metadata?.catalog?.activityCodeTypes.map(type => type.id),
    taskCodes: result.tasks.find(task => task.wbsCode === (result.xerSourceProjectId === 'P-A' ? 'A-1' : 'B-1'))?.activityCodes,
    udf: result.tasks.find(task => task.wbsCode === 'A-1')?.customFields,
  })), [
    { catalogTypes: ['TYPE'], taskCodes: { TYPE: 'V-A' }, udf: { UF: 'Alleen A' } },
    { catalogTypes: ['TYPE'], taskCodes: { TYPE: 'V-B' }, udf: undefined },
  ]);

const toUtf16 = (text: string, endian: 'le' | 'be') => {
  const bytes = new Uint8Array(2 + text.length * 2);
  bytes.set(endian === 'le' ? [0xff, 0xfe] : [0xfe, 0xff]);
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    bytes[2 + index * 2 + (endian === 'le' ? 0 : 1)] = code & 0xff;
    bytes[2 + index * 2 + (endian === 'le' ? 1 : 0)] = code >>> 8;
  }
  return bytes;
};
const sourceText = new TextDecoder().decode(source);
for (const endian of ['le', 'be'] as const) {
  const encoded = toUtf16(sourceText, endian);
  const utfOpened = readXER(encoded);
  if (!isMultiDocumentImport(utfOpened)) throw new Error(`UTF-16${endian.toUpperCase()}-fixture moet multi-project zijn`);
  const firstOpnRead = await opnRoundTrip(documentDataFromImport(utfOpened.results[0]!));
  const secondOpnRead = await opnRoundTrip(documentDataFromImport(firstOpnRead));
  equal(`8 UTF-16${endian.toUpperCase()} XER→.opn→.opn bewaart presentatie en bytes`, {
    encoding: secondOpnRead.xerSourceArchive?.encoding,
    bom: secondOpnRead.xerSourceArchive?.bom,
    newline: secondOpnRead.xerSourceArchive?.newline,
    bytes: secondOpnRead.xerSourceArchive
      ? sha256Hex(decodeXerSourceArchive(secondOpnRead.xerSourceArchive))
      : null,
  }, {
    encoding: endian === 'le' ? 'utf-16le' : 'utf-16be',
    bom: endian === 'le' ? 'utf-16le' : 'utf-16be',
    newline: 'crlf',
    bytes: sha256Hex(encoded),
  });
}

const store = () => useAppStore.getState();
store().newProject();
store().applyOpenedImport(opened, {
  filePath: null, fileHandle: null, recompute: false, fit: false,
  linkedOpen: false,
});
store().duplicateDocument();
for (let index = 0; index < 100; index += 1) store().setProject({ description: `readmodel-${index}` });
for (let index = 0; index < 100; index += 1) store().undo();
for (let index = 0; index < 100; index += 1) store().redo();
const tabPayloads = store().getOpenDocumentPayloads();
truthy('9 projecttabs, duplicate en 100 undo/redo delen één archive/readmodel/catalogusgrafiek',
  tabPayloads.length === 3
  && new Set(tabPayloads.map(document => document.payload.xerSourceArchive)).size === 1
  && tabPayloads.every(document =>
    document.payload.xerImportMetadata?.resources?.catalog === archive.readModel?.resourceCatalog
    && document.payload.xerImportMetadata?.metadata?.catalog === archive.readModel?.metadataCatalog));
truthy('9a duplicate houdt exact dezelfde X5-filecache en bronrijrefs',
  tabPayloads.every(document => document.payload.xerImportMetadata?.scheduleOptions.sourceArchive
    === archive.readModel?.scheduleOptionsSourceArchive
    && document.payload.xerImportMetadata.scheduleOptions.sourceRows.every((row, index) =>
      row === document.payload.xerImportMetadata?.scheduleOptions.sourceArchive.rows[
        document.payload.xerImportMetadata.scheduleOptions.sourceRowIndexes[index]!
      ])));
const recoveredInputs = await Promise.all(tabPayloads.map(async (document, index) => {
  const parsed = await readOpn(await opnBytes(document.payload));
  return recoveryInputFromParsed(parsed, { id: `readmodel-recovery-${index}`, filePath: null, isDirty: true, datesAsRecorded: false });
}));
store().restoreDocuments(recoveredInputs, recoveredInputs[0]!.id);
const recoveredPayloads = store().getOpenDocumentPayloads();
const recoveredArchive = recoveredPayloads[0]?.payload.xerSourceArchive;
truthy('10 .opn-per-document→readOpn→recovery herstelt één bruikbare gedeelde catalogusgrafiek',
  recoveredPayloads.length === 3
  && recoveredArchive !== null
  && new Set(recoveredPayloads.map(document => document.payload.xerSourceArchive)).size === 1
  && recoveredPayloads.every(document =>
    document.payload.xerImportMetadata?.resources?.catalog === recoveredArchive?.readModel.resourceCatalog
    && document.payload.xerImportMetadata?.metadata?.catalog === recoveredArchive?.readModel.metadataCatalog));
truthy('10a recovery bindt alle projectprovenance aan de canonieke selectorview en X5-cache',
  recoveredPayloads.every(document => {
    const metadata = document.payload.xerImportMetadata;
    const selector = metadata?.sourceProjectId;
    const view = selector ? recoveredArchive?.diagnostics.documentViews[selector] : undefined;
    return metadata !== null && metadata.resources !== undefined && view?.resources !== undefined
      && metadata.resources.assignments === view.resources.assignments
      && metadata.resources.issues === view.resources.issues
      && metadata.scheduleOptions.sourceArchive === recoveredArchive?.readModel.scheduleOptionsSourceArchive
      && metadata.scheduleOptions.sourceRows.every((row, index) =>
        row === recoveredArchive?.readModel.scheduleOptionsSourceArchive.rows[
          metadata.scheduleOptions.sourceRowIndexes[index]!
        ]);
  }));

const missingSelectorArchive = recoveredArchive;
let missingSelectorRejected = false;
if (missingSelectorArchive && recoveredInputs[0]) {
  try {
    store().restoreDocuments([{
      ...recoveredInputs[0],
      id: 'missing-selector-view',
      xerSourceArchive: missingSelectorArchive,
      xer: recoveredInputs[0].xer ? { ...recoveredInputs[0].xer, sourceProjectId: 'ONTBREEKT' } : undefined,
      xerSourceProjectId: 'ONTBREEKT',
    }], 'missing-selector-view');
  } catch (error) {
    missingSelectorRejected = error instanceof XerSourceArchiveValidationError;
  }
}
truthy('10b recovery weigert een ontbrekende selectorview hard en getypeerd', missingSelectorRejected);

if (failures.length === 0) {
  console.log(`OK  xer-archive-readmodel: alle checks groen (${checks})`);
  checkVoltooid();
  process.exit(0);
}
console.log(`XX  xer-archive-readmodel: ${failures.length} afwijking(en) van ${checks}`);
for (const failure of failures) console.log(`   - ${failure}`);
process.exit(1);
