import type { ParseKeys, TFunction } from 'i18next';
import type { WorkCalendar, WorkTimeBands } from '@/types/calendar';
import { workDaysFromBands } from '@/services/subdayIo';
import { makeBands } from '@/utils/effectiveWorkTime';
import { pad2 } from '@/utils/dateUtils';
export { seedScalarBands, seedScalarWorkTime } from '@/utils/effectiveWorkTime';

export type ShiftPresetKey = 'day' | 'two-shift' | 'three-shift' | 'night' | 'continuous'
  | 'office-44h' | 'two-shift-mon-sat' | 'three-shift-all-week';

interface WorkTimePatch {
  workTime: WorkTimeBands | undefined;
  shift: WorkCalendar['shift'] | undefined;
  workDays: number[];
  workStartHour: number;
  workEndHour: number;
  hoursPerDay: number;
  simpleBreakStartMinute?: number;
  simpleBreakDurationMinutes?: number;
}

const WEEKDAYS = [1, 2, 3, 4, 5];
const MON_SAT = [1, 2, 3, 4, 5, 6];
const ALL_WEEK = [1, 2, 3, 4, 5, 6, 7];

function office44hBands(): WorkTimeBands {
  const monThu = makeBands([1, 2, 3, 4], [{ start: 420, end: 720 }, { start: 780, end: 1020 }]);
  const fri = makeBands([5], [{ start: 420, end: 720 }, { start: 780, end: 960 }]);
  return { byWeekday: { ...monThu.byWeekday, 5: fri.byWeekday[5] } };
}

export function shiftPresetPatch(key: ShiftPresetKey): WorkTimePatch {
  switch (key) {
    case 'day':
      return {
        workTime: undefined, shift: undefined,
        workDays: [...WEEKDAYS], workStartHour: 8, workEndHour: 16, hoursPerDay: 8,
        simpleBreakStartMinute: undefined, simpleBreakDurationMinutes: undefined,
      };
    case 'two-shift':
      return {
        workTime: makeBands(WEEKDAYS, [{ start: 360, end: 840 }, { start: 840, end: 1320 }]),
        shift: 'SECOND',
        workDays: [...WEEKDAYS], workStartHour: 6, workEndHour: 22, hoursPerDay: 16,
      };
    case 'three-shift':
      return {
        workTime: makeBands(WEEKDAYS, [
          { start: 360, end: 840 }, { start: 840, end: 1320 }, { start: 1320, end: 1800 },
        ]),
        shift: 'USERDEFINED',
        workDays: [...WEEKDAYS], workStartHour: 0, workEndHour: 24, hoursPerDay: 24,
      };
    case 'night':
      return {
        workTime: makeBands(WEEKDAYS, [{ start: 1320, end: 1800 }]),
        shift: 'THIRD',
        workDays: [...WEEKDAYS], workStartHour: 22, workEndHour: 6, hoursPerDay: 8,
      };
    case 'continuous':
      return {
        workTime: makeBands([1, 2, 3, 4, 5, 6, 7], [{ start: 0, end: 1440 }]),
        shift: 'USERDEFINED',
        workDays: [1, 2, 3, 4, 5, 6, 7], workStartHour: 0, workEndHour: 24, hoursPerDay: 24,
      };
    case 'office-44h':
      return {
        workTime: office44hBands(),
        shift: undefined,
        workDays: [...WEEKDAYS], workStartHour: 7, workEndHour: 17, hoursPerDay: 8.8,
      };
    case 'two-shift-mon-sat':
      return {
        workTime: makeBands(MON_SAT, [{ start: 360, end: 860 }, { start: 860, end: 1360 }]),
        shift: 'SECOND',
        workDays: [...MON_SAT], workStartHour: 6, workEndHour: 1360 / 60, hoursPerDay: 1000 / 60,
      };
    case 'three-shift-all-week':
      return {
        workTime: makeBands(ALL_WEEK, [
          { start: 360, end: 840 }, { start: 840, end: 1320 }, { start: 1320, end: 1800 },
        ]),
        shift: 'USERDEFINED',
        workDays: [...ALL_WEEK], workStartHour: 0, workEndHour: 24, hoursPerDay: 24,
      };
  }
}

export const SHIFT_PRESET_LABEL = {
  'day': 'calendar.shift.day',
  'two-shift': 'calendar.shift.twoShift',
  'three-shift': 'calendar.shift.threeShift',
  'night': 'calendar.shift.night',
  'continuous': 'calendar.shift.continuous',
  'office-44h': 'calendar.shift.office44h',
  'two-shift-mon-sat': 'calendar.shift.twoShiftMonSat',
  'three-shift-all-week': 'calendar.shift.threeShiftAllWeek',
} as const satisfies Record<ShiftPresetKey, ParseKeys<'common'>>;

const LEGACY_DUTCH_LABEL: Partial<Record<ShiftPresetKey, string>> = {
  'day': 'Dagdienst',
  'two-shift': '2 ploegen',
  'three-shift': '3 ploegen',
  'night': 'Nachtploeg',
  'continuous': '24/7',
};

const clock = (hours: number): string => {
  const minutes = Math.round(hours * 60);
  return `${pad2(Math.floor(minutes / 60))}:${pad2(minutes % 60)}`;
};

function legacyDutchDescription(key: ShiftPresetKey): string | undefined {
  const label = LEGACY_DUTCH_LABEL[key];
  if (!label) return undefined;
  const p = shiftPresetPatch(key);
  const days = p.workDays.length >= 7 ? 'alle dagen' : 'ma-vr';
  return `${label}: ${days} ${pad2(p.workStartHour)}:00-${pad2(p.workEndHour)}:00`;
}

export function presetDescription(key: ShiftPresetKey, t: TFunction<'common'>): string {
  const p = shiftPresetPatch(key);
  const days = p.workDays.length >= 7
    ? t('calendar.shift.days.allWeek')
    : p.workDays.length === 6 ? t('calendar.shift.days.monSat') : t('calendar.shift.days.monFri');
  return `${t(SHIFT_PRESET_LABEL[key])}: ${days} ${clock(p.workStartHour)}-${clock(p.workEndHour)}`;
}

const LEGACY_DEFAULT_DESCRIPTIONS: readonly string[] = [
  'Standaard bouwkalender: ma-vr 07:00-16:00',
  'Standaardkalender: ma-vr 07:00-16:00',
  'Standaardkalender NL: ma-vr 07:00-16:00',
  'Calendário Brasil: seg-sex 07:00-16:00',
  'Calendário padrão: seg-sex 07:00-16:00',
];

export function isAutoGeneratedDescription(description: string, t: TFunction<'common'>): boolean {
  if (LEGACY_DEFAULT_DESCRIPTIONS.includes(description)) return true;
  return ALL_PRESETS.some(key =>
    legacyDutchDescription(key) === description || presetDescription(key, t) === description);
}

const ALL_PRESETS: ShiftPresetKey[] = [
  'day', 'two-shift', 'three-shift', 'night', 'continuous', 'office-44h', 'two-shift-mon-sat', 'three-shift-all-week',
];

export const INDUSTRIAL_PRESETS: ShiftPresetKey[] = ['office-44h', 'two-shift-mon-sat', 'three-shift-all-week'];
export const CALENDAR_PRESETS: ShiftPresetKey[] = ['day', 'two-shift', 'three-shift', 'night', 'continuous', ...INDUSTRIAL_PRESETS];
export const WIZARD_PRESETS: ShiftPresetKey[] = ['day', 'two-shift', 'three-shift', 'continuous', ...INDUSTRIAL_PRESETS];

export interface WorkTimePreset {
  id: string;
  name: string;
  workTime?: WorkTimeBands;
  shift?: WorkCalendar['shift'];
  workDays: number[];
  workStartHour: number;
  workEndHour: number;
  hoursPerDay: number;
  simpleBreakStartMinute?: number;
  simpleBreakDurationMinutes?: number;
}

export function presetFromCalendar(id: string, name: string, cal: WorkCalendar): WorkTimePreset {
  return {
    id, name,
    workTime: cal.workTime,
    shift: cal.shift,
    workDays: [...cal.workDays],
    workStartHour: cal.workStartHour,
    workEndHour: cal.workEndHour,
    hoursPerDay: cal.hoursPerDay,
    simpleBreakStartMinute: cal.simpleBreakStartMinute,
    simpleBreakDurationMinutes: cal.simpleBreakDurationMinutes,
  };
}

export function patchFromPreset(p: WorkTimePreset): WorkTimePatch {
  const workDays = p.workTime ? workDaysFromBands(p.workTime) : p.workDays;
  return {
    workTime: p.workTime, shift: p.shift,
    workDays, workStartHour: p.workStartHour, workEndHour: p.workEndHour, hoursPerDay: p.hoursPerDay,
    simpleBreakStartMinute: p.simpleBreakStartMinute,
    simpleBreakDurationMinutes: p.simpleBreakDurationMinutes,
  };
}
