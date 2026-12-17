import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { openOpn, PlannerCoreError, type ScheduleSummary } from '@/core';
import { provideSqliteWasm, readOpn, writeOpn } from '@/services/opn';
import { opnDocumentOf } from '@/state/opnDocumentOf';
import { createAppStoreContext, type AppState } from '@/state/appStoreFactory';
import { createDefaultTaskTime } from '@/utils/taskDefaults';
import { taskDepths } from '@/utils/wbs';
import type { Task } from '@/types/task';
import { checkVoltooid } from './checkKit';

type Store = ReturnType<typeof createAppStoreContext>['store'];

async function openedInApp(bytes: Uint8Array, name: string): Promise<Store> {
  const { store } = createAppStoreContext({ emitHostEvents: false });
  store.setState(s => { s.ui.featureFlags = { opn: true }; });
  let failure: unknown;
  const realError = console.error;
  console.error = (...args: unknown[]) => { if (args[0] === 'Failed to open file:') failure = args[1]; else realError(...args); };
  try {
    await store.getState().openOpenedFile({ name, content: '', bytes, ref: null });
  } finally {
    console.error = realError;
  }
  if (failure !== undefined) throw failure;
  return store;
}

const opnOf = (s: AppState): Promise<Uint8Array> => writeOpn(opnDocumentOf(s), { appVersion: 'test' });

async function main(): Promise<void> {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const diffs: string[] = [];
  let checks = 0;
  function ok(label: string, condition: boolean, detail = ''): void {
    checks++;
    if (!condition) diffs.push(`${label}${detail ? `: ${detail}` : ''}`);
  }

  const dir = join(root, 'tests/fixtures/planningen');
  const files = readdirSync(dir).filter(f => f.endsWith('.opn')).sort().map(f => join(dir, f));
  ok('0 er zijn .opn-voorbeeldbestanden', files.length >= 20, `${files.length}`);
  const bytesOf = (file: string) => new Uint8Array(readFileSync(file));

  async function codeOf(fn: () => Promise<unknown> | unknown): Promise<string> {
    try {
      await fn();
      return 'geen fout';
    } catch (err) {
      return err instanceof PlannerCoreError ? err.code : `ander fouttype: ${String(err)}`;
    }
  }

  {
    let err: unknown;
    try { await openOpn(bytesOf(files[0])); } catch (e) { err = e; }
    ok('1 zonder SQLite ⇒ OPN_READ_FAILED met reden sqlite-unavailable',
      err instanceof PlannerCoreError && err.code === 'OPN_READ_FAILED' && err.details.reason === 'sqlite-unavailable', String(err));
    const wasm = readFileSync(createRequire(import.meta.url).resolve('sql.js/dist/sql-wasm-browser.wasm'));
    provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });
  }

  type Dates = Record<string, string>;
  function datesOf(s: ScheduleSummary): Dates {
    return Object.fromEntries(s.tasks.map(t => [t.id,
      `${t.start}|${t.finish}|${t.lateStart}|${t.lateFinish}|${t.totalFloat}|${t.critical}`]));
  }
  function appDatesOf(s: AppState): Dates {
    return Object.fromEntries(s.tasks.map(t => [t.id,
      `${t.time.earlyStart}|${t.time.earlyFinish}|${t.time.lateStart}|${t.time.lateFinish}|${t.time.totalFloat}|${t.time.isCritical}`]));
  }
  function firstDiff(a: Dates, b: Dates): string {
    for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (a[id] !== b[id]) return `${id}: ${a[id] ?? '—'} ≠ ${b[id] ?? '—'}`;
    }
    return '';
  }

  for (const file of files) {
    const name = file.slice(root.length + 1);
    const bytes = bytesOf(file);

    const app = await openedInApp(bytes, name.split('/').pop()!);
    app.getState().runCPM();
    const appState = app.getState();
    const appDates = appDatesOf(appState);

    const doc = await openOpn(bytes);
    const summary = doc.schedule();
    const coreDates = datesOf(summary);
    const diff = firstDiff(coreDates, appDates);
    ok(`2 ${name}: kern = app (Bestand → Openen, F5) voor elke taak`, diff === '' && Object.keys(coreDates).length > 0, diff);
    ok(`2a ${name}: projecteinde gelijk`, summary.project.finish === appState.cpmResult?.projectEnd,
      `${summary.project.finish} ≠ ${appState.cpmResult?.projectEnd}`);
    ok(`2b ${name}: projectduur gelijk`, summary.project.durationWorkdays === appState.cpmResult?.projectDuration);
    ok(`2c ${name}: tellingen kloppen`,
      summary.counts.tasks === appState.tasks.length && summary.counts.relations === appState.sequences.length
        && summary.counts.resources === appState.resources.length && summary.counts.assignments === appState.assignments.length);
    ok(`2d ${name}: kritiek pad gelijk`,
      JSON.stringify(summary.criticalPath) === JSON.stringify(appState.cpmResult?.criticalPath));
    ok(`2e ${name}: samenvatting is gewone JSON zonder IFC-velden`,
      JSON.stringify(JSON.parse(JSON.stringify(summary))) === JSON.stringify(summary) && !('foreignContent' in summary));
    ok(`2f ${name}: projectnaam en rekenprofiel = app`,
      summary.project.name === appState.project.name
        && summary.project.schedulingProfile === (appState.project.schedulingProfile?.id ?? 'ops'));

    const written = await doc.toOpn();
    const again = await openOpn(written);
    const againSummary = again.schedule();
    const roundDiff = firstDiff(datesOf(againSummary), coreDates);
    ok(`3 ${name}: toOpn → openOpn → schedule geeft dezelfde datums`, roundDiff === '', roundDiff);
    ok(`3a ${name}: de ronde houdt project, tellingen en kritiek pad`,
      JSON.stringify([againSummary.project, againSummary.counts, againSummary.criticalPath])
        === JSON.stringify([summary.project, summary.counts, summary.criticalPath]));
    ok(`3b ${name}: elke toOpn() geeft een eigen buffer`, (await doc.toOpn()).buffer !== written.buffer);
  }

  {
    const a = await openOpn(bytesOf(files[0]));
    const b = await openOpn(bytesOf(files[1]));
    const first = JSON.stringify(a.schedule());
    b.schedule();
    ok('4 een tweede document verandert het eerste niet', JSON.stringify(a.schedule()) === first);
    const input = bytesOf(files[0]);
    const fromInput = await openOpn(input);
    input.fill(0);
    ok('4a de kern leest een eigen kopie: de buffer van de aanroeper wissen verandert niets',
      JSON.stringify(fromInput.schedule()) === first);
  }

  {
    const plan = bytesOf(files[0]);
    ok('5a geen Uint8Array ⇒ INVALID_INPUT', await codeOf(() => openOpn('x' as unknown as Uint8Array)) === 'INVALID_INPUT');
    ok('5b lege bytes ⇒ INVALID_INPUT', await codeOf(() => openOpn(new Uint8Array())) === 'INVALID_INPUT');
    ok('5c tekst in plaats van een .opn ⇒ INVALID_INPUT',
      await codeOf(() => openOpn(new TextEncoder().encode('ISO-10303-21;\nHEADER;\nENDSEC;\n'))) === 'INVALID_INPUT');
    const ifcFixture = join(dir, 'plan-01.ifc');
    try {
      const ifc = new Uint8Array(readFileSync(ifcFixture));
      ok('5d een IFC-bestand opent niet meer ⇒ INVALID_INPUT', await codeOf(() => openOpn(ifc)) === 'INVALID_INPUT');
    } catch {
      ok('5d de IFC-fixture is weg', true);
    }
    ok('5e afgekapte .opn ⇒ OPN_READ_FAILED', await codeOf(() => openOpn(plan.slice(0, 4096))) === 'OPN_READ_FAILED');
    const empty = createAppStoreContext({ emitHostEvents: false }).store.getState();
    ok('5f .opn zonder taken ⇒ NO_TASKS', await codeOf(async () => openOpn(await opnOf(empty))) === 'NO_TASKS');
  }

  {
    const app = await openedInApp(bytesOf(files[0]), 'kring.opn');
    const leaves = app.getState().tasks.filter(t => !t.isSummary && t.childIds.length === 0);
    const [x, y] = [leaves[0].id, leaves[1].id];
    const doc = opnDocumentOf(app.getState());
    const base = { type: 'FINISH_START' as const, lagDays: 0 };
    const cyclicBytes = await writeOpn({
      ...doc,
      sequences: [
        ...doc.sequences,
        { ...base, id: 'seq-kring-1', predecessorId: x, successorId: y },
        { ...base, id: 'seq-kring-2', predecessorId: y, successorId: x },
      ],
    }, { appVersion: 'test' });
    const cyclic = await openOpn(cyclicBytes);
    let err: unknown;
    try { cyclic.schedule(); } catch (e) { err = e; }
    ok('6 kring ⇒ SCHEDULE_FAILED', err instanceof PlannerCoreError && err.code === 'SCHEDULE_FAILED', String(err));
    const ids = err instanceof PlannerCoreError ? (err.details.taskIds as string[] | undefined) : undefined;
    ok('6a de fout noemt de taken van de kring', !!ids && ids.includes(x) && ids.includes(y), JSON.stringify(ids));
  }

  {
    const st = createAppStoreContext({ emitHostEvents: false }).store.getState();
    const N = 6000;
    const tasks: Task[] = Array.from({ length: N }, (_, i) => ({
      id: `nest-${i}`, name: `Nest ${i}`, description: '', wbsCode: `vrij-${i}`,
      taskType: 'CONSTRUCTION', status: 'NOT_STARTED', priority: 500, isMilestone: false,
      parentId: i ? `nest-${i - 1}` : null,
      childIds: i < N - 1 ? [`nest-${i + 1}`] : [],
      isSummary: i < N - 1 ? true : undefined,
      time: i === N - 1 ? createDefaultTaskTime('2026-03-18', 4) : createDefaultTaskTime('2026-03-02', 5), resourceIds: [],
    }));
    const deep = await writeOpn(opnDocumentOf({
      ...st,
      project: { ...st.project, id: 'diepe-wbs', startDate: '2026-03-02', wbsAutoNumber: undefined },
      calendar: { ...st.calendar, workDays: [1, 2, 3, 4, 5], holidays: [], generation: undefined },
      tasks, sequences: [], resources: [], assignments: [],
    }), { appVersion: 'test' });
    const shape = (ts: readonly Task[]) => JSON.stringify(ts.map(t =>
      [t.id, t.name, t.parentId, t.childIds, t.wbsCode, t.isSummary === true, t.isMilestone]));
    const expectedShape = shape(tasks);
    const expectedStart = '2026-03-18T07:00';
    const expectedFinish = '2026-03-23T16:00';
    const hasExpectedSpan = (ts: readonly Task[]) => ts.length === N && ts.every(t =>
      t.time.earlyStart === expectedStart && t.time.earlyFinish === expectedFinish
        && t.time.lateStart === expectedStart && t.time.lateFinish === expectedFinish
        && t.time.scheduleDuration === 4 && t.time.totalFloat === 0 && t.time.freeFloat === 0);
    const doc = await openOpn(deep);
    const opened = await readOpn(await doc.toOpn());
    ok('7 openen + opslaan vóór schedule bewaart de volledige WBS van 6.000 niveaus', shape(opened.tasks) === expectedShape);
    ok('7a openen rolt de bladspan van vier werkdagen op naar alle fasen', hasExpectedSpan(opened.tasks));
    ok('7b vrije codes activeren geen automatische hernummering', opened.project.wbsAutoNumber === undefined);
    ok('7c de diepste taak heeft werkelijk niveau 6.000', taskDepths(opened.tasks).get(`nest-${N - 1}`) === N);
    const summary = doc.schedule();
    ok('7d alle 6.000 taken staan met de juiste fase-identiteit in de samenvatting',
      summary.counts.tasks === N && summary.tasks.length === N
        && summary.tasks.every((t, i) => t.id === tasks[i].id && t.parentId === tasks[i].parentId
          && t.wbs === tasks[i].wbsCode && t.summary === (i < N - 1)));
    ok('7e de berekening geeft elke fase en het blad wo 18 t/m ma 23 maart',
      summary.tasks.every(t => t.start === expectedStart && t.finish === expectedFinish
        && t.lateStart === expectedStart && t.lateFinish === expectedFinish && t.totalFloat === 0));
    const saved = await doc.toOpn();
    const reread = await readOpn(saved);
    ok('7f opslaan na schedule bewaart structuur, span en duur', shape(reread.tasks) === expectedShape && hasExpectedSpan(reread.tasks));
    const app = await openedInApp(saved, 'diep.opn');
    ok('7g de app opent het opgeslagen bestand met dezelfde datums als de kern',
      JSON.stringify(app.getState().tasks.map(t => [t.id, t.time.earlyStart, t.time.earlyFinish]))
        === JSON.stringify(summary.tasks.map(t => [t.id, t.start, t.finish])));
  }

  {
    const app = await openedInApp(bytesOf(files[0]), 'plan.opn');
    app.getState().runCPM();
    const target = app.getState().tasks.find(t => t.childIds.length === 0 && !t.isSummary && !t.isMilestone)!;
    const calculatedStart = target.time.earlyStart;
    app.setState(d => {
      const t = d.tasks.find(x => x.id === target.id)!;
      t.time.earlyStart = '2030-01-07T07:00';
      t.time.earlyFinish = '2030-01-11T16:00';
    });
    const stale = await opnOf(app.getState());
    const datesIn = (ts: readonly Task[]) => JSON.stringify(ts.map(t => [t.id, t.time.earlyStart, t.time.earlyFinish]));
    const appAfterOpen = datesIn((await openedInApp(stale, 'oud.opn')).getState().tasks);
    const doc = await openOpn(stale);
    ok('8 toOpn() vóór schedule() = de app na Bestand → Openen', datesIn((await readOpn(await doc.toOpn())).tasks) === appAfterOpen);
    const fresh = doc.schedule().tasks.find(t => t.id === target.id);
    ok('8a schedule() rekent de afwijkende datum terug', fresh?.start === calculatedStart, `${fresh?.start} ≠ ${calculatedStart}`);
    ok('8b toOpn() na schedule() bevat de berekende datum',
      (await readOpn(await doc.toOpn())).tasks.find(t => t.id === target.id)?.time.earlyStart === calculatedStart);
  }

  {
    const old = bytesOf(join(root, 'tests/planning/fixtures/b5-lopend-oude-writer.opn'));
    const source = await readOpn(old);
    ok('9 de fixture is een oud bestand (nog niet in minuten omgezet)', source.timeModel === undefined && source.tasks.length === 1);
    const taskId = source.tasks[0].id;
    const doc = await openOpn(old);
    const opened = doc.openWarnings;
    ok('9a openWarnings meldt de omzetting met taak en grootste verschuiving, vóór toOpn()',
      JSON.stringify(opened) === JSON.stringify([{ code: 'MINUTE_MODEL_CONVERTED', ids: [taskId], maxShiftWorkdays: 0.4 }]),
      JSON.stringify(opened));
    opened[0]?.ids.push('gemuteerd');
    ok('9b openWarnings geeft een kopie', doc.openWarnings[0]?.ids.length === 1, JSON.stringify(doc.openWarnings));
    const written = await readOpn(await doc.toOpn());
    ok('9c toOpn() schrijft de omgerekende datum (ma 8 juni 10:12) als minutenmodel',
      written.tasks[0].time.earlyFinish === '2026-06-08T10:12' && written.timeModel !== undefined,
      `${written.tasks[0].time.earlyFinish} ${written.timeModel}`);
    const w = doc.schedule().warnings.filter(x => x.code === 'MINUTE_MODEL_CONVERTED');
    ok('9d de samenvatting van schedule() houdt de waarschuwing',
      w.length === 1 && w[0].maxShiftWorkdays === 0.4 && JSON.stringify(w[0].ids) === JSON.stringify([taskId]), JSON.stringify(w));
    const modern = await openOpn(await doc.toOpn());
    ok('9e een omgezet bestand meldt niets meer', modern.openWarnings.length === 0
      && !modern.schedule().warnings.some(x => x.code === 'MINUTE_MODEL_CONVERTED'), JSON.stringify(modern.openWarnings));
    const example = await openOpn(bytesOf(files[0]));
    ok('9f een voorbeeldbestand meldt niets bij het openen', example.openWarnings.length === 0, JSON.stringify(example.openWarnings));
  }

  if (diffs.length === 0) {
    console.log(`OK — headless kern = app op ${files.length} .opn-bestanden, ${checks} checks groen.`);
  } else {
    console.log(`XX headless kern — ${diffs.length} van ${checks} checks rood:`);
    for (const d of diffs) console.log(`XX  ${d}`);
    process.exit(1);
  }
  checkVoltooid();
}

await main();
