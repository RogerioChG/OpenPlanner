import { normalizeExternalSourcePath } from '@/engine/taskGrid/relationFormat';
import { compareFilePaths, missingTarget, type FileIdentityFs } from '@/services/fileAccess/fileIdentity';
import type { DocumentPayload } from './documentContract';

interface OpenDocuments {
  getOpenDocumentPayloads(): { id: string; payload: DocumentPayload }[];
}

export function samePath(a: string, b: string): boolean {
  if (a === b) return true;
  const na = normalizeExternalSourcePath(a);
  return na !== null && na === normalizeExternalSourcePath(b);
}

async function sameLocalFile(a: string, b: string, identityFs: FileIdentityFs | undefined): Promise<boolean> {
  if (samePath(a, b)) return true;
  return !!identityFs && (await compareFilePaths(identityFs, a, b)) === 'same';
}

function openFileDocuments(s: OpenDocuments, exceptDocumentId: string | null): { id: string; path: string }[] {
  return s.getOpenDocumentPayloads().flatMap(({ id, payload }) => (
    id !== exceptDocumentId && payload.filePath && !payload.fileHandle && !payload.siteFileId ? [{ id, path: payload.filePath }] : []));
}

async function missingFile(fs: FileIdentityFs, path: string): Promise<boolean> {
  try { await fs.stat(path); return false; } catch (error) { return missingTarget(error); }
}

export async function openDocumentIdForPath(
  s: OpenDocuments, path: string, identityFs: () => Promise<FileIdentityFs | undefined>,
  exceptDocumentId: string | null = null,
): Promise<string | null> {
  const docs = openFileDocuments(s, exceptDocumentId);
  if (docs.length === 0) return null;
  let fs: FileIdentityFs | undefined;
  try { fs = await identityFs(); } catch { fs = undefined; }
  if (fs && await missingFile(fs, path)) return null;
  for (const doc of docs) if (await sameLocalFile(path, doc.path, fs)) return doc.id;
  return null;
}

export function openDocumentIdForPathText(s: OpenDocuments, path: string): string | null {
  return openFileDocuments(s, null).find((doc) => samePath(path, doc.path))?.id ?? null;
}
