import './domStub';
import { isDeepStrictEqual } from 'node:util';
import { createAppStoreContext } from '@/state/appStoreFactory';
import { computeResourceLoad, computeHistogramReport, type DailyLoad } from '@/engine/scheduler/ResourceLoad';
import { levelResources, type LevelingOptions } from '@/engine/scheduler/ResourceLeveler';
import { solveProject } from '@/engine/scheduler/solveProject';
import { effectiveSchedulingOptions } from '@/engine/scheduler/conventions/registry';
import { writeLevelingResult } from '@/utils/taskDefaults';
import { makeBands } from '@/utils/effectiveWorkTime';
import { legacyCpmOptions } from './legacySolveOptions';
import type { WorkCalendar } from '@/types/calendar';
import type { EffectiveSchedulingOptions } from '@/types/project';
import type { Task } from '@/types/task';
import type { Sequence } from '@/types/sequence';
import type { Resource, ResourceAssignment } from '@/types/resource';
import { checkVoltooid } from './checkKit';

const calendar: WorkCalendar = {
  id: 'cal', name: 'cal', description: '', workDays: [1, 2, 3, 4, 5],
  workStartHour: 8, workEndHour: 16, hoursPerDay: 8, holidays: [],
  workTime: makeBands([1, 2, 3, 4, 5], [{ start: 480, end: 960 }]),
};
const shortFriday: WorkCalendar = { ...calendar, workStartHour: 7, workEndHour: 15, workTime: {
  byWeekday: { ...makeBands([1, 2, 3, 4, 5], [{ start: 420, end: 900 }]).byWeekday, 5: [{ start: 420, end: 780 }] },
} };
const OPS = effectiveSchedulingOptions({});
const P6 = effectiveSchedulingOptions({ schedulingProfile: { baseId: 'p6', id: 'p6', name: '', overrides: {} } });
const resource = { id: 'r', name: 'r', type: 'LABOR' as const, description: '', maxUnits: 1 };
let checks = 0;
const failures: string[] = [];
function eq(label: string, actual: unknown, expected: unknown): void {
  checks++;
  if (!isDeepStrictEqual(actual, expected)) failures.push(`${label}: kreeg ${JSON.stringify(actual)}, verwacht ${JSON.stringify(expected)}`);
}
function task(id: string, start: string, finish: string, duration = 1,
  extra: Partial<Omit<Task, 'time'>> & { time?: Partial<Task['time']> } = {}): Task {
  return {
    id, name: id, description: '', wbsCode: '1', taskType: 'CONSTRUCTION', status: 'NOT_STARTED',
    isMilestone: false, priority: 500, parentId: null, childIds: [], resourceIds: ['r'], ...extra,
    time: { durationType: 'WORKTIME', durationUnit: 'hours', scheduleDuration: duration,
      durationMinutes: duration * 480, scheduleStart: start, scheduleFinish: finish,
      earlyStart: start, earlyFinish: finish, lateStart: start, lateFinish: finish,
      freeFloat: 0, totalFloat: 0, isCritical: false, completion: 0, ...extra.time },
  };
}
function assignment(taskId: string): ResourceAssignment {
  return { id: `a-${taskId}`, taskId, resourceId: 'r', unitsPerDay: 1 };
}
function reportLoad(tasks: Task[], assignments: ResourceAssignment[], cal: WorkCalendar, resources: Resource[] = [resource],
  window: { from?: string; to?: string } = {}, schedulingOptions: EffectiveSchedulingOptions = OPS): DailyLoad {
  const report = computeHistogramReport({ tasks, assignments, resources, calendar: cal, calendars: [],
    sequences: [], cpmResult: null, bucket: 'dag', schedulingOptions, ...window });
  return Object.fromEntries(report.resources.flatMap(r => r.buckets.filter(b => b.load > 0).map(b => [b.start, b.load])));
}
function levelFixture(label: string, source: Task[], cal: WorkCalendar, expected: {
  delays: Record<string, number>; delayMinutes: Record<string, number>; load: DailyLoad; final: [string, string, string][];
}, options: Partial<LevelingOptions> = {}, profile: EffectiveSchedulingOptions = OPS, sequences: Sequence[] = []): void {
  const tasks = structuredClone(source);
  const assignments = tasks.map(t => assignment(t.id));
  const input = { tasks, sequences, calendar: cal, calendars: [], schedulingOptions: profile };
  const baseline = solveProject(input);
  eq(`${label}: oorspronkelijke doorrekening`, baseline.error, undefined);
  const booked: DailyLoad = {};
  const leveled = levelResources(tasks, sequences, [resource], assignments, cal, [], baseline, {
    constrainToFloat: false, ...options, poolLedger: {
      horizonIso: null, poolItemOf: () => 'r', residualOn: () => 100,
      book: (_id, iso, units) => { booked[iso] = (booked[iso] ?? 0) + units; },
    },
  }, { schedulingOptions: profile });
  const working = structuredClone(tasks);
  writeLevelingResult(working, leveled, options.scopeTaskIds);
  const applied = solveProject({ ...input, tasks: working });
  eq(`${label}: doorrekening na toepassen`, applied.error, undefined);
  eq(`${label}: vertragingen`, leveled.delays, expected.delays);
  eq(`${label}: vertraging in werkminuten`, leveled.delayMinutes, expected.delayMinutes);
  eq(`${label}: geschreven minuten`, Object.fromEntries(working.filter(t => t.levelingDelayMinutes !== undefined)
    .map(t => [t.id, t.levelingDelayMinutes])), expected.delayMinutes);
  eq(`${label}: onopgelost`, leveled.unresolved, {});
  eq(`${label}: geen nieuwe splits`, leveled.gaps, {});
  eq(`${label}: boeking`, booked, expected.load);
  eq(`${label}: belasting na solvertoepassing`,
    computeResourceLoad([resource], assignments, working, cal, [], profile).load.r, expected.load);
  eq(`${label}: histogramrapport`, reportLoad(working, assignments, cal, [resource], {}, profile), expected.load);
  eq(`${label}: toegepaste momenten`, working.map(t => [t.id, t.time.earlyStart, t.time.earlyFinish]), expected.final);
}

levelFixture('korte vrijdag: kandidaat en solvertoepassing', [
  task('fixed', '2026-06-03T14:00', '2026-06-04T15:00', 1.125, { priority: 1000 }),
  task('t', '2026-06-03T14:00', '2026-06-04T14:00', 1, { priority: 600 }),
  task('later', '2026-06-09T07:00', '2026-06-09T15:00'),
], shortFriday, {
  delays: { t: 2, later: 1 }, delayMinutes: { t: 960, later: 480 },
  load: { '2026-06-03': 0.125, '2026-06-04': 1, '2026-06-08': 0.875, '2026-06-09': 0.125, '2026-06-10': 1 },
  final: [['fixed', '2026-06-03T14:00', '2026-06-04T15:00'],
    ['t', '2026-06-08T08:00', '2026-06-09T08:00'], ['later', '2026-06-10T07:00', '2026-06-10T15:00']],
});
levelFixture('korte vrijdag: opvolger leest de vertraging in minuten', [
  task('fixed', '2026-06-03T14:00', '2026-06-04T15:00', 1.125, { priority: 1000 }),
  task('t', '2026-06-03T14:00', '2026-06-04T14:00', 1, { priority: 600 }),
  task('s', '2026-06-04T14:00', '2026-06-08T08:00'),
], shortFriday, {
  delays: { t: 2 }, delayMinutes: { t: 960 },
  load: { '2026-06-03': 0.125, '2026-06-04': 1, '2026-06-08': 0.875, '2026-06-09': 1, '2026-06-10': 0.125 },
  final: [['fixed', '2026-06-03T14:00', '2026-06-04T15:00'],
    ['t', '2026-06-08T08:00', '2026-06-09T08:00'], ['s', '2026-06-09T08:00', '2026-06-10T08:00']],
}, {}, OPS, [{ id: 'ts', predecessorId: 't', successorId: 's', type: 'FINISH_START', lagDays: 0 }]);
levelFixture('dagtaak met tijdstippen', [
  task('fixed', '2026-06-01T07:00', '2026-06-04T15:00', 4, { priority: 1000 }),
  task('t', '2026-06-01T07:00', '2026-06-01T15:00', 1, { time: { durationUnit: 'days', durationMinutes: undefined } }),
], shortFriday, {
  delays: { t: 4 }, delayMinutes: { t: 1920 },
  load: { '2026-06-01': 1, '2026-06-02': 1, '2026-06-03': 1, '2026-06-04': 1, '2026-06-05': 1 },
  final: [['fixed', '2026-06-01T07:00', '2026-06-04T15:00'], ['t', '2026-06-05T07:00', '2026-06-05T13:00']],
});
levelFixture('dagtaak onder de urenmaat (P6)', [
  task('fixed', '2026-06-01T07:00', '2026-06-04T15:00', 4, { priority: 1000 }),
  task('t', '2026-06-01T07:00', '2026-06-01T15:00', 1, { time: { durationUnit: 'days', durationMinutes: undefined } }),
], shortFriday, {
  delays: { t: 4 }, delayMinutes: { t: 1920 },
  load: { '2026-06-01': 1, '2026-06-02': 1, '2026-06-03': 1, '2026-06-04': 1, '2026-06-05': 0.75, '2026-06-08': 0.25 },
  final: [['fixed', '2026-06-01T07:00', '2026-06-04T15:00'], ['t', '2026-06-05T07:00', '2026-06-08T09:00']],
}, {}, P6);
levelFixture('blokgrens zonder capaciteitsdruk', [task('t', '2026-06-01T16:00', '2026-06-02T16:00')], calendar, {
  delays: {}, delayMinutes: {}, load: { '2026-06-02': 1 }, final: [['t', '2026-06-01T16:00', '2026-06-01T16:00']],
});
levelFixture('voltooide actualspanne met bewaarde split', [
  task('t', '2026-06-01T08:00', '2026-06-02T16:00', 2, { splitGaps: [{ afterMinutes: 480, gapMinutes: 480 }],
    time: { actualStart: '2026-06-01T08:00', actualFinish: '2026-06-02T16:00', completion: 1 } }),
], calendar, { delays: {}, delayMinutes: {}, load: { '2026-06-01': 1, '2026-06-02': 1 },
  final: [['t', '2026-06-01T08:00', '2026-06-02T16:00']] });
levelFixture('lopende taak met berekende spanne', [
  task('fixed', '2026-06-01T08:00', '2026-06-01T16:00', 2, {
    time: { actualStart: '2026-06-01T08:00', completion: 0.5, remainingMinutes: 480 } }),
  task('t', '2026-06-02T08:00', '2026-06-02T16:00'),
], calendar, { delays: {}, delayMinutes: {}, load: { '2026-06-01': 1, '2026-06-02': 1 },
  final: [['fixed', '2026-06-01T08:00', '2026-06-01T16:00'], ['t', '2026-06-02T08:00', '2026-06-02T16:00']] },
{ scopeTaskIds: ['t'] });

levelFixture('vraag per kandidaat: ma 07:00 geweigerd', [
  task('blok', '2026-06-05T07:00', '2026-06-05T13:00', 0.75, { priority: 1000 }),
  task('last', '2026-06-08T07:00', '2026-06-08T09:00', 0.25, { priority: 1000 }),
  task('t', '2026-06-05T07:00', '2026-06-08T09:00', 1, { priority: 500 }),
], shortFriday, {
  delays: { t: 2 }, delayMinutes: { t: 840 },
  load: { '2026-06-05': 0.75, '2026-06-08': 0.25, '2026-06-09': 1 },
  final: [['blok', '2026-06-05T07:00', '2026-06-05T13:00'], ['last', '2026-06-08T07:00', '2026-06-08T09:00'],
    ['t', '2026-06-09T07:00', '2026-06-09T15:00']],
});

{
  const r1 = { ...resource, id: 'r1', name: 'r1' };
  const r2 = { ...resource, id: 'r2', name: 'r2' };
  const tasks = [task('k', '2026-06-01T08:00', '2026-06-01T16:00', 1, { resourceIds: ['r1', 'r2'],
    timephasedContours: [{ resourceUid: null, periods: [{ afterMinutes: 0, minutes: 480, workMinutes: 960, kind: 'remaining' }] }] })];
  const assignments: ResourceAssignment[] = [
    { id: 'a-k1', taskId: 'k', resourceId: 'r1', unitsPerDay: 1 },
    { id: 'a-k2', taskId: 'k', resourceId: 'r2', unitsPerDay: 1 },
  ];
  const input = { tasks, sequences: [], calendar, calendars: [], schedulingOptions: OPS };
  const baseline = solveProject(input);
  const booked: Record<string, DailyLoad> = {};
  const leveled = levelResources(tasks, [], [r1, r2], assignments, calendar, [], baseline, {
    constrainToFloat: false, resourceIds: ['r1'], poolLedger: {
      horizonIso: null, poolItemOf: id => id, residualOn: () => 100,
      book: (id, iso, units) => { (booked[id] ??= {})[iso] = ((booked[id] ??= {})[iso] ?? 0) + units; },
    },
  }, { schedulingOptions: OPS });
  eq('resourcefilter + oude contour: geen vertraging', leveled.delays, {});
  eq('resourcefilter + oude contour: geen conflict', leveled.unresolved, {});
  eq('resourcefilter + oude contour: boeking r1 zonder contour', booked, { r1: { '2026-06-01': 1 } });
  eq('resourcefilter + oude contour: histogram gelijk aan de boeking',
    computeResourceLoad([r1, r2], assignments, tasks, calendar, [], OPS).load, { r1: { '2026-06-01': 1 }, r2: { '2026-06-01': 1 } });
}

{
  const lunch: WorkCalendar = { ...calendar, workStartHour: 7, workEndHour: 16,
    workTime: makeBands([1, 2, 3, 4, 5], [{ start: 420, end: 720 }, { start: 780, end: 960 }]) };
  const t = task('t', '2026-06-03T11:00', '2026-06-08T11:00', 3);
  const want = { '2026-06-03': 0.5, '2026-06-04': 1, '2026-06-05': 1, '2026-06-08': 0.5 };
  eq('knownbugs 143: belasting', computeResourceLoad([resource], [assignment('t')], [t], lunch, [], OPS).load.r, want);
  eq('knownbugs 143: histogramrapport', reportLoad([t], [assignment('t')], lunch), want);
}

const context = createAppStoreContext();
const store = context.store;
store.getState().newProject();
store.setState(s => { s.calendar = calendar; s.project.startDate = '2026-06-01'; });
const resourceId = store.getState().addResource({ name: 'r', type: 'LABOR', description: '', maxUnits: 1 });
const taskId = store.getState().addTask(task('t', '2026-06-01T08:00', '2026-06-01T16:00'));
store.getState().assignResource(taskId, resourceId, 1);
store.getState().runCPM();
eq('duurwijziging: vooraf berekend', store.getState().cpmResult?.error, undefined);
eq('duurwijziging: vooraf één dag belasting', store.getState().resourceLoadResult?.load[resourceId], { '2026-06-01': 1 });
const time = store.getState().tasks.find(t => t.id === taskId)!.time;
store.getState().updateTask(taskId, { time: { ...time, durationMinutes: 960, scheduleDuration: 2 } });
const storedAssignment = store.getState().assignments.find(a => a.taskId === taskId)!;
store.getState().updateAssignment(storedAssignment.id, { unitsPerDay: 0.5 });
const state = store.getState();
const changed = state.tasks.find(t => t.id === taskId)!;
eq('duurwijziging: planning verouderd', state.scheduleStale, true);
eq('duurwijziging: berekend einde nog maandag', changed.time.earlyFinish, '2026-06-01T16:00');
eq('duurwijziging: actuele duur 16 uur', changed.time.durationMinutes, 960);
eq('duurwijziging: belasting volgt actuele duur', state.resourceLoadResult?.load[resourceId], { '2026-06-01': 0.5, '2026-06-02': 0.5 });
eq('duurwijziging: standaard rapportvenster toont ook dinsdag', reportLoad(state.tasks, state.assignments, state.calendar, state.resources),
  { '2026-06-01': 0.5, '2026-06-02': 0.5 });
eq('duurwijziging: histogram volgt actuele duur binnen volledig venster',
  reportLoad(state.tasks, state.assignments, state.calendar, state.resources, { from: '2026-06-01', to: '2026-06-02' }),
  { '2026-06-01': 0.5, '2026-06-02': 0.5 });
const staleBooked: DailyLoad = {};
const staleLevel = levelResources(structuredClone(state.tasks), [], state.resources, state.assignments,
  state.calendar, [], state.cpmResult!, { constrainToFloat: false, poolLedger: {
    horizonIso: null, poolItemOf: () => 'r', residualOn: () => 100,
    book: (_id, iso, units) => { staleBooked[iso] = (staleBooked[iso] ?? 0) + units; },
  } }, legacyCpmOptions());
eq('duurwijziging: boeking volgt actuele duur', staleBooked, { '2026-06-01': 0.5, '2026-06-02': 0.5 });
eq('duurwijziging: geen vertraging', staleLevel.delays, {});
eq('duurwijziging: geen onopgelost conflict', staleLevel.unresolved, {});

levelFixture('kalendertijd met bewaarde split', [task('t', '2026-06-01T08:00', '2026-06-02T08:00', 3, {
  time: { durationType: 'ELAPSEDTIME', durationMinutes: 1440 }, splitGaps: [{ afterMinutes: 120, gapMinutes: 240 }],
})], calendar, { delays: {}, delayMinutes: {}, load: { '2026-06-01': 1 },
  final: [['t', '2026-06-01T08:00', '2026-06-02T08:00']] });

levelFixture('handmatig gepland volgt de eigen spanne', [task('t', '2026-06-01T08:00', '2026-06-03T16:00', 1, {
  manuallyScheduled: true,
})], calendar, { delays: {}, delayMinutes: {}, load: { '2026-06-01': 1, '2026-06-02': 1, '2026-06-03': 1 },
  final: [['t', '2026-06-01T08:00', '2026-06-03T16:00']] });

for (const failure of failures) console.error(`XX ${failure}`);
console.log(`F3c productieroute belasting: ${checks} controles, ${failures.length} afwijkingen`);
checkVoltooid();
process.exit(failures.length ? 1 : 0);
