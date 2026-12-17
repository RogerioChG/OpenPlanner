import { isTauri } from '@/utils/platform';
import {
  saveDataDialogTauri, saveToRefTauri, readFromRefTauri, readBytesFromRefTauri,
  fileIdentityFsTauri, pickSavePathTauri, saveDataToPathTauri,
} from './tauriBackend';
import { openFileDialogTauri, readOpenedPathTauri } from './tauriOpenPath';
import type { FileIdentityFs } from './fileIdentity';
import {
  openFileDialogWeb, saveDataDialogWeb, saveToRefWeb, saveToRefWithoutPromptWeb, canWriteToRefWithoutPromptWeb, readFromRefWeb, readBytesFromRefWeb,
  handleWritePermissionWeb,
} from './webBackend';
import { siteStorageAvailable } from './siteHost';
import type {
  FileData, FileFilter, OpenDialogOpts, OpenedFile,
  RefuseBeforePlace, SaveDialogOpts, SaveOutcome, SaveTargetCheck, SaveTargetFields,
} from './fileAccessTypes';
export type {
  FileData, FileFilter, OpenDialogOpts, OpenedFile,
  RefuseBeforePlace, SaveDialogOpts, SaveOutcome, SaveTargetCheck, SaveTargetFields,
} from './fileAccessTypes';
import type { FileRef } from './fileRef';

export { sameFileRef, sameFileRefSync } from './fileRef';
export type { FileRef } from './fileRef';

export function saveTargetRef(doc: SaveTargetFields, tauri: boolean = isTauri()): FileRef | null {
  if (doc.siteFileId) return { kind: 'site', id: doc.siteFileId };
  if (doc.fileHandle) return { kind: 'handle', handle: doc.fileHandle };
  if (tauri && doc.filePath) return { kind: 'path', path: doc.filePath };
  return null;
}

type CheckedSaveDialogOpts = SaveDialogOpts & { refuseTarget: SaveTargetCheck | null };

export function supportsHandles(): boolean {
  return isTauri() || (typeof window !== 'undefined' && 'showOpenFilePicker' in window);
}

export function supportsRecentFiles(): boolean {
  return supportsHandles() || siteStorageAvailable();
}

export function openFileDialog(filters: FileFilter[], opts?: OpenDialogOpts): Promise<OpenedFile | null> {
  return isTauri() ? openFileDialogTauri(filters, opts) : openFileDialogWeb(filters, opts);
}

export function fileIdentityFs(): Promise<FileIdentityFs | undefined> {
  return isTauri() ? fileIdentityFsTauri() : Promise.resolve(undefined);
}

type LocalTargetRef = Extract<FileRef, { kind: 'path' | 'handle' }>;

export function localTargetName(ref: LocalTargetRef): string {
  return ref.kind === 'path' ? ref.path : ref.handle.name;
}

export function handleWritePermission(ref: Extract<FileRef, { kind: 'handle' }>): Promise<boolean> {
  return handleWritePermissionWeb(ref.handle);
}
export function saveDataDialog(
  defaultName: string, data: FileData, filters: FileFilter[], opts: CheckedSaveDialogOpts,
): Promise<SaveOutcome | null> {
  return isTauri() ? saveDataDialogTauri(defaultName, data, filters, opts) : saveDataDialogWeb(defaultName, data, filters, opts);
}

export function saveFileDialog(
  defaultName: string, content: string, filters: FileFilter[], opts: CheckedSaveDialogOpts,
): Promise<SaveOutcome | null> {
  return saveDataDialog(defaultName, content, filters, opts);
}

export function saveBytesDialog(
  defaultName: string, bytes: Uint8Array, filters: FileFilter[], opts: CheckedSaveDialogOpts,
): Promise<SaveOutcome | null> {
  return saveDataDialog(defaultName, bytes, filters, opts);
}

export function pickSavePath(defaultName: string, filters: FileFilter[]): Promise<string | null> {
  if (!isTauri()) return Promise.reject(new Error('De bestandskiezer zonder schrijven bestaat alleen op de desktop.'));
  return pickSavePathTauri(defaultName, filters);
}

export function saveDataToPath(path: string, data: FileData, opts: CheckedSaveDialogOpts): Promise<SaveOutcome | null> {
  if (!isTauri()) return Promise.reject(new Error('Schrijven naar een gekozen pad bestaat alleen op de desktop.'));
  return saveDataToPathTauri(path, data, opts);
}

export function saveToRef(
  ref: FileRef, data: FileData, refuseBeforePlace?: RefuseBeforePlace | null, writeGranted = false,
): Promise<boolean> {
  if (ref.kind === 'site') return Promise.resolve(false);
  return isTauri() ? saveToRefTauri(ref, data, refuseBeforePlace) : saveToRefWeb(ref, data, refuseBeforePlace, writeGranted);
}

export function canWriteToRefWithoutPrompt(ref: FileRef): Promise<boolean> {
  if (ref.kind === 'site') return Promise.resolve(false);
  return isTauri() ? Promise.resolve(ref.kind === 'path') : canWriteToRefWithoutPromptWeb(ref);
}

export function saveToRefWithoutPrompt(
  ref: FileRef, data: FileData, refuseBeforePlace?: RefuseBeforePlace | null,
): Promise<boolean> {
  if (ref.kind === 'site') return Promise.resolve(false);
  return isTauri() ? saveToRefTauri(ref, data, refuseBeforePlace) : saveToRefWithoutPromptWeb(ref, data, refuseBeforePlace);
}

export function readFromRef(ref: FileRef): Promise<string | null> {
  if (ref.kind === 'site') return Promise.resolve(null);
  return isTauri() ? readFromRefTauri(ref) : readFromRefWeb(ref);
}

export function readOpenedPath(path: string, asBytes: boolean): Promise<OpenedFile> {
  return readOpenedPathTauri(path, asBytes);
}

export function readBytesFromRef(ref: FileRef): Promise<Uint8Array | null> {
  if (ref.kind === 'site') return Promise.resolve(null);
  return isTauri() ? readBytesFromRefTauri(ref) : readBytesFromRefWeb(ref);
}
