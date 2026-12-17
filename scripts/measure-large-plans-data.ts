import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { generateBenchmarkProject } from '@/services/benchmark/generateProject';
import { CPMSolver } from '@/engine/scheduler/CPMSolver';
import { solveOptionsFor } from '@/engine/scheduler/solveInput';
import { expandSummaryRelations } from '@/engine/scheduler/expandSummaryRelations';
import { applyCpmResult } from '@/engine/scheduler/applyCpmResult';
import { provideSqliteWasm, readOpn, writeOpn } from '@/services/opn';
import { documentDataFromImport } from '@/services/documentData';
import { isLeafTask } from '@/utils/taskHierarchy';
import type { Task } from '@/types/task';

const SEED = 0x5eed;

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const out = arg('--out');
if (!out) {
  console.error('gebruik: measure-large-plans-data.ts --out <map> [--sizes 1000,5000,10000] [--repeats 3]');
  process.exit(2);
}
const sizes = (arg('--sizes') ?? '1000,5000,10000').split(',').map(Number);
const repeats = Math.max(1, Number(arg('--repeats') ?? 3));
const compactTaskTimes = process.argv.includes('--compact-taaktijden');
const measureIndent = process.argv.includes('--meet-inspringen');
const measureCalendar = process.argv.includes('--meet-kalender');
const clock = new Date('2026-01-05T00:00:01Z');
if (sizes.some(s => !Number.isInteger(s) || s < 10)) {
  console.error(`ongeldige --sizes: ${arg('--sizes')}`);
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const wasm = readFileSync(createRequire(resolve(process.cwd(), 'package.json')).resolve('sql.js/dist/sql-wasm-browser.wasm'));
provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });

function stats(samples: number[]) {
  const sorted = [...samples].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const r = (v: number) => Math.round(v * 10) / 10;
  return { median: r(median), min: r(sorted[0]), max: r(sorted[sorted.length - 1]), samples: samples.map(r) };
}

function depthOf(task: Task, byId: Map<string, Task>): number {
  let d = 0;
  let cur = task;
  while (cur.parentId) {
    const p = byId.get(cur.parentId);
    if (!p) break;
    cur = p;
    d++;
  }
  return d;
}

const datasets = [];
for (const size of sizes) {
  const generated = generateBenchmarkProject(size, { seed: SEED });
  if (measureIndent) {
    const first = generated.tasks.find(task => task.id === 'bm-leaf-0');
    const parent = generated.tasks.find(task => task.id === first?.parentId);
    if (!parent || parent.childIds[0] !== first?.id || parent.childIds.length < 2) throw new Error('Zustertaken voor inspringen ontbreken');
    const indentPair = new Set(parent.childIds.slice(0, 2));
    generated.sequences = generated.sequences.filter(relation => !indentPair.has(relation.predecessorId) && !indentPair.has(relation.successorId));
    generated.assignments = generated.assignments.filter(assignment => !indentPair.has(assignment.taskId));
    for (const task of generated.tasks) if (indentPair.has(task.id)) task.resourceIds = [];
  }
  const data = compactTaskTimes ? {
    ...generated,
    sequences: generated.sequences.filter((_, position) => position % 4 === 0),
    assignments: [],
    tasks: generated.tasks.map(task => ({ ...task, resourceIds: [] })),
  } : generated;
  const byId = new Map(data.tasks.map(t => [t.id, t]));
  const leaves = data.tasks.filter(isLeafTask);
  const summaries = data.tasks.filter(t => !isLeafTask(t));
  const summaryLevels = new Set(summaries.map(t => depthOf(t, byId)));
  const maxDepth = Math.max(...data.tasks.map(t => depthOf(t, byId)));
  const relationsByType: Record<string, number> = {};
  for (const s of data.sequences) relationsByType[s.type] = (relationsByType[s.type] ?? 0) + 1;
  const resourcesByType: Record<string, number> = {};
  for (const r of data.resources) resourcesByType[r.type] = (resourcesByType[r.type] ?? 0) + 1;
  const { sequences: expanded } = expandSummaryRelations(data.tasks, data.sequences);

  const cpm: number[] = [];
  let result = null as ReturnType<CPMSolver['solve']> | null;
  for (let i = 0; i < repeats; i++) {
    const solver = new CPMSolver(leaves, expanded, data.calendar, [data.calendar], solveOptionsFor(data.project));
    const t0 = performance.now();
    result = solver.solve();
    cpm.push(performance.now() - t0);
  }
  if (!result || result.error) throw new Error(`rekenen mislukt bij ${size}: ${result?.error ?? 'geen resultaat'}`);
  applyCpmResult(data.tasks, result, { projectCalendar: data.calendar, calendars: [data.calendar] });
  const critical = [...result.tasks.values()].filter(t => t.isCritical).length;

  const write: number[] = [];
  let bytes: Uint8Array = new Uint8Array();
  const input = documentDataFromImport(measureCalendar ? { ...data, resourceCalendars: [{ ...data.calendar, id: 'meting-kalender', name: 'Meetkalender' }] } : data);
  for (let i = 0; i < repeats; i++) {
    const t0 = performance.now();
    bytes = await writeOpn({ ...input, datesAsRecorded: false, recordedDates: null }, { appVersion: 'meting', writtenAt: clock });
    write.push(performance.now() - t0);
  }
  const read: number[] = [];
  let readTasks = 0;
  for (let i = 0; i < repeats; i++) {
    const t0 = performance.now();
    const parsed = await readOpn(bytes);
    read.push(performance.now() - t0);
    readTasks = parsed.tasks.length;
  }
  if (readTasks !== data.tasks.length) throw new Error(`round-trip ${size}: ${readTasks} ≠ ${data.tasks.length} taken`);

  const file = `plan-${size}.opn`;
  const path = join(out, file);
  writeFileSync(path, bytes);
  const cal = data.calendar;
  datasets.push({
    size,
    file,
    fileBytes: statSync(path).size,
    fileSha256: createHash('sha256').update(readFileSync(path)).digest('hex'),
    generator: { function: 'generateBenchmarkProject', seed: `0x${SEED.toString(16)}`, resourceCount: data.resources.length },
    tasks: data.tasks.length,
    leafWorkTasks: leaves.filter(t => !t.isMilestone).length,
    milestones: leaves.filter(t => t.isMilestone).length,
    summaryTasks: summaries.length,
    summaryLevels: summaryLevels.size,
    wbsDepth: maxDepth + 1,
    relations: data.sequences.length,
    relationsByType,
    relationsWithLag: data.sequences.filter(s => s.lagDays !== 0).length,
    resources: data.resources.length,
    resourcesByType,
    assignments: data.assignments.length,
    tasksWithAssignment: new Set(data.assignments.map(a => a.taskId)).size,
    calendars: [{
      name: cal.name,
      workDays: cal.workDays,
      hours: `${String(cal.workStartHour).padStart(2, '0')}:00-${String(cal.workEndHour).padStart(2, '0')}:00`,
      hoursPerDay: cal.hoursPerDay,
      holidayPeriods: cal.holidays.length,
    }],
    projectStart: data.project.startDate,
    computedFinish: result.projectEnd ?? null,
    criticalTasks: critical,
    node: { repeats, cpmMs: stats(cpm), opnWriteMs: stats(write), opnReadMs: stats(read) },
  });
  console.log(`dataset ${size}: ${data.tasks.length} taken, ${data.sequences.length} relaties, ${data.assignments.length} toewijzingen, ${(bytes.length / 1e6).toFixed(1)} MB`);
}

writeFileSync(join(out, 'datasets.json'), JSON.stringify({ seed: SEED, sizes, repeats, datasets }, null, 2));
