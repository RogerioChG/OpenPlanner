import { generateId } from '@/utils/id';
import { dirnameOf } from '@/utils/filePath';
import type { FileData, RefuseBeforePlace } from './fileAccessTypes';

export interface AtomicWriteFs {
  writeTextFile(path: string, text: string): Promise<void>;
  rename(from: string, to: string): Promise<void>;
  remove(path: string): Promise<void>;
}

export async function writeViaTemp(fs: AtomicWriteFs, target: string, tmp: string, text: string): Promise<void> {
  await fs.writeTextFile(tmp, text);
  try {
    await fs.rename(tmp, target);
  } catch (err) {
    try { await fs.remove(tmp); } catch { }
    throw err;
  }
}

export async function writeTextFileAtomic(dir: string, name: string, text: string, tmpSuffix = '.tmp'): Promise<void> {
  const fs = await import('@tauri-apps/plugin-fs');
  const { join } = await import('@tauri-apps/api/path');
  await writeViaTemp(
    { writeTextFile: (p, t) => fs.writeTextFile(p, t), rename: (a, b) => fs.rename(a, b), remove: p => fs.remove(p) },
    await join(dir, name),
    await join(dir, `${name}${tmpSuffix}`),
    text,
  );
}

export async function writeBytesFileAtomic(dir: string, name: string, bytes: Uint8Array, tmpSuffix = '.tmp'): Promise<void> {
  const fs = await import('@tauri-apps/plugin-fs');
  const { join } = await import('@tauri-apps/api/path');
  const target = await join(dir, name);
  const tmp = await join(dir, `${name}${tmpSuffix}`);
  await fs.writeFile(tmp, bytes);
  try {
    await fs.rename(tmp, target);
  } catch (err) {
    try { await fs.remove(tmp); } catch { }
    throw err;
  }
}

export const USER_FILE_TMP_SUFFIX = '.ops-save.tmp';

export function userFileTempPath(path: string, id: string = userFileHelperId()): string {
  return `${userFileDir(path)}save-${id}${USER_FILE_TMP_SUFFIX}`;
}

export function userFileHelperId(): string {
  return generateId();
}

export function userFileDir(path: string): string {
  return dirnameOf(path);
}

export interface UserFileFs<D> {
  lstat(path: string): Promise<{ isSymlink: boolean; nlink: number | null; mode: number | null }>;
  createNew(path: string, data: D, mode?: number): Promise<void>;
  write(path: string, data: D, mode?: number): Promise<void>;
  rename(from: string, to: string): Promise<void>;
  remove(path: string): Promise<void>;
}

export class OwnFileWriteError extends Error {
  constructor(readonly cause: unknown) {
    super(String(cause instanceof Error ? cause.message : cause));
    this.name = 'OwnFileWriteError';
  }
}

export function isForbiddenPathError(err: unknown): boolean {
  return String(err instanceof Error ? err.message : err).includes('forbidden path');
}

export async function replaceUserFile<D extends FileData>(
  fs: UserFileFs<D>, path: string, data: D, refuseBeforePlace?: RefuseBeforePlace | null,
): Promise<boolean> {
  const refused = () => refuseBeforePlace?.() === true;
  const refusedWhenReady = async () => {
    if (refuseBeforePlace?.ready) await refuseBeforePlace.ready;
    return refused();
  };
  let info: Awaited<ReturnType<UserFileFs<D>['lstat']>> | null = null;
  try {
    info = await fs.lstat(path);
  } catch {
  }
  if (info && (info.isSymlink || (info.nlink ?? 1) > 1)) {
    if (await refusedWhenReady()) return false;
    await fs.write(path, data);
    return true;
  }
  const tmp = userFileTempPath(path);
  const mode = info?.mode != null ? info.mode & 0o777 : undefined;
  const removeOwnTemp = async () => {
    try { await fs.remove(tmp); } catch { }
  };
  try {
    await fs.createNew(tmp, data, mode);
  } catch (err) {
    if (err instanceof OwnFileWriteError) {
      await removeOwnTemp();
      throw err.cause;
    }
    if (isForbiddenPathError(err)) {
      if (await refusedWhenReady()) return false;
      await fs.write(path, data);
      return true;
    }
    throw err;
  }
  if (await refusedWhenReady()) {
    await removeOwnTemp();
    return false;
  }
  try {
    await fs.rename(tmp, path);
  } catch {
    await removeOwnTemp();
    if (refused()) return false;
    await fs.write(path, data);
    return true;
  }
  return true;
}

type TauriFs = typeof import('@tauri-apps/plugin-fs');
export const WRITE_AFTER_CREATE_ERROR = 'failed to write bytes to file at path:';
type TauriWriteOptions = import('@tauri-apps/plugin-fs').WriteFileOptions;

export function tauriUserFileFs<D>(fs: TauriFs, write: (path: string, data: D, options?: TauriWriteOptions) => Promise<void>): UserFileFs<D> {
  return {
    lstat: p => fs.lstat(p),
    createNew: async (p, data, mode) => {
      try {
        await write(p, data, { createNew: true, ...(mode === undefined ? {} : { mode }) });
      } catch (err) {
        if (String(err instanceof Error ? err.message : err).startsWith(WRITE_AFTER_CREATE_ERROR)) throw new OwnFileWriteError(err);
        throw err;
      }
    },
    write: (p, data, mode) => write(p, data, mode === undefined ? undefined : { mode }),
    rename: (a, b) => fs.rename(a, b),
    remove: p => fs.remove(p),
  };
}

export async function writeUserTextFileTauri(path: string, text: string): Promise<void> {
  await writeUserFileTauri(path, text);
}

export async function writeUserFileTauri(
  path: string, data: FileData, refuseBeforePlace?: RefuseBeforePlace | null,
): Promise<boolean> {
  const fs = await import('@tauri-apps/plugin-fs');
  return typeof data === 'string'
    ? replaceUserFile(tauriUserFileFs<string>(fs, (p, t, o) => fs.writeTextFile(p, t, o)), path, data, refuseBeforePlace)
    : replaceUserFile(tauriUserFileFs<Uint8Array>(fs, (p, b, o) => fs.writeFile(p, b, o)), path, data, refuseBeforePlace);
}
