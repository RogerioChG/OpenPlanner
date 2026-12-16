import type { TFunction } from 'i18next';
import type { Company, CompanyPool } from '@/types/library';
import type { WorkCalendar } from '@/types/calendar';
import type { Resource, ResourceType } from '@/types/resource';
import type nlCommon from '@/i18n/locales/nl/common.json';
import { materializeHolidays, DEFAULT_GEN_PARAMS } from '@/engine/calendar/generateCalendarHolidays';
import { INDUSTRIAL_PRESETS, SHIFT_PRESET_LABEL, presetDescription, shiftPresetPatch, type ShiftPresetKey } from '@/utils/shiftPresets';
import { generateId } from '@/utils/id';

type IndustrialResourceKey = keyof typeof nlCommon.industrialLibrary.resource;

interface IndustrialResourceSpec {
  key: IndustrialResourceKey;
  type: ResourceType;
  maxUnits: number;
  costPerHour?: number;
  calendar?: ShiftPresetKey;
}

export const INDUSTRIAL_RESOURCES: readonly IndustrialResourceSpec[] = [
  { key: 'mechanicalFitter', type: 'LABOR', maxUnits: 12, costPerHour: 62 },
  { key: 'welder', type: 'LABOR', maxUnits: 10, costPerHour: 70 },
  { key: 'pipefitter', type: 'LABOR', maxUnits: 12, costPerHour: 62 },
  { key: 'boilermaker', type: 'LABOR', maxUnits: 8, costPerHour: 65 },
  { key: 'steelErector', type: 'LABOR', maxUnits: 10, costPerHour: 55 },
  { key: 'electrician', type: 'LABOR', maxUnits: 12, costPerHour: 60 },
  { key: 'instrumentTech', type: 'LABOR', maxUnits: 8, costPerHour: 72 },
  { key: 'automationTech', type: 'LABOR', maxUnits: 4, costPerHour: 95 },
  { key: 'scaffolder', type: 'LABOR', maxUnits: 10, costPerHour: 42 },
  { key: 'rigger', type: 'LABOR', maxUnits: 6, costPerHour: 48 },
  { key: 'industrialPainter', type: 'LABOR', maxUnits: 8, costPerHour: 45 },
  { key: 'insulator', type: 'LABOR', maxUnits: 6, costPerHour: 45 },
  { key: 'helper', type: 'LABOR', maxUnits: 20, costPerHour: 30 },
  { key: 'craneOperator', type: 'LABOR', maxUnits: 3, costPerHour: 75 },
  { key: 'foreman', type: 'LABOR', maxUnits: 4, costPerHour: 85 },
  { key: 'supervisor', type: 'LABOR', maxUnits: 2, costPerHour: 120 },
  { key: 'safetyTech', type: 'LABOR', maxUnits: 2, costPerHour: 70 },
  { key: 'qcInspector', type: 'LABOR', maxUnits: 2, costPerHour: 95 },
  { key: 'fieldEngineer', type: 'LABOR', maxUnits: 2, costPerHour: 150 },
  { key: 'planner', type: 'LABOR', maxUnits: 1, costPerHour: 130 },
  { key: 'mechanicalCrew', type: 'CREW', maxUnits: 2, calendar: 'two-shift-mon-sat' },
  { key: 'shutdownCrew', type: 'CREW', maxUnits: 2, calendar: 'three-shift-all-week' },
  { key: 'commissioningCrew', type: 'CREW', maxUnits: 1, calendar: 'office-44h' },
  { key: 'mobileCrane50', type: 'EQUIPMENT', maxUnits: 1, costPerHour: 450 },
  { key: 'mobileCrane100', type: 'EQUIPMENT', maxUnits: 1, costPerHour: 800 },
  { key: 'truckCrane', type: 'EQUIPMENT', maxUnits: 2, costPerHour: 220 },
  { key: 'aerialPlatform', type: 'EQUIPMENT', maxUnits: 4, costPerHour: 90 },
  { key: 'weldingMachine', type: 'EQUIPMENT', maxUnits: 12, costPerHour: 18 },
  { key: 'airCompressor', type: 'EQUIPMENT', maxUnits: 2, costPerHour: 40 },
  { key: 'generator', type: 'EQUIPMENT', maxUnits: 2, costPerHour: 60 },
  { key: 'hydrotestPump', type: 'EQUIPMENT', maxUnits: 2, costPerHour: 30 },
  { key: 'ndtContractor', type: 'SUBCONTRACTOR', maxUnits: 2, costPerHour: 180 },
  { key: 'scaffoldContractor', type: 'SUBCONTRACTOR', maxUnits: 1, costPerHour: 150 },
];

const HOLIDAY_YEARS = 5;

const WORKS_ON_HOLIDAYS: ReadonlySet<ShiftPresetKey> = new Set(['three-shift-all-week']);

function industrialCalendar(key: ShiftPresetKey, t: TFunction<'common'>, fromYear: number): WorkCalendar {
  const patch = shiftPresetPatch(key);
  const { holidays, generation } = WORKS_ON_HOLIDAYS.has(key)
    ? { holidays: [], generation: undefined }
    : materializeHolidays(DEFAULT_GEN_PARAMS, fromYear, fromYear + HOLIDAY_YEARS - 1);
  return {
    id: generateId('cal'),
    name: t(SHIFT_PRESET_LABEL[key]),
    description: presetDescription(key, t),
    workDays: patch.workDays,
    workStartHour: patch.workStartHour,
    workEndHour: patch.workEndHour,
    hoursPerDay: patch.hoursPerDay,
    workTime: patch.workTime,
    shift: patch.shift,
    holidays,
    ...(generation ? { generation } : {}),
  };
}

export function buildIndustrialLibrary(
  t: TFunction<'common'>,
  name: string,
  fromYear: number,
): { company: Company; pool: CompanyPool } {
  const company: Company = { id: generateId('company'), name };
  const calendarIds = new Map<ShiftPresetKey, string>();
  const calendars = INDUSTRIAL_PRESETS.map((key) => {
    const calendar = industrialCalendar(key, t, fromYear);
    calendarIds.set(key, calendar.id);
    return calendar;
  });
  const resources: Resource[] = INDUSTRIAL_RESOURCES.map((spec) => {
    const calendarId = spec.calendar ? calendarIds.get(spec.calendar) : undefined;
    return {
      id: generateId('res'),
      name: t(`industrialLibrary.resource.${spec.key}`),
      type: spec.type,
      description: spec.type === 'CREW' ? t('industrialLibrary.crewDescription') : t('industrialLibrary.referenceCost'),
      maxUnits: spec.maxUnits,
      ...(spec.costPerHour !== undefined ? { costPerHour: spec.costPerHour } : {}),
      ...(calendarId ? { calendarId } : {}),
    };
  });
  return {
    company,
    pool: {
      companyId: company.id,
      companyName: company.name,
      poolVersion: 1,
      modifiedAt: new Date().toISOString(),
      calendars,
      resources,
    },
  };
}
