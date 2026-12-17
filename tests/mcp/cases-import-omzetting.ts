import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeMcpContext, useAppStore, test, assert, assertEq, run } from './harness';
import { handleMcpMessage } from '@/services/mcp/dispatcher';
import { fileToolDeps, type McpFileFs } from '@/services/mcp/tools/fileTools';
import type { McpContext, McpToolResult, McpToolOk } from '@/services/mcp/contracts';
import { provideSqliteWasm, readOpn, writeOpn } from '@/services/opn';
import { opnDocumentOf } from '@/state/opnDocumentOf';
import type { Task } from '@/types/task';

const S = () => useAppStore.getState();
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const wasm = readFileSync(join(ROOT, 'node_modules/sql.js/dist/sql-wasm-browser.wasm'));
provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });

const HOME = '/home/tester';
const files = new Map<string, Uint8Array>();
const fs: McpFileFs = {
  homeDir: async () => HOME,
  exists: async (p) => files.has(p),
  stat: async () => { throw new Error('Import vraagt geen bestandsidentiteit op'); },
  writeUserBytes: async (p, c) => { files.set(p, c); },
  readTextFile: async (p) => {
    const v = files.get(p);
    if (v === undefined) throw new Error(`ENOENT: ${p}`);
    return new TextDecoder().decode(v);
  },
  readFile: async (p) => {
    const v = files.get(p);
    if (v === undefined) throw new Error(`ENOENT: ${p}`);
    return v;
  },
};
fileToolDeps.getFs = async () => fs;

let rpcId = 0;
async function callOk(name: string, args: unknown, ctx: McpContext): Promise<McpToolOk> {
  const raw = await handleMcpMessage(
    JSON.stringify({ jsonrpc: '2.0', id: ++rpcId, method: 'tools/call', params: { name, arguments: args } }),
    ctx,
  );
  const resp = JSON.parse(raw);
  assert(resp.result !== undefined, `${name}: JSON-RPC-fout i.p.v. een toolresultaat: ${raw.slice(0, 300)}`);
  const res = resp.result.structuredContent as McpToolResult;
  assert(res.ok, `${name} gaf een fout: ${res.ok ? '' : res.error}`);
  return res as McpToolOk;
}

interface ImportData {
  documents: { documentId: string; minuteModelConversion?: { shiftedTasks: number; maxShiftWorkdays: number } }[];
  notice?: string;
}

function resetToSingleEmptyDocument(): void {
  for (const d of [...S().documents]) {
    if (d.id !== S().activeDocumentId) S().closeDocument(d.id);
  }
  S().closeDocument(S().activeDocumentId);
}

const LEGACY_PATH = `${HOME}/oud-lopend.opn`;
const MODERN_PATH = `${HOME}/nieuw-lopend.opn`;

const RUNNING: Task = {
  ...S().tasks[0],
  id: 'task-lopend', name: 'Lopend 32%', description: '', wbsCode: '1', taskType: 'CONSTRUCTION', status: 'STARTED',
  isMilestone: false, priority: 500, parentId: null, childIds: [], resourceIds: [],
  time: {
    durationType: 'WORKTIME', durationUnit: 'days', scheduleDuration: 5,
    scheduleStart: '2026-06-01T07:00', scheduleFinish: '2026-06-05T07:00',
    earlyStart: '2026-06-01T07:00', earlyFinish: '2026-06-05T16:00',
    lateStart: '2026-06-01T07:00', lateFinish: '2026-06-05T16:00',
    freeFloat: 0, totalFloat: 0, isCritical: true,
    actualStart: '2026-06-01T07:00', remainingTime: 3.4, completion: 0.32,
  },
};

test('de fixture is een oud bestand met het einde van vóór de omzetting', async () => {
  const base = S();
  const legacy = await writeOpn({
    ...opnDocumentOf(base),
    project: { ...base.project, startDate: '2026-06-01', statusDate: '2026-06-03' },
    tasks: [RUNNING], sequences: [], resources: [], assignments: [], baselines: [], activeBaselineId: null,
    minuteModelPending: true,
  }, { appVersion: 'test' });
  files.set(LEGACY_PATH, legacy);
  const read = await readOpn(legacy);
  assertEq(read.timeModel, undefined, 'geen TimeModel');
  assertEq(read.tasks[0].time.earlyFinish, '2026-06-05T16:00', 'einde in het bestand');
});

test('import van een oud bestand meldt de omzetting: aantal taken en grootste verschuiving', async () => {
  resetToSingleEmptyDocument();
  const res = await callOk('planner_import_schedule', { path: LEGACY_PATH }, makeMcpContext());
  const data = res.data as ImportData;
  assertEq(data.documents[0].minuteModelConversion, { shiftedTasks: 1, maxShiftWorkdays: 0.4 },
    'de inventaris noemt de omzetting');
  assert(data.notice?.includes('1 task has a different start or finish; the largest shift is 0.4 workdays'),
    `de notice zegt het aan de agent: ${data.notice}`);
  const notice = S().ui.notifications.find(n => n.messageKey === 'notifications.minuteModelConverted');
  assertEq([notice?.params?.count, notice?.numberParams?.days], [1, 0.4], 'de app-melding telt hetzelfde');
  assertEq(S().tasks[0].time.earlyFinish, '2026-06-08T10:12', 'het openen rekende de exacte rest');
});

test('import van een nieuw bestand (met TimeModel) meldt niets', async () => {
  const modern = await writeOpn(opnDocumentOf(S()), { appVersion: 'test' });
  assertEq((await readOpn(modern)).timeModel, 'MINUTES-1', 'het nieuwe bestand draagt de markering');
  files.set(MODERN_PATH, modern);
  resetToSingleEmptyDocument();
  const res = await callOk('planner_import_schedule', { path: MODERN_PATH }, makeMcpContext());
  const data = res.data as ImportData;
  assertEq(data.documents[0].minuteModelConversion, undefined, 'geen omzetting in de inventaris');
  assertEq(data.notice, undefined, 'geen notice');
  assertEq(S().tasks[0].time.earlyFinish, '2026-06-08T10:12', 'dezelfde datum, nu zonder omzetting');
});

await run();
