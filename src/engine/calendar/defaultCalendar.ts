import { generateHolidays, NL_SET } from '@/engine/calendar/holidays';
import { BR_SET } from '@/engine/calendar/brazilianHolidays';
import type { WorkCalendar } from '@/types/calendar';
import { localStorageAvailable, readLocal } from '@/utils/settingsStore';

export const DEFAULT_CALENDAR_ID = 'cal-default';

export type DefaultHolidayCountry = 'BR' | 'NL';
export const DEFAULT_HOLIDAY_COUNTRY_KEY = 'ops-defaultHolidayCountry';

let sessionDefaultHolidayCountry: DefaultHolidayCountry | undefined;

export function setDefaultHolidayCountry(country: DefaultHolidayCountry | undefined): void {
  sessionDefaultHolidayCountry = country;
}

export function loadDefaultHolidayCountry(): DefaultHolidayCountry {
  if (sessionDefaultHolidayCountry) return sessionDefaultHolidayCountry;
  if (!localStorageAvailable()) return 'BR';
  const raw = readLocal(DEFAULT_HOLIDAY_COUNTRY_KEY);
  return raw === 'NL' || raw === '"NL"' ? 'NL' : 'BR';
}

const DEFAULT_CALENDAR_TEXTS: Record<DefaultHolidayCountry, { name: string; description: string }> = {
  BR: { name: 'Calendário Brasil', description: 'Calendário Brasil: seg-sex 07:00-16:00' },
  NL: { name: 'Kalender NL', description: 'Standaardkalender NL: ma-vr 07:00-16:00' },
};

export function defaultCalendarTexts(): { name: string; description: string } {
  return DEFAULT_CALENDAR_TEXTS[loadDefaultHolidayCountry()];
}

export function createDefaultCalendar(anchorYear: number = new Date().getFullYear()): WorkCalendar {
  const from = anchorYear - 1;
  const to = anchorYear + 2;
  const country = loadDefaultHolidayCountry();
  const texts = defaultCalendarTexts();
  return {
    id: DEFAULT_CALENDAR_ID,
    name: texts.name,
    description: texts.description,
    workDays: [1, 2, 3, 4, 5],
    workStartHour: 7,
    workEndHour: 16,
    hoursPerDay: 8,
    holidays: generateHolidays(country === 'NL' ? NL_SET : BR_SET, undefined, from, to),
    generation: { ruleSetId: country, generatedFromYear: from, generatedToYear: to },
  };
}

export function createNewCalendar(name: string): Omit<WorkCalendar, 'id'> {
  const { id: _id, ...base } = createDefaultCalendar();
  void _id;
  return { ...base, name };
}
