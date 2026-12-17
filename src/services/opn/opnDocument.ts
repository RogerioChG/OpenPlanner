import type { DocumentPayload } from '@/state/documentContract';

export const OPN_FILE_KEYS = [
  'project', 'calendar', 'tasks', 'sequences', 'resources', 'assignments', 'calendars',
  'activityCodeTypes', 'customFieldDefs', 'customTaskTypes',
  'baselines', 'activeBaselineId', 'comparedBaselineIds',
  'minuteModelPending', 'importPristine', 'datesAsRecorded', 'recordedDates',
  'xerImportMetadata', 'xerSourceArchive', 'xerSourceProjectId',
] as const satisfies readonly (keyof DocumentPayload)[];

export const OPN_SESSION_KEYS = [
  'selectedTaskIds', 'activeTaskId', 'cpmResult', 'resourceLoadResult', 'scheduleStale', 'view', 'collapsedTaskIds',
  'filePath', 'fileHandle', 'siteFileId', 'siteFileVersion', 'knownTargetFingerprint', 'fileFormat', 'autoSaveToFile',
  'isDirty', 'taskTypesVisible', 'xerArchiveIssue',
  'ifcSource', 'ifcxReferences', 'foreignSourceMark', 'ifcGlobalIds', 'ifcLiteralCalendarIds', 'ifcUnreadableJson',
] as const satisfies readonly (keyof DocumentPayload)[];

type DecidedKey = typeof OPN_FILE_KEYS[number] | typeof OPN_SESSION_KEYS[number];
type UndecidedKey = Exclude<keyof DocumentPayload, DecidedKey>;
const _everyDocumentFieldDecided: [UndecidedKey] extends [never] ? true : ['opn: decide file or session for', UndecidedKey] = true;
void _everyDocumentFieldDecided;

export type OpnDocument = Pick<DocumentPayload, typeof OPN_FILE_KEYS[number]>;

export interface OpnWriteOptions {
  readonly appVersion: string;
  readonly writtenAt?: Date;
}
