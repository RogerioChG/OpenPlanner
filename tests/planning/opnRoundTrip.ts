import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { provideSqliteWasm, readOpn, sqliteWasmProvided, writeOpn } from '@/services/opn';
import { opnDocumentOf, type OpnSource } from '@/state/opnDocumentOf';
import type { ImportResult } from '@/services/importTypes';

const require = createRequire(import.meta.url);

export function provideNodeSqlite(): void {
  if (sqliteWasmProvided()) return;
  const wasm = readFileSync(require.resolve('sql.js/dist/sql-wasm-browser.wasm'));
  provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });
}

provideNodeSqlite();

export const FIXTURE_PLANS_DIR = join(dirname(fileURLToPath(import.meta.url)), '../fixtures/planningen');

export async function opnBytes(state: OpnSource): Promise<Uint8Array> {
  return writeOpn(opnDocumentOf(state), { appVersion: 'test' });
}

export async function opnRoundTrip(state: OpnSource): Promise<ImportResult> {
  return readOpn(await opnBytes(state));
}

export async function readOpnFile(path: string): Promise<ImportResult> {
  return readOpn(new Uint8Array(readFileSync(path)));
}

export async function readFixturePlan(name: string): Promise<ImportResult> {
  return readOpnFile(join(FIXTURE_PLANS_DIR, name.endsWith('.opn') ? name : `${name}.opn`));
}
