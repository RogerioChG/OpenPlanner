import type { ReadImportResult, RecordedTimesOrigin } from '@/services/importTypes';
import type { DocumentPayload } from '@/state/documentContract';
import { migrateToMinuteModel } from '@/state/migrations/minuteModel';
import { hasTaskTypeData } from '@/state/taskTypesVisibility';
import { normalizeComparedBaselines } from '@/types/baseline';

type ImportedDocumentData = Pick<DocumentPayload,
  | 'project' | 'calendar' | 'tasks' | 'sequences' | 'resources' | 'assignments' | 'calendars'
  | 'activityCodeTypes' | 'customFieldDefs' | 'customTaskTypes' | 'baselines' | 'activeBaselineId' | 'comparedBaselineIds'
  | 'xerImportMetadata' | 'xerSourceArchive' | 'xerSourceProjectId'
  | 'taskTypesVisible' | 'importPristine' | 'xerArchiveIssue' | 'minuteModelPending'>;

export function documentDataFromImport(parsed: ReadImportResult): ImportedDocumentData {
  const data: ImportedDocumentData = {
    project: parsed.project,
    calendar: parsed.calendar,
    tasks: parsed.tasks,
    sequences: parsed.sequences,
    resources: parsed.resources,
    assignments: parsed.assignments,
    calendars: parsed.resourceCalendars ?? [],
    activityCodeTypes: parsed.activityCodeTypes ?? [],
    customFieldDefs: parsed.customFieldDefs ?? [],
    customTaskTypes: parsed.customTaskTypes ?? [],
    baselines: parsed.baselines ?? [],
    activeBaselineId: parsed.activeBaselineId ?? null,
    comparedBaselineIds: normalizeComparedBaselines(parsed.comparedBaselineIds, parsed.baselines ?? [], parsed.activeBaselineId ?? null),
    xerImportMetadata: parsed.xer ?? null,
    xerSourceArchive: parsed.xerSourceArchive ?? null,
    xerSourceProjectId: parsed.xer?.sourceProjectId ?? parsed.xerSourceProjectId ?? null,
    taskTypesVisible: hasTaskTypeData(parsed.tasks, parsed.assignments, parsed.project),
    importPristine: parsed.importPristine ?? isFreshImportOrigin(parsed.recordedTimesOrigin),
    xerArchiveIssue: parsed.xerArchiveIssue ?? null,
    minuteModelPending: false,
  };
  const migrated = migrateToMinuteModel(data, { timeModel: parsed.timeModel, milestonesAtDayEnd: parsed.milestonesAtDayEnd });
  return { ...migrated.payload, minuteModelPending: migrated.report.conversionPending };
}

export function isFreshImportOrigin(origin: RecordedTimesOrigin | undefined): boolean {
  return origin === 'xer' || origin === 'p6xml' || origin === 'mspdi' || origin === 'mpp' || origin === 'csv' || origin === 'ifc';
}
