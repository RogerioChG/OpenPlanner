import type { Database } from 'sql.js';
import { RECORDED_SLOT_KEYS, type WithheldTaskTimeField } from '@/services/scheduleIo/recordedSlots';
import { unrecordedExportFields } from '@/state/recordedDatesSelectors';
import { loadSqlite } from './sqlite';
import type { OpnDocument, OpnWriteOptions } from './opnDocument';
import { OPN_APPLICATION_ID, OPN_FORMAT_NAME, OPN_SCHEMA_SQL, OPN_SCHEMA_VERSION, type OpnRowTable } from './opnSchema';

interface Identified { readonly id: string }

function insertRows(db: Database, table: OpnRowTable, rows: readonly Identified[], role?: 'project' | 'resource', from = 0): number {
  const statement = role
    ? db.prepare(`INSERT INTO ${table} (ord, id, role, data) VALUES (?, ?, ?, ?)`)
    : db.prepare(`INSERT INTO ${table} (ord, id, data) VALUES (?, ?, ?)`);
  try {
    rows.forEach((row, index) => {
      const values = role
        ? [from + index, row.id, role, JSON.stringify(row)]
        : [from + index, row.id, JSON.stringify(row)];
      statement.run(values);
    });
  } finally {
    statement.free();
  }
  return from + rows.length;
}

function recordedWithheldOf(doc: OpnDocument): Record<string, readonly WithheldTaskTimeField[]> | null {
  const recorded = doc.recordedDates;
  if (!doc.datesAsRecorded || !recorded?.times) return null;
  const out: Record<string, readonly WithheldTaskTimeField[]> = {};
  for (const task of doc.tasks) {
    const rec = recorded.times[task.id];
    const fields = rec ? unrecordedExportFields(rec) : RECORDED_SLOT_KEYS;
    if (fields.length > 0) out[task.id] = fields;
  }
  return out;
}

export function opnDocumentValues(doc: OpnDocument): Record<string, unknown> {
  return {
    activeBaselineId: doc.activeBaselineId,
    comparedBaselineIds: doc.comparedBaselineIds,
    minuteModelPending: doc.minuteModelPending,
    importPristine: doc.importPristine,
    recordedSourceFormat: doc.datesAsRecorded ? doc.recordedDates?.sourceFormat ?? null : null,
    recordedWithheld: recordedWithheldOf(doc),
    xerImportMetadata: doc.xerImportMetadata,
    xerSourceArchive: doc.xerSourceArchive,
    xerSourceProjectId: doc.xerSourceProjectId,
  };
}

export async function writeOpn(doc: OpnDocument, options: OpnWriteOptions): Promise<Uint8Array> {
  const SQL = await loadSqlite();
  const db = new SQL.Database();
  try {
    db.run(`PRAGMA application_id = ${OPN_APPLICATION_ID}`);
    db.run(`PRAGMA user_version = ${OPN_SCHEMA_VERSION}`);
    db.run('PRAGMA journal_mode = MEMORY');
    db.run('BEGIN');
    db.run(OPN_SCHEMA_SQL);
    const meta = db.prepare('INSERT INTO meta (key, value) VALUES (?, ?)');
    try {
      for (const [key, value] of [
        ['format', OPN_FORMAT_NAME],
        ['schemaVersion', String(OPN_SCHEMA_VERSION)],
        ['appVersion', options.appVersion],
        ['writtenAt', (options.writtenAt ?? new Date()).toISOString()],
      ]) meta.run([key, value]);
    } finally {
      meta.free();
    }
    db.run('INSERT INTO project (id, data) VALUES (1, ?)', [JSON.stringify(doc.project)]);
    const document = db.prepare('INSERT INTO document (key, data) VALUES (?, ?)');
    try {
      for (const [key, value] of Object.entries(opnDocumentValues(doc))) document.run([key, JSON.stringify(value ?? null)]);
    } finally {
      document.free();
    }
    const afterProjectCalendar = insertRows(db, 'calendars', [doc.calendar], 'project');
    insertRows(db, 'calendars', doc.calendars, 'resource', afterProjectCalendar);
    insertRows(db, 'tasks', doc.tasks);
    insertRows(db, 'relations', doc.sequences);
    insertRows(db, 'resources', doc.resources);
    insertRows(db, 'assignments', doc.assignments);
    insertRows(db, 'activity_code_types', doc.activityCodeTypes);
    insertRows(db, 'custom_fields', doc.customFieldDefs);
    insertRows(db, 'task_types', doc.customTaskTypes);
    insertRows(db, 'baselines', doc.baselines);
    db.run('COMMIT');
    return db.export();
  } finally {
    db.close();
  }
}
