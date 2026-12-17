import type { RecoveryArchiveSupplier } from '@/services/recovery/recoveryStore';
import { decodeXerSourceArchive, type XerSourceArchive } from '@/services/xerSourceArchive';

interface WithArchive { readonly xerSourceArchive?: XerSourceArchive | null }

export function xerArchiveRef(payload: WithArchive): { xerArchive?: string } {
  return payload.xerSourceArchive ? { xerArchive: payload.xerSourceArchive.sha256 } : {};
}

export function recoveryArchivesOf(payloads: readonly WithArchive[]): Map<string, RecoveryArchiveSupplier> {
  const out = new Map<string, RecoveryArchiveSupplier>();
  for (const { xerSourceArchive: archive } of payloads) {
    if (archive && !out.has(archive.sha256)) out.set(archive.sha256, () => decodeXerSourceArchive(archive));
  }
  return out;
}
