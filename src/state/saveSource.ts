import { OPN_FILE_KEYS } from '@/services/opn/opnDocument';
import { savedCustomTaskTypes } from '@/services/taskTypes/customTaskTypeRules';
import type { OpnSource } from './opnDocumentOf';

export type SaveSource = OpnSource;

export function sameSaveSource(a: SaveSource, b: SaveSource): boolean {
  return OPN_FILE_KEYS.every((k) => a[k] === b[k]
    || (k === 'customTaskTypes' && a.tasks === b.tasks && sameSavedCustomTaskTypes(a, b)));
}

function sameSavedCustomTaskTypes(a: SaveSource, b: SaveSource): boolean {
  return JSON.stringify(savedCustomTaskTypes(a.tasks, a.customTaskTypes))
    === JSON.stringify(savedCustomTaskTypes(b.tasks, b.customTaskTypes));
}
