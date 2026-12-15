import { generateHolidays, NL_SET } from '@/engine/calendar/holidays';
import { BR_SET } from '@/engine/calendar/brazilianHolidays';
import type { WorkCalendar } from '@/types/calendar';
import { loadConstructionMode, localStorageAvailable, readLocal } from '@/utils/settingsStore';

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

const DEFAULT_CALENDAR_TEXTS: Record<DefaultHolidayCountry, Record<'construction' | 'plain', { name: string; description: string }>> = {
  BR: {
    construction: { name: 'Calendário Brasil', description: 'Calendário Brasil: seg-sex 07:00-16:00' },
    plain: { name: 'Calendário padrão', description: 'Calendário padrão: seg-sex 07:00-16:00' },
  },
  NL: {
    construction: { name: 'Bouwkalender NL', description: 'Standaard bouwkalender: ma-vr 07:00-16:00' },
    plain: { name: 'Standaardkalender', description: 'Standaardkalender: ma-vr 07:00-16:00' },
  },
};

export function defaultCalendarTexts(construction: boolean): { name: string; description: string } {
  return DEFAULT_CALENDAR_TEXTS[loadDefaultHolidayCountry()][construction ? 'construction' : 'plain'];
}

export function createDefaultCalendar(anchorYear: number = new Date().getFullYear()): WorkCalendar {
  const from = anchorYear - 1;
  const to = anchorYear + 2;
  const construction = loadConstructionMode();
  const country = loadDefaultHolidayCountry();
  const texts = defaultCalendarTexts(construction);
  return {
    id: DEFAULT_CALENDAR_ID,
    name: texts.name,
    description: texts.description,
    workDays: [1, 2, 3, 4, 5],
    workStartHour: 7,
    workEndHour: 16,
    hoursPerDay: 8,
    holidays: construction ? generateHolidays(country === 'NL' ? NL_SET : BR_SET, undefined, from, to) : [],
    generation: construction ? { ruleSetId: country, generatedFromYear: from, generatedToYear: to } : undefined,
  };
}

export function createNewCalendar(name: string): Omit<WorkCalendar, 'id'> {
  const { id: _id, ...base } = createDefaultCalendar();
  void _id;
  return { ...base, name };
}
