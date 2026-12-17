import { createAppStore } from '@/state/appStore';
import { computeCalendarHash, diffCalendarVsPool, diffKey } from '@/services/library/libraryOps';
import { CalendarEngine } from '@/engine/scheduler/CalendarEngine';
import { calendarForEngine, makeBands } from '@/utils/effectiveWorkTime';
import { createDefaultTaskTime } from '@/utils/taskDefaults';
import type { WorkCalendar } from '@/types/calendar';
import type { ImportResult } from '@/services/importTypes';
import { opnRoundTrip } from '../planning/opnRoundTrip';

let checks = 0; let fails = 0;
function assert(cond: boolean, msg: string): void {
  checks++;
  if (!cond) { fails++; console.log(`   XX ${msg}`); }
}

const V1 = ['name', 'description', 'workDays', 'workStartHour', 'workEndHour', 'hoursPerDay',
  'holidays', 'generation', 'workTime', 'shift'] as const;
const legacyHash = (c: WorkCalendar): string => JSON.stringify(V1.map((f) => diffKey(c[f])));

const engineHpd = (c: WorkCalendar): number => new CalendarEngine(calendarForEngine(c)).hoursPerDay;
const brk = (c: WorkCalendar | undefined) => c
  ? { start: c.simpleBreakStartMinute, dur: c.simpleBreakDurationMinutes, hpd: c.hoursPerDay }
  : null;

function poolCalendar(extra: Partial<WorkCalendar> = {}): Omit<WorkCalendar, 'id'> {
  return {
    name: 'Bouw 07-16', description: 'Bouwploeg', workDays: [1, 2, 3, 4, 5], workStartHour: 7, workEndHour: 16,
    hoursPerDay: 8, holidays: [], simpleBreakStartMinute: 720, simpleBreakDurationMinutes: 60, ...extra,
  };
}

{
  const store = createAppStore();
  const S = () => store.getState();
  S().setProject({ startDate: '2026-06-01' });
  const cid = S().addCompany('Bouwbedrijf');
  const poolCalId = S().addPoolCalendar(cid, poolCalendar())!;

  S().bindProjectToCompany(cid);
  const calA = S().addLibraryCalendarToProject(cid, poolCalId).calendarId!;
  const task = S().addTask({ name: 'Urentaak 8,5h', calendarId: calA, time: createDefaultTaskTime('2026-06-01', 8.5, 'hours') });
  const docA = S().activeDocumentId;
  S().newDocument();
  S().setProject({ startDate: '2026-06-01' });
  S().bindProjectToCompany(cid);
  const calB = S().addLibraryCalendarToProject(cid, poolCalId).calendarId!;

  const draft = structuredClone(S().pools[cid].calendars.find((c) => c.id === poolCalId)!);
  draft.simpleBreakDurationMinutes = 30;
  draft.hoursPerDay = 8.5;
  S().updatePoolCalendar(cid, poolCalId, draft);

  const copyB = S().calendars.find((c) => c.id === calB)!;
  assert(JSON.stringify(brk(copyB)) === JSON.stringify({ start: 720, dur: 30, hpd: 8.5 }),
    `(1) actief document: pauzeduur uit de bibliotheek overgenomen (kreeg ${JSON.stringify(brk(copyB))})`);
  assert(engineHpd(copyB) === 8.5, `(1) actief document: de engine rekent de netto uren van de bibliotheek (kreeg ${engineHpd(copyB)})`);
  const sleepingA = S().documents.find((d) => d.id === docA)!.payload!.calendars.find((c) => c.id === calA)!;
  assert(JSON.stringify(brk(sleepingA)) === JSON.stringify({ start: 720, dur: 30, hpd: 8.5 }),
    `(1) slapend document: pauzeduur uit de bibliotheek overgenomen (kreeg ${JSON.stringify(brk(sleepingA))})`);

  S().switchDocument(docA);
  assert(S().diffProjectCalendar(calA)?.status === 'up-to-date', '(1) na de verversing: diff up-to-date');
  assert(S().onOpenStatusForCalendar(calA) === 'in-sync', '(1) na de verversing: in-sync');
  S().runCPM();
  const ef = S().tasks.find((t) => t.id === task)!.time.earlyFinish;
  assert(ef === '2026-06-01T16:00', `(1) een urentaak van 8,5 u vult precies één werkdag van de bibliotheekkalender (EF ${ef})`);

  S().updatePoolCalendar(cid, poolCalId, { simpleBreakStartMinute: 750 });
  assert(S().calendars.find((c) => c.id === calA)?.simpleBreakStartMinute === 750, '(1) verschoven pauze (zelfde duur) volgt de bibliotheek');

  const WE = [{ name: 'Inhaalzaterdag', startDate: '2026-06-06', endDate: '2026-06-06' }];
  S().updatePoolCalendar(cid, poolCalId, { workingExceptions: WE });
  assert(JSON.stringify(S().calendars.find((c) => c.id === calA)?.workingExceptions) === JSON.stringify(WE),
    '(1) werkende uitzonderingen volgen de bibliotheek');
}

async function saveAndReopen(store: ReturnType<typeof createAppStore>): Promise<ImportResult> {
  const S = () => store.getState();
  const parsed = await opnRoundTrip(S());
  S().newDocument();
  S().applyLoadedProject(parsed, { filePath: 'kopie.opn', linkedOpen: true });
  return parsed;
}

for (const variant of ['zonder pauze', 'met pauze'] as const) {
  const store = createAppStore();
  const S = () => store.getState();
  S().setProject({ startDate: '2026-06-01' });
  const cid = S().addCompany('Bouwbedrijf');
  const poolCalId = S().addPoolCalendar(cid, variant === 'met pauze'
    ? poolCalendar()
    : poolCalendar({ simpleBreakStartMinute: undefined, simpleBreakDurationMinutes: undefined }))!;
  S().bindProjectToCompany(cid);
  const calId = S().addLibraryCalendarToProject(cid, poolCalId).calendarId!;

  const fresh = S().calendars.find((c) => c.id === calId)!;
  const freshStamp = fresh.libraryOrigin!.syncedHash!;
  assert(freshStamp === computeCalendarHash(fresh), `(3) ${variant}: materialisatie stempelt de hash van de kopie`);
  if (variant === 'zonder pauze') {
    assert(freshStamp === legacyHash(fresh), '(3) zonder pauze: de stempel is byte-identiek aan de vorm van vóór R2');
  }
  {
    const parsed = await saveAndReopen(store);
    const read = parsed.resourceCalendars?.find((c) => c.libraryOrigin?.libraryItemId === poolCalId);
    assert(read?.libraryOrigin?.syncedHash === freshStamp, `(3) ${variant}: syncedHash round-tript via .opn`);
    assert(JSON.stringify(brk(read)) === JSON.stringify(brk(fresh)), `(3) ${variant}: pauzevelden round-trippen via .opn`);
    const reopened = S().calendars.find((c) => c.libraryOrigin?.libraryItemId === poolCalId)!;
    assert(S().onOpenStatusForCalendar(reopened.id) === 'in-sync', `(3) ${variant}: na openen in-sync`);
    assert(!S().ui.showLibraryLinkDialog, `(3) ${variant}: geen afwijkingenscherm na openen`);
  }

  S().switchDocument(S().documents[0].id);
  store.setState((st) => {
    const c = st.calendars.find((x) => x.id === calId)!;
    c.libraryOrigin!.syncedHash = legacyHash(c as WorkCalendar);
  });
  const oldFile = await opnRoundTrip(S());
  const oldRead = oldFile.resourceCalendars?.find((c) => c.libraryOrigin?.libraryItemId === poolCalId);
  assert(oldRead?.libraryOrigin?.syncedHash === legacyHash(fresh), `(2) ${variant}: de oude stempel round-tript ongewijzigd via .opn`);

  S().updatePoolCalendar(cid, poolCalId, { holidays: [{ name: 'Bouwvak', startDate: '2026-07-20', endDate: '2026-08-07' }] });
  S().newDocument();
  S().applyLoadedProject(oldFile, { filePath: 'oud.opn', linkedOpen: true });
  let opened = S().calendars.find((c) => c.libraryOrigin?.libraryItemId === poolCalId)!;
  assert(opened.holidays.length === 1, `(2) ${variant}: oude stempel + poolwijziging ⇒ bij openen stil ververst (behind), niet 'deviated'`);
  assert(!S().ui.showLibraryLinkDialog, `(2) ${variant}: geen afwijkingenscherm voor een ongewijzigde kopie met oude stempel`);
  assert(S().onOpenStatusForCalendar(opened.id) === 'in-sync', `(2) ${variant}: na de verversing in-sync`);
  assert(opened.libraryOrigin!.syncedHash === computeCalendarHash(opened), `(2) ${variant}: na de verversing een stempel in de nieuwe vorm`);

  S().updatePoolCalendar(cid, poolCalId, { simpleBreakStartMinute: 780, simpleBreakDurationMinutes: 30, hoursPerDay: 8.5 });
  opened = S().calendars.find((c) => c.libraryOrigin?.libraryItemId === poolCalId)!;
  assert(opened.simpleBreakStartMinute === 780 && opened.simpleBreakDurationMinutes === 30,
    `(2) ${variant}: daarna volgt ook een pauzewijziging uit de bibliotheek`);
  assert(S().onOpenStatusForCalendar(opened.id) === 'in-sync', `(2) ${variant}: en blijft de kopie in-sync`);
}

for (const variant of ['weekdagvolgorde', 'scalaire datumkalender', 'datumkalender in uren'] as const) {
  const store = createAppStore();
  const S = () => store.getState();
  const cid = S().addCompany('Bouwbedrijf');
  const weekdays = variant === 'weekdagvolgorde' ? [6, 1, 6] : [1, 6];
  const cal = poolCalendar({
    name: variant,
    workDays: variant === 'weekdagvolgorde' ? [1, 2, 3, 4, 5] : [],
    workStartHour: 8, workEndHour: 12, hoursPerDay: 4,
    workTime: variant === 'datumkalender in uren' ? makeBands([], []) : undefined,
    simpleBreakStartMinute: undefined, simpleBreakDurationMinutes: undefined,
    boundedWorkingTimes: [{
      name: 'Juniploeg', startDate: '2026-06-01', endDate: '2026-06-30',
      recurrence: 'WEEKLY', weekdays, bands: [{ start: 480, end: 720 }],
    }],
  });
  const poolCalId = S().addPoolCalendar(cid, cal)!;
  S().bindProjectToCompany(cid);
  const calId = S().addLibraryCalendarToProject(cid, poolCalId).calendarId!;
  const original = S().calendars.find(candidate => candidate.id === calId)!;
  const parsed = await opnRoundTrip(S());
  const reopened = parsed.resourceCalendars?.find(candidate => candidate.libraryOrigin?.libraryItemId === poolCalId);
  if (!reopened) throw new Error('.opn-proefbron mist de gekopieerde juniploeg');
  assert(JSON.stringify(original.boundedWorkingTimes?.[0]?.weekdays) === JSON.stringify(weekdays),
    variant + ': opslaan laat de oorspronkelijke weekdaglijst in de projectkopie staan');
  assert(JSON.stringify(reopened.workDays) === JSON.stringify(cal.workDays) && !!reopened.workTime === !!cal.workTime,
    variant + ': de basisweek houdt bij heropenen haar scalaire of urenweergave');
  assert(reopened.libraryOrigin?.syncedHash === computeCalendarHash(reopened)
    && diffCalendarVsPool(reopened, S().pools[cid]).status === 'up-to-date',
  variant + ': de stempel en de vergelijking blijven geldig na de .opn-rondgang');

  const renamed = variant + ' hernoemd';
  S().updatePoolCalendar(cid, poolCalId, { name: renamed });
  S().newDocument();
  S().applyLoadedProject(parsed, { filePath: variant + '.opn', linkedOpen: true });
  const refreshed = S().calendars.find(candidate => candidate.libraryOrigin?.libraryItemId === poolCalId)!;
  assert(refreshed.name === renamed && S().onOpenStatusForCalendar(refreshed.id) === 'in-sync',
    variant + ': openen volgt de gewijzigde bibliotheeknaam automatisch');
}

console.log(`library-calendar-fields: ${checks - fails}/${checks} groen`);
process.exit(fails > 0 ? 1 : 0);
