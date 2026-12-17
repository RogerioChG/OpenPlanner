import type { WorkCalendar } from '@/types/calendar';
import { materializeHolidays, type HolidayGenParams } from '@/engine/calendar/generateCalendarHolidays';
import { defaultCalendarTexts } from '@/engine/calendar/defaultCalendar';

export function buildGeneratedCalendar(
  params: HolidayGenParams,
  span: { from: number; to: number },
  name?: string,
): WorkCalendar {
  const texts = defaultCalendarTexts();
  const { holidays, generation } = materializeHolidays(params, span.from, span.to);
  return {
    id: 'cal-default',
    name: name ?? texts.name,
    description: texts.description,
    workDays: [1, 2, 3, 4, 5],
    workStartHour: 7,
    workEndHour: 16,
    hoursPerDay: 8,
    holidays,
    generation,
  };
}
