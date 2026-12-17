import type { Database, SqlValue } from 'sql.js';
import type { ImportResult } from '@/services/importTypes';
import type { Task } from '@/types/task';
import type { WorkCalendar } from '@/types/calendar';
import {
  ALL_RECORDED_SLOT_KEYS, RECORDED_SLOT_KEYS, RECORDED_SPAN_SLOT_KEYS, type RecordedFieldKey, type WithheldTaskTimeField,
} from '@/services/scheduleIo/recordedSlots';
import { decodeXerSourceArchive } from '@/services/xerSourceArchive';
import { MINUTE_MODEL_TIME_MODEL } from '@/services/scheduleIo/scheduleConstants';
import { loadSqlite } from './sqlite';
import { OpnError } from './opnErrors';
import {
  OPN_APPLICATION_ID, OPN_REQUIRED_TABLES, OPN_SCHEMA_VERSION, SQLITE_APPLICATION_ID_OFFSET, SQLITE_HEADER,
  type OpnRowTable,
} from './opnSchema';

export function isOpnBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 100) return false;
  for (let i = 0; i < SQLITE_HEADER.length; i++) {
    if (bytes[i] !== SQLITE_HEADER.charCodeAt(i)) return false;
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return view.getUint32(SQLITE_APPLICATION_ID_OFFSET) === OPN_APPLICATION_ID;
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

function rows<T>(db: Database, table: OpnRowTable, where = ''): T[] {
  const result = db.exec(`SELECT data FROM ${table} ${where} ORDER BY ord`)[0];
  return (result?.values ?? []).map((row, index) => parsed(row[0], `${table} #${index}`) as T);
}

function documentValues(db: Database): Map<string, unknown> {
  const result = db.exec('SELECT key, data FROM document')[0];
  return new Map((result?.values ?? []).map(([key, data]) => [String(key), parsed(data, `document ${String(key)}`)]));
}

function checkStructure(db: Database): void {
  const version = Number(scalar(db, 'PRAGMA user_version'));
  if (version > OPN_SCHEMA_VERSION) {
    throw new OpnError('newer-version', `This file was saved by a newer OpenPlanner (format ${version})`);
  }
  if (version < 1) throw new OpnError('corrupt', 'Unknown file format version');
  if (scalar(db, 'PRAGMA quick_check') !== 'ok') throw new OpnError('corrupt', 'The database failed its integrity check');
  const result = db.exec("SELECT name FROM sqlite_schema WHERE type = 'table'")[0];
  const tables = new Set((result?.values ?? []).map(row => String(row[0])));
  const missing = OPN_REQUIRED_TABLES.filter(table => !tables.has(table));
  if (missing.length > 0) throw new OpnError('corrupt', `Missing tables: ${missing.join(', ')}`);
}

type Withheld = ReadonlyMap<string, ReadonlySet<WithheldTaskTimeField>>;

const WITHHELD_KEYS: ReadonlySet<string> = new Set(RECORDED_SLOT_KEYS);

function withheldOf(value: unknown): Withheld {
  const out = new Map<string, ReadonlySet<WithheldTaskTimeField>>();
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [id, fields] of Object.entries(value as Record<string, unknown>)) {
    if (!Array.isArray(fields)) continue;
    out.set(id, new Set(fields.filter((field): field is WithheldTaskTimeField =>
      typeof field === 'string' && WITHHELD_KEYS.has(field))));
  }
  return out;
}

function fillWithheldDates(tasks: readonly Task[], withheld: Withheld): void {
  for (const task of tasks) {
    const fields = withheld.get(task.id);
    if (!fields) continue;
    const time = task.time;
    if (fields.has('earlyStart')) time.earlyStart = time.scheduleStart;
    if (fields.has('earlyFinish')) time.earlyFinish = time.scheduleFinish;
    if (fields.has('lateStart')) time.lateStart = time.scheduleStart;
    if (fields.has('lateFinish')) time.lateFinish = time.scheduleFinish;
  }
}

function recordedFieldsOf(tasks: readonly Task[], withheld: Withheld): Record<string, RecordedFieldKey[]> {
  const keys: readonly RecordedFieldKey[] = [...ALL_RECORDED_SLOT_KEYS, ...RECORDED_SPAN_SLOT_KEYS];
  const out: Record<string, RecordedFieldKey[]> = {};
  for (const task of tasks) {
    const time = task.time as unknown as Record<string, unknown>;
    const absent = withheld.get(task.id);
    out[task.id] = keys.filter(key => time[key] !== undefined && time[key] !== null
      && !absent?.has(key as WithheldTaskTimeField));
  }
  return out;
}

export async function withArchivedRecordedTimes(parsed: ImportResult): Promise<ImportResult> {
  const archive = parsed.xerSourceArchive;
  const projectId = parsed.xerSourceProjectId;
  if (parsed.recordedTimes || !archive || !projectId || archive.byteChunks.length === 0) return parsed;
  try {
    const { reconstructXerSourceFromBytes } = await import('@/services/xer/xerReader');
    const recordedTimes = reconstructXerSourceFromBytes(decodeXerSourceArchive(archive)).recordedTimesByProject[projectId];
    return recordedTimes ? { ...parsed, recordedTimes, recordedTimesOrigin: 'xer-archive' } : parsed;
  } catch {
    return parsed;
  }
}

export async function readOpn(bytes: Uint8Array): Promise<ImportResult> {
  return withArchivedRecordedTimes(readOpnDatabase(await openOpnDatabase(bytes)));
}

async function openOpnDatabase(bytes: Uint8Array): Promise<Database> {
  if (!isOpnBytes(bytes)) throw new OpnError('not-opn', 'This is not an OpenPlanner (.opn) file');
  const SQL = await loadSqlite();
  let db: Database;
  try {
    db = new SQL.Database(bytes);
  } catch (err) {
    throw new OpnError('corrupt', `The file could not be opened as SQLite: ${String(err)}`);
  }
  return db;
}

function readOpnDatabase(db: Database): ImportResult {
  try {
    db.run('PRAGMA trusted_schema = OFF');
    db.run('PRAGMA query_only = ON');
    checkStructure(db);
    const project = parsed(scalar(db, 'SELECT data FROM project WHERE id = 1'), 'project') as ImportResult['project'];
    const [calendar] = rows<WorkCalendar>(db, 'calendars', "WHERE role = 'project'");
    if (!calendar) throw new OpnError('corrupt', 'The project calendar is missing');
    const tasks = rows<Task>(db, 'tasks');
    const values = documentValues(db);
    const value = <T>(key: string, fallback: T): T => (values.has(key) && values.get(key) !== null ? values.get(key) as T : fallback);
    const minuteModelPending = value('minuteModelPending', false);
    const recordedSourceFormat = value<ImportResult['recordedSourceFormat'] | null>('recordedSourceFormat', null);
    const xerSourceProjectId = value<string | null>('xerSourceProjectId', null);
    const xer = value<ImportResult['xer'] | null>('xerImportMetadata', null);
    const xerSourceArchive = value<ImportResult['xerSourceArchive'] | null>('xerSourceArchive', null);
    const withheld = withheldOf(values.get('recordedWithheld'));
    fillWithheldDates(tasks, withheld);
    return {
      project,
      calendar,
      tasks,
      sequences: rows(db, 'relations'),
      resources: rows(db, 'resources'),
      assignments: rows(db, 'assignments'),
      resourceCalendars: rows(db, 'calendars', "WHERE role = 'resource'"),
      activityCodeTypes: rows(db, 'activity_code_types'),
      customFieldDefs: rows(db, 'custom_fields'),
      customTaskTypes: rows(db, 'task_types'),
      baselines: rows(db, 'baselines'),
      activeBaselineId: value<string | null>('activeBaselineId', null),
      comparedBaselineIds: value('comparedBaselineIds', [null, null]),
      ...(minuteModelPending ? {} : { timeModel: MINUTE_MODEL_TIME_MODEL }),
      importPristine: value('importPristine', false),
      recordedFields: recordedFieldsOf(tasks, withheld),
      recordedTimesOrigin: 'ifc-own',
      ...(recordedSourceFormat ? { recordedSourceFormat } : {}),
      ...(xer ? { xer, xerOrigin: 'xer-archive' as const } : {}),
      ...(xerSourceArchive ? { xerSourceArchive } : {}),
      ...(xerSourceProjectId ? { xerSourceProjectId } : {}),
    };
  } catch (err) {
    if (err instanceof OpnError) throw err;
    throw new OpnError('corrupt', `The file is damaged: ${String(err)}`);
  } finally {
    db.close();
  }
}
