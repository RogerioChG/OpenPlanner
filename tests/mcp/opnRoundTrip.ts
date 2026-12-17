import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { provideSqliteWasm, readOpn, writeOpn } from '@/services/opn';
import { opnDocumentOf, type OpnSource } from '@/state/opnDocumentOf';
import type { ImportResult } from '@/services/importTypes';

const wasm = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../../node_modules/sql.js/dist/sql-wasm-browser.wasm'));
provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });

export async function opnRoundTrip(state: OpnSource): Promise<ImportResult> {
  return readOpn(await writeOpn(opnDocumentOf(state), { appVersion: 'test' }));
}
