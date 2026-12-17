import sqliteWasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import { provideSqliteWasm } from './sqlite';

export function provideAppSqliteWasm(): void {
  provideSqliteWasm({ wasmUrl: sqliteWasmUrl });
}
