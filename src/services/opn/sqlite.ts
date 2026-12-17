/// <reference path="./sqljs-browser.d.ts" />
import type { SqlJsStatic } from 'sql.js';
import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';
import { OpnError } from './opnErrors';

export type SqliteWasmSource =
  | { readonly wasmBinary: ArrayBuffer }
  | { readonly wasmUrl: string };

let source: SqliteWasmSource | null = null;
let loading: Promise<SqlJsStatic> | null = null;

export function provideSqliteWasm(next: SqliteWasmSource): void {
  source = next;
  loading = null;
}

export function sqliteWasmProvided(): boolean {
  return source !== null;
}

export function loadSqlite(): Promise<SqlJsStatic> {
  if (loading) return loading;
  const given = source;
  if (!given) return Promise.reject(new OpnError('sqlite-unavailable', 'SQLite WebAssembly was not provided'));
  const config = 'wasmBinary' in given
    ? { wasmBinary: given.wasmBinary }
    : { locateFile: () => given.wasmUrl };
  const started = initSqlJs(config).catch((err: unknown) => {
    loading = null;
    throw new OpnError('sqlite-unavailable', `SQLite WebAssembly could not start: ${String(err)}`);
  });
  loading = started;
  return started;
}
