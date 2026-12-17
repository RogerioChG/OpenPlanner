import type { FileData, FileFilter, FileRef, OpenDialogOpts, OpenedFile, RefuseBeforePlace, SaveDialogOpts, SaveOutcome } from './fileAccessTypes';
import { basename, extensionOf, withOneOfExtensions } from '@/utils/filePath';
import { isForbiddenPathError, writeUserFileTauri } from '@/services/fileAccess/atomicWrite';
import type { FileIdentityFs } from './fileIdentity';
import { whenProjectFileWritesIdle } from './writeCoordinator';

export async function fileIdentityFsTauri(): Promise<FileIdentityFs> {
  const { stat } = await import('@tauri-apps/plugin-fs');
  return { stat: (path) => stat(path) };
}

export interface TauriOpenIO {
  readTextFile(path: string): Promise<string>;
  readFile(path: string): Promise<Uint8Array>;
}

export function readsPathAsBytes(path: string, opts: OpenDialogOpts | undefined): boolean {
  return (opts?.binaryExtensions ?? []).includes(extensionOf(path));
}

export async function readOpenedTauriPath(path: string, asBytes: boolean, io: TauriOpenIO): Promise<OpenedFile> {
  await whenProjectFileWritesIdle();
  if (asBytes) return { name: basename(path), content: '', bytes: await io.readFile(path), ref: { kind: 'path', path } };
  return { name: basename(path), content: await io.readTextFile(path), ref: { kind: 'path', path } };
}

export async function pickOpenPathTauri(filters: FileFilter[]): Promise<string | null> {
  const { open } = await import('@tauri-apps/plugin-dialog');
  const selected = await open({ multiple: false, filters });
  return selected ? selected as string : null;
}

export async function pickSavePathTauri(
  defaultName: string, filters: FileFilter[], opts?: SaveDialogOpts,
): Promise<string | null> {
  const { save } = await import('@tauri-apps/plugin-dialog');
  let defaultPath = defaultName;
  if (opts?.preferDownloads) {
    try {
      const { downloadDir, join } = await import('@tauri-apps/api/path');
      defaultPath = await join(await downloadDir(), defaultName);
    } catch {
    }
  }
  const extensions = filters.flatMap(filter => filter.extensions);
  let picked = await save({ defaultPath, filters });
  while (picked) {
    const target = withOneOfExtensions(picked, extensions);
    if (target === picked || !(await needsOwnDialogRound(target))) return target;
    picked = await save({ defaultPath: target, filters });
  }
  return null;
}

async function needsOwnDialogRound(path: string): Promise<boolean> {
  const { exists } = await import('@tauri-apps/plugin-fs');
  try {
    return await exists(path);
  } catch (error) {
    if (isForbiddenPathError(error)) return true;
    throw error;
  }
}

export async function saveDataDialogTauri(
  defaultName: string, data: FileData, filters: FileFilter[], opts?: SaveDialogOpts,
): Promise<SaveOutcome | null> {
  const savedPath = await pickSavePathTauri(defaultName, filters, opts);
  return savedPath ? saveDataToPathTauri(savedPath, data, opts) : null;
}

export async function saveDataToPathTauri(savedPath: string, data: FileData, opts?: SaveDialogOpts): Promise<SaveOutcome | null> {
  if (await opts?.refuseTarget?.({ kind: 'path', path: savedPath })) return null;
  if (!(await writeUserFileTauri(savedPath, data, opts?.refuseBeforePlace))) return null;
  return { ref: { kind: 'path', path: savedPath }, name: basename(savedPath) };
}

export async function saveToRefTauri(
  ref: FileRef, data: FileData, refuseBeforePlace?: RefuseBeforePlace | null,
): Promise<boolean> {
  if (ref.kind !== 'path') return false;
  return writeUserFileTauri(ref.path, data, refuseBeforePlace);
}

export async function readFromRefTauri(ref: FileRef): Promise<string | null> {
  if (ref.kind !== 'path') return null;
  const { readTextFile } = await import('@tauri-apps/plugin-fs');
  return readTextFile(ref.path);
}

export async function readBytesFromRefTauri(ref: FileRef): Promise<Uint8Array | null> {
  if (ref.kind !== 'path') return null;
  const { readFile } = await import('@tauri-apps/plugin-fs');
  return readFile(ref.path);
}
