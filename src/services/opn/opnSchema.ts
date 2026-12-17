export const OPN_EXTENSION = 'opn';
export const OPN_APPLICATION_ID = 0x4f504e31;
export const OPN_SCHEMA_VERSION = 1;
export const OPN_FORMAT_NAME = 'openplanner';

export const SQLITE_HEADER = 'SQLite format 3\u0000';
export const SQLITE_APPLICATION_ID_OFFSET = 68;

export const OPN_ROW_TABLES = [
  'calendars', 'tasks', 'relations', 'resources', 'assignments',
  'activity_code_types', 'custom_fields', 'task_types', 'baselines',
] as const;

export type OpnRowTable = typeof OPN_ROW_TABLES[number];

export const OPN_REQUIRED_TABLES = ['meta', 'project', 'document', ...OPN_ROW_TABLES] as const;

const json = (column = 'data') => `${column} TEXT NOT NULL CHECK (json_valid(${column}))`;
const virtual = (name: string, path: string, type = 'TEXT') =>
  `${name} ${type} GENERATED ALWAYS AS (json_extract(data, '${path}')) VIRTUAL`;

export const OPN_SCHEMA_SQL = `
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE project (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  ${json()},
  ${virtual('name', '$.name')}
);
CREATE TABLE document (key TEXT PRIMARY KEY, ${json()}) WITHOUT ROWID;
CREATE TABLE calendars (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('project', 'resource')),
  ${json()},
  ${virtual('name', '$.name')}
);
CREATE TABLE tasks (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL,
  ${json()},
  ${virtual('name', '$.name')},
  ${virtual('wbs_code', '$.wbsCode')},
  ${virtual('parent_id', '$.parentId')},
  ${virtual('schedule_start', '$.time.scheduleStart')},
  ${virtual('schedule_finish', '$.time.scheduleFinish')},
  ${virtual('completion', '$.time.completion', 'REAL')}
);
CREATE TABLE relations (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL,
  ${json()},
  ${virtual('predecessor_id', '$.predecessorId')},
  ${virtual('successor_id', '$.successorId')},
  ${virtual('type', '$.type')}
);
CREATE TABLE resources (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL,
  ${json()},
  ${virtual('name', '$.name')},
  ${virtual('type', '$.type')}
);
CREATE TABLE assignments (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL,
  ${json()},
  ${virtual('task_id', '$.taskId')},
  ${virtual('resource_id', '$.resourceId')}
);
CREATE TABLE activity_code_types (ord INTEGER PRIMARY KEY, id TEXT NOT NULL, ${json()});
CREATE TABLE custom_fields (ord INTEGER PRIMARY KEY, id TEXT NOT NULL, ${json()});
CREATE TABLE task_types (ord INTEGER PRIMARY KEY, id TEXT NOT NULL, ${json()});
CREATE TABLE baselines (
  ord INTEGER PRIMARY KEY, id TEXT NOT NULL,
  ${json()},
  ${virtual('name', '$.name')}
);
CREATE INDEX tasks_id ON tasks (id);
CREATE INDEX relations_id ON relations (id);
CREATE INDEX resources_id ON resources (id);
CREATE INDEX assignments_task ON assignments (task_id);
`;
