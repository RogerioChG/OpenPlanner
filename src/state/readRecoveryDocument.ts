import type { LoadedRecoveryDoc } from '@/services/recovery/recoveryStore';
import { opnRecoverySnapshotBytes } from '@/services/recovery/recoveryOpnSnapshot';
import type { ImportResult } from '@/services/importTypes';
import { chunkXerArchiveBytes } from '@/services/xerSourceArchive';
import { recoveryInputFromParsed, type RecoveryDocInput } from './documentContract';

function withArchiveBytes(parsed: ImportResult, bytes: Uint8Array | undefined): ImportResult {
  const archive = parsed.xerSourceArchive;
  if (!archive || archive.byteChunks.length > 0 || archive.byteLength === 0) return parsed;
  const chunked = bytes ? chunkXerArchiveBytes(bytes) : null;
  if (chunked && chunked.byteLength === archive.byteLength && chunked.sha256 === archive.sha256) {
    return { ...parsed, xerSourceArchive: { ...archive, byteChunks: chunked.byteChunks } };
  }
  const { xerSourceArchive: _archive, xer: _xer, ...rest } = parsed;
  return {
    ...rest,
    xerArchiveIssue: { code: 'bytes-missing', detail: `recovery archive ${archive.sha256} is missing or does not match` },
  };
}

export async function readRecoveryEntry(document: LoadedRecoveryDoc): Promise<RecoveryDocInput | null> {
  const bytes = opnRecoverySnapshotBytes(document.ifc);
  if (!bytes) return null;
  const { readOpn, withArchivedRecordedTimes } = await import('@/services/opn/opnReader');
  const parsed = await withArchivedRecordedTimes(withArchiveBytes(await readOpn(bytes), document.xerArchiveBytes));
  return recoveryInputFromParsed(parsed, {
    id: document.id, filePath: document.filePath, siteFileId: document.siteFileId ?? null,
    siteFileVersion: document.siteFileVersion ?? null,
    isDirty: document.isDirty, datesAsRecorded: document.datesAsRecorded,
  });
}
