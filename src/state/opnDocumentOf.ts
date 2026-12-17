import { OPN_FILE_KEYS, type OpnDocument } from '@/services/opn/opnDocument';
import { savedCustomTaskTypes } from '@/services/taskTypes/customTaskTypeRules';
import type { DocumentPayload } from './documentContract';

const OPTIONAL_OPN_FIELDS = {
  xerImportMetadata: null, xerSourceArchive: null, xerSourceProjectId: null,
  importPristine: false, recordedDates: null, datesAsRecorded: false,
} as const satisfies Partial<Pick<DocumentPayload, typeof OPN_FILE_KEYS[number]>>;

type OptionalOpnKey = keyof typeof OPTIONAL_OPN_FIELDS;

export type OpnSource = Omit<Pick<DocumentPayload, typeof OPN_FILE_KEYS[number]>, OptionalOpnKey>
  & Partial<Pick<DocumentPayload, OptionalOpnKey>>;

export function opnDocumentOf(source: OpnSource): OpnDocument {
  const doc = Object.fromEntries(OPN_FILE_KEYS.map(key => [
    key, key in OPTIONAL_OPN_FIELDS ? source[key] ?? OPTIONAL_OPN_FIELDS[key as OptionalOpnKey] : source[key],
  ])) as OpnDocument;
  return {
    ...doc,
    calendars: doc.calendars.filter(calendar => calendar.id !== doc.calendar.id),
    customTaskTypes: savedCustomTaskTypes(doc.tasks, doc.customTaskTypes),
  };
}
