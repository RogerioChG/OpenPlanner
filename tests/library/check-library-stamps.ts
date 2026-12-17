import { findCopyByOrigin, applyCalendarUpdate, applyResourceUpdate } from '@/services/library/libraryOps';
import { payloadFromImport } from '@/state/documentContract';
import { opnRoundTrip } from '../planning/opnRoundTrip';
import type { ImportResult } from '@/services/importTypes';
import type { Project } from '@/types/project';
import type { WorkCalendar } from '@/types/calendar';
import type { Task } from '@/types/task';
import type { Resource } from '@/types/resource';
import type { CompanyPool } from '@/types/library';

let checks = 0; let fails = 0;
function assert(cond: boolean, msg: string): void {
  checks++;
  if (!cond) { fails++; console.log(`   XX ${msg}`); }
}

function baseCalendar(overrides: Partial<WorkCalendar> = {}): WorkCalendar {
  return {
    id: 'cal-default', name: 'Standaard', description: '',
    workDays: [1, 2, 3, 4, 5], workStartHour: 7, workEndHour: 16, hoursPerDay: 9,
    holidays: [], ...overrides,
  };
}
function baseProject(overrides: Partial<Project> = {}): Project {
  return {
    id: 'proj1', name: 'Testproject', description: '', startDate: '2026-01-01', endDate: '2026-06-01',
    calendarId: 'cal-default', createdAt: '2026-01-01T00:00:00.000Z', modifiedAt: '2026-01-01T00:00:00.000Z',
    author: 'Tester', company: 'TestCo', ...overrides,
  } as Project;
}
function baseTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 't1', name: 'Taak 1', description: '', type: 'CONSTRUCTION', taskType: 'CONSTRUCTION',
    wbsCode: '1', childIds: [], parentId: undefined, isMilestone: false,
    time: {
      durationType: 'WORKTIME', scheduleDuration: 5, scheduleStart: '2026-01-05', scheduleFinish: '2026-01-10',
      earlyStart: '2026-01-05', earlyFinish: '2026-01-10', lateStart: '2026-01-05', lateFinish: '2026-01-10',
      totalFloat: 0, freeFloat: 0, isCritical: true, completion: 0,
    },
    predecessors: [], status: 'NOT_STARTED', priority: 500, ...overrides,
  } as unknown as Task;
}
function minimalFixture(overrides: Partial<ImportResult> = {}): ImportResult {
  return {
    project: baseProject(), calendar: baseCalendar(), tasks: [baseTask()], sequences: [],
    resources: [], assignments: [], activityCodeTypes: [], customFieldDefs: [],
    resourceCalendars: [], baselines: [], activeBaselineId: null, libraryPool: undefined, ...overrides,
  };
}
function res(id: string, name: string, calendarId?: string): Resource {
  return { id, name, type: 'LABOR', description: '', maxUnits: 1, calendarId };
}
function samplePool(overrides: Partial<CompanyPool> = {}): CompanyPool {
  return {
    companyId: 'c1', companyName: 'Aannemer BV', poolVersion: 3, modifiedAt: '2026-07-20T09:30:00.000Z',
    calendars: [], resources: [], ...overrides,
  };
}

const reopen = (fixture: ImportResult) => opnRoundTrip(payloadFromImport(fixture, null));

{
  const company = 'Firma AB';
  const cal = baseCalendar({ libraryOrigin: { companyId: company, libraryItemId: 'lib-x', poolVersion: 3 } });
  const resource: Resource = {
    ...res('r1', 'Metselaar'),
    libraryOrigin: { companyId: 'c1', libraryItemId: 'lib-r1', poolVersion: 5, syncedHash: 'abc123' },
  };
  const back = await reopen(minimalFixture({
    calendar: cal, resources: [resource], project: baseProject({ companyId: company, companyName: company }),
  }));
  assert(back.resources[0]?.libraryOrigin?.libraryItemId === 'lib-r1', 'resource-stempel (libraryItemId) overleeft opslaan en heropenen');
  assert(back.resources[0]?.libraryOrigin?.syncedHash === 'abc123', 'syncedHash van de resource overleeft opslaan en heropenen');
  assert(back.calendar.libraryOrigin?.companyId === company, 'kalender-stempel (companyId) overleeft opslaan en heropenen');
  assert(back.project.companyId === company && back.project.companyName === company, 'project.companyId en companyName overleven opslaan en heropenen');
}

{
  const stamped = baseCalendar({
    id: 'lib-cal-stamp', name: 'Ongebruikt met stempel',
    libraryOrigin: { companyId: 'c1', libraryItemId: 'lib-item-orphan', poolVersion: 1, syncedHash: 'cal-hash-xyz' },
  });
  const bare = baseCalendar({ id: 'lib-cal-bare', name: 'Ongebruikt zonder stempel' });
  const back = await reopen(minimalFixture({ resourceCalendars: [stamped, bare] }));
  const backStamped = back.resourceCalendars?.find(c => c.name === 'Ongebruikt met stempel');
  assert(!!backStamped, 'ongebruikte kalender MET stempel komt terug');
  assert(backStamped?.libraryOrigin?.companyId === 'c1' && backStamped?.libraryOrigin?.libraryItemId === 'lib-item-orphan'
    && backStamped?.libraryOrigin?.poolVersion === 1 && backStamped?.libraryOrigin?.syncedHash === 'cal-hash-xyz',
  'libraryOrigin-stempel van de ongebruikte kalender behouden');
  assert(back.resourceCalendars?.some(c => c.name === 'Ongebruikt zonder stempel') === true, 'ongebruikte kalender ZONDER stempel komt ook terug');
}

{
  const projectCal: WorkCalendar = { ...baseCalendar({ id: 'local-cal', name: 'Lokale kalender' }), libraryOrigin: { companyId: 'c1', libraryItemId: 'weg-uit-pool', poolVersion: 2 } };
  const poolZonder = samplePool({ calendars: [], resources: [] });
  let threwCal = false;
  try { applyCalendarUpdate(projectCal, poolZonder); } catch (e) {
    threwCal = e instanceof Error && (e as Error).message.includes('Lokale kalender');
  }
  assert(threwCal, 'A3: applyCalendarUpdate gooit met kalendernaam als pool-origineel ontbreekt');

  const projectRes: Resource = { ...res('local-r', 'Lokale resource'), libraryOrigin: { companyId: 'c1', libraryItemId: 'weg-uit-pool', poolVersion: 2 } };
  let threwRes = false;
  try { applyResourceUpdate(projectRes, poolZonder, []); } catch (e) {
    threwRes = e instanceof Error && (e as Error).message.includes('Lokale resource');
  }
  assert(threwRes, 'A3: applyResourceUpdate gooit met resourcenaam als pool-origineel ontbreekt');
}

{
  const zonderStempel: Resource[] = [res('x', 'Geen stempel')];
  assert(findCopyByOrigin(zonderStempel, '', 'lib') === undefined, 'A5: lege companyId matcht geen item zonder stempel (geen undefined===undefined)');
  assert(findCopyByOrigin(zonderStempel, 'c1', '') === undefined, 'A5: lege libraryItemId matcht geen item zonder stempel');
  assert(findCopyByOrigin(zonderStempel, undefined as unknown as string, undefined as unknown as string) === undefined, 'A5: undefined sleutels matchen geen item zonder stempel');
  const metStempel: Resource[] = [{ ...res('y', 'Met stempel'), libraryOrigin: { companyId: 'c1', libraryItemId: 'lib', poolVersion: 1 } }];
  assert(findCopyByOrigin(metStempel, 'c1', 'lib')?.id === 'y', 'A5: geldige sleutels vinden de kopie nog steeds');
}

console.log(`library-stamps: ${checks - fails}/${checks} groen`);
process.exit(fails > 0 ? 1 : 0);
