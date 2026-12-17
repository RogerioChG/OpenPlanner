import { readOpnLib, writeOpnLib } from '@/services/library/libraryOpn';
import { OpnError } from '@/services/opn';
import { opnBytes } from '../planning/opnRoundTrip';
import { payloadFromImport } from '@/state/documentContract';
import type { CompanyPool } from '@/types/library';
import type { WorkCalendar } from '@/types/calendar';
import type { Resource } from '@/types/resource';

let checks = 0; let fails = 0;
function assert(cond: boolean, msg: string): void {
  checks++;
  if (!cond) { fails++; console.log(`   XX ${msg}`); }
}

const cal: WorkCalendar = {
  id: 'pc1', name: 'Ploegkalender', description: 'Ma-vr',
  workDays: [1, 2, 3, 4, 5], workStartHour: 7, workEndHour: 15, hoursPerDay: 8,
  holidays: [{ name: 'Kerst', startDate: '2026-12-25', endDate: '2026-12-26' }],
};
const resources: Resource[] = [
  { id: 'pr1', name: 'Timmerman', type: 'LABOR', description: '', maxUnits: 2, costPerHour: 45, calendarId: 'pc1' },
  { id: 'pr2', name: 'Beton', type: 'MATERIAL', description: '', maxUnits: 1, unitOfMeasure: 'm3' },
];
const pool: CompanyPool = {
  companyId: 'c1', companyName: 'Aannemer BV', poolVersion: 7, modifiedAt: '2026-07-20T09:30:00.000Z',
  calendars: [cal], resources,
};

const write = (p: CompanyPool) => writeOpnLib(p, { appVersion: 'test' });
const back = await readOpnLib(await write(pool));

assert(back.companyId === 'c1', 'pool round-trip: companyId');
assert(back.companyName === 'Aannemer BV', 'pool round-trip: companyName');
assert(back.poolVersion === 7, 'pool round-trip: poolVersion');
assert(back.modifiedAt === '2026-07-20T09:30:00.000Z', 'pool round-trip: modifiedAt');
assert(back.calendars.length === 1 && back.calendars[0].id === 'pc1', 'pool round-trip: kalender-id behouden');
assert(back.resources.length === 2, 'pool round-trip: aantal resources');
assert(back.resources.find(r => r.id === 'pr1')?.costPerHour === 45, 'pool round-trip: resource-detail');
assert(back.resources.find(r => r.id === 'pr2')?.unitOfMeasure === 'm3', 'pool round-trip: materiaal-eenheid');

const back2 = await readOpnLib(await write(back));
assert(JSON.stringify(back) === JSON.stringify(back2), 'pool round-trip: idempotent');

let code: string | null = null;
try {
  await readOpnLib(await opnBytes(payloadFromImport({
    project: { id: 'p', name: 'Project', description: '', startDate: '2026-01-05', endDate: '2026-02-05', calendarId: cal.id,
      createdAt: '2026-01-01T00:00:00.000Z', modifiedAt: '2026-01-01T00:00:00.000Z', author: '', company: '' },
    calendar: cal, tasks: [], sequences: [], resources, assignments: [],
  }, null)));
} catch (err) { code = err instanceof OpnError ? err.code : 'ander'; }
assert(code === 'not-opn', 'readOpnLib weigert een projectbestand (.opn) als bibliotheek');

console.log(`pool-opnlib: ${checks - fails}/${checks} groen`);
process.exit(fails > 0 ? 1 : 0);
