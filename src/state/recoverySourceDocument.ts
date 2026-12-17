import type { DocumentPayload } from './documentContract';
import type { RecoverySourceDocument } from '@/services/recovery/recoveryDelta';

export function recoverySourceDocument(id: string, payload: DocumentPayload): RecoverySourceDocument {
  return {
    id,
    source: payload,
    filePath: payload.filePath,
    ...(payload.siteFileId ? {
      siteFileId: payload.siteFileId,
      ...(payload.siteFileVersion ? { siteFileVersion: payload.siteFileVersion } : {}),
    } : {}),
    isDirty: payload.isDirty,
    datesAsRecorded: payload.datesAsRecorded,
  };
}
