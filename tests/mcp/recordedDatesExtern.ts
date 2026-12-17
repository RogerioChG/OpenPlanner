import { createAppStoreContext } from '@/state/appStoreFactory';
import { writeMSPDI } from '@/services/msproject/mspdiWriter';
import { readMSPDI } from '@/services/msproject/mspdiReader';
import type { ImportResult } from '@/services/importTypes';
import { installDOMParser } from '../planning/xmldom-shim';

installDOMParser();

export function externSchedule(tag: string): ImportResult {
  const { store } = createAppStoreContext();
  const S = () => store.getState();
  S().setProject({ name: `Extern${tag}`, startDate: '2026-03-02' });
  const a = S().addTask({ name: 'A' });
  const b = S().addTask({ name: 'B' });
  S().updateTask(a, { wbsCode: '1.1', time: { ...S().tasks.find(t => t.id === a)!.time, scheduleDuration: 5,
    scheduleStart: '2026-03-02T07:00', scheduleFinish: '2026-03-06T16:00', earlyStart: '2026-03-02T07:00', earlyFinish: '2026-03-06T16:00' } });
  S().updateTask(b, { wbsCode: '1.2', time: { ...S().tasks.find(t => t.id === b)!.time, scheduleDuration: 5,
    scheduleStart: '2026-03-16T07:00', scheduleFinish: '2026-03-20T16:00', earlyStart: '2026-03-16T07:00', earlyFinish: '2026-03-20T16:00' } });
  S().addSequence({ predecessorId: a, successorId: b, type: 'FINISH_START', lagDays: 0 });
  const s = S();
  return readMSPDI(writeMSPDI(s.project, s.calendar, s.tasks, s.sequences, s.resources, s.assignments, s.calendars,
    s.baselines, s.activeBaselineId, s.customTaskTypes));
}
