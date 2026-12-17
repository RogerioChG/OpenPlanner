import type { Database, SqlValue } from 'sql.js';
import { loadSqlite } from '@/services/opn/sqlite';
import { OpnError } from '@/services/opn/opnErrors';
import { SQLITE_APPLICATION_ID_OFFSET, SQLITE_HEADER } from '@/services/opn/opnSchema';
import { normalizePoolShape } from './libraryOps';
import type { CompanyPool } from '@/types/library';

export const OPNLIB_EXTENSION = 'opnlib';
export const OPNLIB_FILE_FILTERS = [{ name: 'OpenPlanner Library', extensions: [OPNLIB_EXTENSION] }];
export const OPNLIB_APPLICATION_ID = 0x4f504c31;
export const OPNLIB_SCHEMA_VERSION = 1;
const OPNLIB_FORMAT_NAME = 'openplanner-library';

const OPNLIB_TABLES = ['meta', 'pool', 'calendars', 'resources'] as const;

const json = 'data TEXT NOT NULL CHECK (json_valid(data))';
const virtual = (name: string, path: string) => `${name} TEXT GENERATED ALWAYS AS (json_extract(data, '${path}')) VIRTUAL`;

const OPNLIB_SCHEMA_SQL = `
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE pool (id INTEGER PRIMARY KEY CHECK (id = 1), ${json}, ${virtual('company_name', '$.companyName')});
CREATE TABLE calendars (ord INTEGER PRIMARY KEY, id TEXT NOT NULL, ${json}, ${virtual('name', '$.name')});
CREATE TABLE resources (ord INTEGER PRIMARY KEY, id TEXT NOT NULL, ${json}, ${virtual('name', '$.name')}, ${virtual('type', '$.type')});
`;

export interface OpnLibWriteOptions {
  readonly appVersion: string;
  readonly writtenAt?: Date;
}

export function isOpnLibBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 100) return false;
  for (let i = 0; i < SQLITE_HEADER.length; i++) {
    if (bytes[i] !== SQLITE_HEADER.charCodeAt(i)) return false;
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return view.getUint32(SQLITE_APPLICATION_ID_OFFSET) === OPNLIB_APPLICATION_ID;
}

function insertRows(db: Database, table: 'calendars' | 'resources', rows: readonly { readonly id: string }[]): void {
  const statement = db.prepare(`INSERT INTO ${table} (ord, id, data) VALUES (?, ?, ?)`);
  try {
    rows.forEach((row, index) => statement.run([index, row.id, JSON.stringify(row)]));
  } finally {
    statement.free();
  }
}

export async function writeOpnLib(pool: CompanyPool, options: OpnLibWriteOptions): Promise<Uint8Array> {
  const SQL = await loadSqlite();
  const db = new SQL.Database();
  try {
    db.run(`PRAGMA application_id = ${OPNLIB_APPLICATION_ID}`);
    db.run(`PRAGMA user_version = ${OPNLIB_SCHEMA_VERSION}`);
    db.run('PRAGMA journal_mode = MEMORY');
    db.run('BEGIN');
    db.run(OPNLIB_SCHEMA_SQL);
    const meta = db.prepare('INSERT INTO meta (key, value) VALUES (?, ?)');
    try {
      for (const [key, value] of [
        ['format', OPNLIB_FORMAT_NAME],
        ['schemaVersion', String(OPNLIB_SCHEMA_VERSION)],
        ['appVersion', options.appVersion],
        ['writtenAt', (options.writtenAt ?? new Date()).toISOString()],
      ]) meta.run([key, value]);
    } finally {
      meta.free();
    }
    const { calendars, resources, ...head } = pool;
    db.run('INSERT INTO pool (id, data) VALUES (1, ?)', [JSON.stringify(head)]);
    insertRows(db, 'calendars', calendars);
    insertRows(db, 'resources', resources);
    db.run('COMMIT');
    return db.export();
  } finally {
    db.close();
  }
}

function scalar(db: Database, sql: string): SqlValue {
  return db.exec(sql)[0]?.values[0]?.[0] ?? null;
}

function parsed(text: SqlValue, where: string): unknown {
  if (typeof text !== 'string') throw new OpnError('corrupt', `${where}: missing data`);
  try {
    return JSON.parse(text);
  } catch {
    throw new OpnError('corrupt', `${where}: unreadable data`);
  }
}

function rows(db: Database, table: 'calendars' | 'resources'): unknown[] {
  const result = db.exec(`SELECT data FROM ${table} ORDER BY ord`)[0];
  return (result?.values ?? []).map((row, index) => parsed(row[0], `${table} #${index}`));
}

export async function readOpnLib(bytes: Uint8Array): Promise<CompanyPool> {
  if (!isOpnLibBytes(bytes)) throw new OpnError('not-opn', 'This is not an OpenPlanner library (.opnlib) file');
  const SQL = await loadSqlite();
  let db: Database;
  try {
    db = new SQL.Database(bytes);
  } catch (err) {
    throw new OpnError('corrupt', `The file could not be opened as SQLite: ${String(err)}`);
  }
  try {
    db.run('PRAGMA trusted_schema = OFF');
    db.run('PRAGMA query_only = ON');
    const version = Number(scalar(db, 'PRAGMA user_version'));
    if (version > OPNLIB_SCHEMA_VERSION) {
      throw new OpnError('newer-version', `This library was saved by a newer OpenPlanner (format ${version})`);
    }
    if (version < 1) throw new OpnError('corrupt', 'Unknown library format version');
    if (scalar(db, 'PRAGMA quick_check') !== 'ok') throw new OpnError('corrupt', 'The database failed its integrity check');
    const result = db.exec("SELECT name FROM sqlite_schema WHERE type = 'table'")[0];
    const tables = new Set((result?.values ?? []).map(row => String(row[0])));
    const missing = OPNLIB_TABLES.filter(table => !tables.has(table));
    if (missing.length > 0) throw new OpnError('corrupt', `Missing tables: ${missing.join(', ')}`);
    const head = parsed(scalar(db, 'SELECT data FROM pool WHERE id = 1'), 'pool') as Partial<CompanyPool>;
    const raw = { ...head, calendars: rows(db, 'calendars'), resources: rows(db, 'resources') } as Partial<CompanyPool>;
    const cid = typeof raw.companyId === 'string' && raw.companyId ? raw.companyId : '';
    return normalizePoolShape(cid, raw, []);
  } catch (err) {
    if (err instanceof OpnError) throw err;
    throw new OpnError('corrupt', `The library file is damaged: ${String(err)}`);
  } finally {
    db.close();
  }
}
