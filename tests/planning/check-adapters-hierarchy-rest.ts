import { writeP6XML } from '@/services/p6/p6xmlWriter';
import { readP6XML } from '@/services/p6/p6xmlReader';
import { freshPayload } from '@/state/documentContract';
import { flattenOrder } from '@/utils/wbs';
import type { Task } from '@/types/task';
import type { WorkCalendar } from '@/types/calendar';
import type { Project } from '@/types/project';
import { installDOMParser } from './xmldom-shim';
import { checkVoltooid } from './checkKit';
import { opnRoundTrip } from './opnRoundTrip';

installDOMParser();

let checks = 0;
let fails = 0;
function assert(cond: boolean, msg: string): void {
  checks++;
  if (!cond) { fails++; console.log(`XX ${msg}`); }
}
function eq(name: string, got: unknown, want: unknown): void {
  assert(JSON.stringify(got) === JSON.stringify(want), `${name}: kreeg ${JSON.stringify(got)} ≠ verwacht ${JSON.stringify(want)}`);
}

const H8: WorkCalendar = {
  id: 'cal-h8', name: 'Standaard', description: 'ma-vr 08-16', workDays: [1, 2, 3, 4, 5],
  workStartHour: 8, workEndHour: 16, hoursPerDay: 8, holidays: [],
};
const H24: WorkCalendar = {
  id: 'cal-247', name: '24/7', description: 'continu', workDays: [1, 2, 3, 4, 5, 6, 7],
  workStartHour: 0, workEndHour: 24, hoursPerDay: 24, holidays: [],
};
const project: Project = {
  id: 'p', name: 'Rest', description: '', startDate: '2026-09-07', endDate: '2026-10-30',
  calendarId: 'cal-h8', createdAt: '2026-09-07T00:00', modifiedAt: '2026-09-07T00:00', author: 'T', company: 'C',
};
const mk = (id: string, name: string, wbs: string, days: number, parentId: string | null, childIds: string[], extra: Partial<Task> = {}): Task => ({
  id, name, description: '', wbsCode: wbs, taskType: 'CONSTRUCTION', status: 'NOT_STARTED', isMilestone: false,
  priority: 500, parentId, childIds,
  time: {
    durationType: 'WORKTIME', durationUnit: 'days', scheduleDuration: days,
    scheduleStart: '2026-09-07', scheduleFinish: '2026-09-11', earlyStart: '2026-09-07', earlyFinish: '2026-09-11',
    lateStart: '2026-09-07', lateFinish: '2026-09-11', freeFloat: 0, totalFloat: 0, isCritical: false, completion: 0,
  },
  resourceIds: [], ...extra,
});
const treeTasks = (): Task[] => [
  mk('R', 'Project', 'PRJ', 20, null, ['S1', 'S2']),
  mk('S1', 'Voorbereiding', 'A', 10, 'R', ['a', 'b']),
  mk('S2', 'Ruwbouw', 'B', 10, 'R', ['c']),
  mk('a', 'Bouwplaats', 'A-01', 3, 'S1', []),
  mk('b', 'Vergunningen', 'A-02', 7, 'S1', []),
  mk('c', 'Fundering', 'B-01', 10, 'S2', []),
];
const WANT_ORDER_NAMES = ['Project', 'Voorbereiding', 'Bouwplaats', 'Vergunningen', 'Ruwbouw', 'Fundering'];
const parentName = (tasks: readonly Task[], n: string) => { const t = tasks.find(x => x.name === n)!; return t.parentId ? tasks.find(x => x.id === t.parentId)!.name : null; };

{
  const tasks = [
    mk('p', 'Op projectkalender', '1', 5, null, [], { time: { ...mk('x', 'x', 'x', 5, null, []).time, remainingTime: 5 } }),
    mk('q', 'Op 24/7-kalender', '2', 7, null, [], { calendarId: 'cal-247', time: { ...mk('x', 'x', 'x', 7, null, []).time, remainingTime: 7 } }),
  ];
  const xml = writeP6XML(project, H8, tasks, [], [], [], [H24]);
  const blocks = xml.match(/<Activity>[\s\S]*?<\/Activity>/g) ?? [];
  const get = (blk: string, tag: string) => (blk.match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) ?? [])[1] ?? '';
  const q = blocks.find(b => b.includes('<Name>Op 24/7-kalender</Name>'))!;
  eq('1a P6 PlannedDuration 7 d × 24 u', get(q, 'PlannedDuration'), '168');
  eq('1b P6 RemainingDuration op dezelfde kalender (was 56)', get(q, 'RemainingDuration'), '168');
  const back = readP6XML(xml);
  const qb = back.tasks.find(t => t.name === 'Op 24/7-kalender')!;
  eq('1c terug: duur 7 en restduur 7', [qb.time.scheduleDuration, qb.time.remainingTime], [7, 7]);
  const pb = back.tasks.find(t => t.name === 'Op projectkalender')!;
  eq('1d projectkalender-taak ongewijzigd: 5/5', [pb.time.scheduleDuration, pb.time.remainingTime], [5, 5]);
}

{
  const tasks = treeTasks();
  const xml = writeP6XML(project, H8, tasks, [], [], []);
  const wbsBlocks = xml.match(/<WBS>[\s\S]*?<\/WBS>/g) ?? [];
  const get = (blk: string, tag: string) => (blk.match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) ?? [])[1] ?? '';
  eq('2a WBS-elementen diepte-eerst (ouder vóór kind)', wbsBlocks.map(b => get(b, 'Name')), ['Project', 'Voorbereiding', 'Ruwbouw']);
  const seqNrs = wbsBlocks.map(b => Number(get(b, 'SequenceNumber')));
  assert(seqNrs.every(n => Number.isInteger(n) && n > 0) && seqNrs[0] < seqNrs[1] && seqNrs[1] < seqNrs[2], `2b SequenceNumber oplopend, kreeg ${JSON.stringify(seqNrs)}`);
  const actBlocks = xml.match(/<Activity>[\s\S]*?<\/Activity>/g) ?? [];
  eq('2c activiteiten in boomvolgorde', actBlocks.map(b => get(b, 'Name')), ['Bouwplaats', 'Vergunningen', 'Fundering']);
  const back = readP6XML(xml);
  eq('2d lezer levert boomvolgorde (was: samenvattingen eerst)', back.tasks.map(t => t.name), WANT_ORDER_NAMES);
  eq('2e …met de juiste ouders', WANT_ORDER_NAMES.map(n => parentName(back.tasks, n)), [null, 'Project', 'Voorbereiding', 'Voorbereiding', 'Project', 'Ruwbouw']);
  eq('2f flattenOrder van het resultaat is een no-op', flattenOrder(back.tasks).map(t => t.id), back.tasks.map(t => t.id));
}

{
  const tasks = treeTasks();
  tasks.find(t => t.id === 'S2')!.isMilestone = true;
  const back = await opnRoundTrip({ ...freshPayload(), project, calendar: H8, tasks });
  const s2 = back.tasks.find(t => t.name === 'Ruwbouw')!;
  eq('4a .opn-round-trip bewaart isMilestone óók op een taak met kinderen', [s2.isMilestone, s2.childIds.length], [true, 1]);
  eq('4b de boom is intact', WANT_ORDER_NAMES.map(n => parentName(back.tasks, n)), [null, 'Project', 'Voorbereiding', 'Voorbereiding', 'Project', 'Ruwbouw']);
}

{
  const tasks = treeTasks();
  const xml = writeP6XML(project, H8, tasks, [], [], []);
  const wbsBlocks = xml.match(/<WBS>[\s\S]*?<\/WBS>/g)!;
  const voorb = wbsBlocks.find(b => b.includes('<Name>Voorbereiding</Name>'))!;
  const ruw = wbsBlocks.find(b => b.includes('<Name>Ruwbouw</Name>'))!;
  const swapped = xml.replace(voorb, '\u0000').replace(ruw, voorb).replace('\u0000', ruw);
  assert(swapped.indexOf('<Name>Ruwbouw</Name>') < swapped.indexOf('<Name>Voorbereiding</Name>'), '6a opzet: Ruwbouw staat nu vóór Voorbereiding in het bestand');
  const back = readP6XML(swapped);
  eq('6b lezer herstelt de broervolgorde uit SequenceNumber', back.tasks.map(t => t.name), WANT_ORDER_NAMES);
  const noSeq = swapped.replace(/\s*<SequenceNumber>\d+<\/SequenceNumber>/g, '');
  eq('6c zonder SequenceNumber geldt de documentvolgorde', readP6XML(noSeq).tasks.map(t => t.name), ['Project', 'Ruwbouw', 'Fundering', 'Voorbereiding', 'Bouwplaats', 'Vergunningen']);
}

if (fails === 0) {
  console.log(`OK  check-adapters-hierarchy-rest: alles groen (${checks} checks)`);
  checkVoltooid();
  process.exit(0);
} else {
  console.log(`check-adapters-hierarchy-rest: ${fails}/${checks} checks gefaald`);
  process.exit(1);
}
