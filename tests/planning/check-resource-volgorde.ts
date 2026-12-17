import { createAppStoreContext, type AppState } from '@/state/appStoreFactory';
import type { ResourceAssignment } from '@/types/resource';
import { opnRoundTrip } from './opnRoundTrip';
import { createCheckKit } from './checkKit';

const { eq, finish } = createCheckKit();

type View = Pick<AppState, 'tasks' | 'resources' | 'assignments'>;

function shown(v: View): string[] {
  const name = (id: string) => v.resources.find(r => r.id === id)?.name ?? `?${id}`;
  const byTask = new Map<string, ResourceAssignment[]>();
  for (const a of v.assignments) byTask.set(a.taskId, [...(byTask.get(a.taskId) ?? []), a]);
  return v.tasks
    .filter(t => t.resourceIds.length > 0 || byTask.has(t.id))
    .map(t => `${t.name}: resourceIds=${t.resourceIds.map(name).join(',')} paneel=${(byTask.get(t.id) ?? []).map(a => name(a.resourceId)).join(',')}`)
    .sort();
}

function consistent(label: string, v: View): void {
  const name = (id: string) => v.resources.find(r => r.id === id)?.name ?? `?${id}`;
  const drift = v.tasks.flatMap((t) => {
    const fromAssignments = [...new Set(v.assignments.filter(a => a.taskId === t.id).map(a => a.resourceId))];
    return fromAssignments.join() === t.resourceIds.join() ? []
      : [`${t.name}: resourceIds=${t.resourceIds.map(name).join(',')} toewijzingen=${fromAssignments.map(name).join(',')}`];
  });
  eq(`${label}: in de sessie volgt resourceIds de toewijzingen`, drift, []);
}

async function opened(state: AppState) {
  const { store } = createAppStoreContext();
  store.getState().applyOpenedImport(await opnRoundTrip(state), { filePath: null, recompute: false });
  return store;
}

async function reopenedOrdinary(state: AppState): Promise<View> {
  return (await opened(state)).getState();
}

async function ordinaryRoundTrip(label: string, state: AppState, want?: string[]): Promise<void> {
  consistent(label, state);
  const before = shown(state);
  if (want) eq(`${label}: wat de planner ziet`, before, want);
  eq(`${label}: na gewoon opslaan en heropenen dezelfde volgorde`, shown(await reopenedOrdinary(state)), before);
}

async function freshStore() {
  return createAppStoreContext();
}

const LABOR = { description: '', type: 'LABOR' as const, maxUnits: 1 };

async function twoTasks() {
  const context = await freshStore();
  const s = () => context.store.getState();
  const t1 = s().addTask({ name: 'T1' });
  const t2 = s().addTask({ name: 'T2' });
  const r = s().addResource({ name: 'R', ...LABOR });
  const q = s().addResource({ name: 'Q', ...LABOR });
  s().assignResource(t1, r, 1);
  s().assignResource(t2, q, 1);
  const x = s().assignments.find(a => a.taskId === t1)!.id;
  return { context, s, t1, t2, r, q, x };
}

{
  const { s, t2, x } = await twoTasks();
  eq('paneel: verplaatsen lukt', s().moveAssignment(x, t2), true);
  await ordinaryRoundTrip('paneel: R van T1 naar T2, waar Q al stond', s(), ['T2: resourceIds=Q,R paneel=Q,R']);
}

{
  const { context, s, t2, x } = await twoTasks();
  const { createMcpTransactions } = await import('@/state/runtime/createMcpTransactions');
  const tx = createMcpTransactions(context);
  eq('MCP: verplaatsen lukt', tx.run(() => { tx.draft.moveAssignment(x, t2); }).ok, true);
  await ordinaryRoundTrip('MCP: R van T1 naar T2, waar Q al stond', s(), ['T2: resourceIds=Q,R paneel=Q,R']);
}

{
  const context = await freshStore();
  const s = () => context.store.getState();
  const p = s().addTask({ name: 'P' });
  const c = s().addTask({ name: 'C' });
  const r = s().addResource({ name: 'R', ...LABOR });
  const q = s().addResource({ name: 'Q', ...LABOR });
  const w = s().addResource({ name: 'W', ...LABOR });
  s().assignResource(p, r, 1);
  s().assignResource(p, w, 1);
  s().assignResource(c, q, 1);
  s().moveTaskTo(c, { parentId: p, childIndex: 0 }, { phaseAssignments: 'move' });
  eq('slepen: C staat onder P', s().tasks.find(t => t.id === c)?.parentId, p);
  await ordinaryRoundTrip('slepen: C onder P, de toewijzingen van P gaan mee naar C', s(), ['C: resourceIds=Q,R,W paneel=Q,R,W']);
}

{
  const context = await freshStore();
  const s = () => context.store.getState();
  const t = s().addTask({ name: 'T' });
  const r = s().addResource({ name: 'R', ...LABOR });
  const q = s().addResource({ name: 'Q', ...LABOR });
  s().assignResource(t, r, 1);
  s().assignResource(t, q, 1);
  context.store.setState((st) => { st.assignments.push({ id: 'asgn-dubbel', taskId: t, resourceId: r, unitsPerDay: 0.5 }); });
  const reopened = await opened(s());
  const o = () => reopened.getState();
  eq('dubbele resource: na openen twee toewijzingen van R op T', o().assignments.filter(a => o().resources.find(x => x.id === a.resourceId)?.name === 'R').length, 2);
  const first = o().assignments.find(a => o().resources.find(x => x.id === a.resourceId)?.name === 'R')!;
  o().unassignResource(first.id);
  await ordinaryRoundTrip('dubbele resource: de eerste R gewist, de tweede staat na Q', o(), ['T: resourceIds=Q,R paneel=Q,R']);
}

{
  const { s, t1, t2, r, q, x } = await twoTasks();
  s().moveAssignment(x, t2);
  const originals = s().assignments.map(a => a.id);
  s().copyTasks([t2]);
  s().selectTask(t1);
  const pasted = s().pasteTasks();
  const label = 'plakken: een kopie van T2 na het verplaatsen';
  eq(`${label}: één nieuwe taak`, pasted.length === 1 && ![t1, t2].includes(pasted[0]) ? s().tasks.length : -1, 3);
  const copy = s().tasks.find(t => t.id === pasted[0]);
  const own = s().assignments.filter(a => a.taskId === pasted[0]);
  eq(`${label}: de kopie heeft eigen toewijzingen van Q en R, in die volgorde`,
    { name: copy?.name, resourceIds: copy?.resourceIds, assignments: own.map(a => a.resourceId), fresh: own.every(a => !originals.includes(a.id)) },
    { name: 'T2', resourceIds: [q, r], assignments: [q, r], fresh: true });
  eq(`${label}: T2 zelf houdt Q en R`, s().tasks.find(t => t.id === t2)?.resourceIds, [q, r]);
  await ordinaryRoundTrip(label, s(), ['T2: resourceIds=Q,R paneel=Q,R', 'T2: resourceIds=Q,R paneel=Q,R']);
}

{
  const { s } = await twoTasks();
  const { loadExtensionProject } = await import('@/extensions/retainActiveDocument');
  const { toExtProject, toExtCalendar, toExtTask, toExtSequence, toExtResource, toExtAssignment } = await import('@/extensions/extMappers');
  const context = await freshStore();
  const st = s();
  const t = st.tasks.find(x => x.name === 'T2')!;
  const extra = { id: 'asgn-ext', taskId: t.id, resourceId: st.resources.find(r => r.name === 'R')!.id, unitsPerDay: 1 };
  loadExtensionProject(context.store, {
    project: toExtProject(st.project),
    calendar: toExtCalendar(st.calendar),
    tasks: st.tasks.map(task => ({ ...toExtTask(task), resourceIds: task.id === t.id ? [extra.resourceId, ...task.resourceIds] : [...task.resourceIds] })),
    sequences: st.sequences.map(toExtSequence),
    resources: st.resources.map(toExtResource),
    assignments: [...st.assignments, extra].map(toExtAssignment),
  });
  await ordinaryRoundTrip('extensie: loadProject met resourceIds in een andere volgorde dan de toewijzingen',
    context.store.getState(), ['T1: resourceIds=R paneel=R', 'T2: resourceIds=Q,R paneel=Q,R']);
}

{
  const { s, t1, t2, r, q } = await twoTasks();
  const { loadExtensionProject } = await import('@/extensions/retainActiveDocument');
  const { toExtProject, toExtCalendar, toExtTask, toExtSequence, toExtResource, toExtAssignment } = await import('@/extensions/extMappers');
  const context = await freshStore();
  const st = s();
  const ghost = { id: 'asgn-zonder-taak', taskId: 'taak-bestaat-niet', resourceId: r, unitsPerDay: 1 };
  loadExtensionProject(context.store, {
    project: toExtProject(st.project),
    calendar: toExtCalendar(st.calendar),
    tasks: st.tasks.map(task => ({ ...toExtTask(task), resourceIds: task.id === t2 ? [] : [...task.resourceIds] })),
    sequences: st.sequences.map(toExtSequence),
    resources: st.resources.filter(x => x.id !== q).map(toExtResource),
    assignments: [...st.assignments, ghost].map(toExtAssignment),
  });
  const label = 'extensie: loadProject met een toewijzing aan een verwijderde resource en een aan een onbekende taak';
  const loaded = context.store.getState();
  eq(`${label}: alleen de toewijzing met een bestaande taak en resource blijft`,
    loaded.assignments.map(a => [a.taskId, a.resourceId]), [[t1, r]]);
  eq(`${label}: T2 heeft geen resources`, loaded.tasks.find(t => t.id === t2)?.resourceIds, []);
  await ordinaryRoundTrip(label, loaded, ['T1: resourceIds=R paneel=R']);
}

finish('resource-volgorde');
