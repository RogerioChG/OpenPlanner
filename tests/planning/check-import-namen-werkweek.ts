import { createDefaultProject } from '@/state/slices/projectSlice';
import { createDefaultCalendar } from '@/engine/calendar/defaultCalendar';
import { writeMSPDI } from '@/services/msproject/mspdiWriter';
import { readMSPDI } from '@/services/msproject/mspdiReader';
import { installDOMParser } from './xmldom-shim';

installDOMParser();

import { createCheckKit } from './checkKit';
const { diffs, eq, addCheck, finish } = createCheckKit();
const ok = (label: string, cond: boolean) => {
  addCheck();
  if (!cond) diffs.push(label);
};

{
  const project = createDefaultProject();
  const calendar = createDefaultCalendar();
  const base = writeMSPDI(project, calendar, [], [], [], [], [], [], null, []);
  eq('2 voorwaarde: standaardweek ma-vr', readMSPDI(base).calendar?.workDays, calendar.workDays);

  const workWeeks = `<WorkWeeks><WorkWeek><TimePeriod><FromDate>2026-07-01T00:00:00</FromDate><ToDate>2026-07-31T23:59:00</ToDate></TimePeriod>`
    + `<Name>Zomer</Name><WeekDays><WeekDay><DayType>7</DayType><DayWorking>1</DayWorking>`
    + `<WorkingTimes><WorkingTime><FromTime>06:00:00</FromTime><ToTime>12:00:00</ToTime></WorkingTime></WorkingTimes>`
    + `</WeekDay></WeekDays></WorkWeek></WorkWeeks>`;
  const firstCalEnd = base.indexOf('</Calendar>');
  ok('2 voorwaarde: de writer schrijft een <Calendar>', firstCalEnd > 0);
  const withWorkWeek = base.slice(0, firstCalEnd) + workWeeks + base.slice(firstCalEnd);
  const cal = readMSPDI(withWorkWeek).calendar;
  eq('2 zaterdag uit een tijdelijke werkweek wordt geen permanente werkdag', cal?.workDays, calendar.workDays);
  eq('2 de standaarduren komen uit de standaardweek, niet uit de tijdelijke', [cal?.workStartHour, cal?.workEndHour], [calendar.workStartHour, calendar.workEndHour]);
}
finish('import-namen-werkweek');
