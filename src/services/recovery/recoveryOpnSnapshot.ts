import type { SaveSource } from '@/state/saveSource';
import { opnBytesOf } from '@/state/opnSave';

const OPN_SNAPSHOT_PREFIX = 'OPN-SNAPSHOT;base64,';
const CHUNK = 0x8000;

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + CHUNK));
  }
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export function withoutArchiveBytes(source: SaveSource): SaveSource {
  const archive = source.xerSourceArchive;
  return archive ? { ...source, xerSourceArchive: { ...archive, byteChunks: [] } } : source;
}

export async function opnRecoverySnapshot(source: SaveSource): Promise<string> {
  return OPN_SNAPSHOT_PREFIX + bytesToBase64(await opnBytesOf(withoutArchiveBytes(source)));
}

export function isOpnRecoverySnapshot(snapshot: string): boolean {
  return snapshot.startsWith(OPN_SNAPSHOT_PREFIX);
}

export function opnRecoverySnapshotBytes(snapshot: string): Uint8Array | null {
  return isOpnRecoverySnapshot(snapshot) ? base64ToBytes(snapshot.slice(OPN_SNAPSHOT_PREFIX.length)) : null;
}
