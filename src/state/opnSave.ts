import { writeOpnLib } from '@/services/library/libraryOpn';
import type { CompanyPool } from '@/types/library';
import { createOpnWriter, type OpnWriter } from '@/services/opn/opnWorkerClient';
import { opnDocumentOf, type OpnSource } from './opnDocumentOf';

function appVersion(): string {
  return typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : '0.0.0';
}

let writer: OpnWriter | null = null;

export function opnBytesOf(source: OpnSource): Promise<Uint8Array> {
  writer ??= createOpnWriter();
  return writer.write(opnDocumentOf(source), { appVersion: appVersion() });
}

export function opnLibBytesOf(pool: CompanyPool): Promise<Uint8Array> {
  return writeOpnLib(pool, { appVersion: appVersion() });
}
