import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/icons';
import { Select } from '@/components/common/Select';
import { HOLIDAY_COUNTRIES, HOLIDAY_SETS, isHolidayCountry } from '@/engine/calendar/holidays';
import {
  materializeHolidays, type HolidayGenParams, type BouwvakChoice, type GeneratorCountry,
} from '@/engine/calendar/generateCalendarHolidays';

const PICKER_COUNTRIES = ['BR', ...HOLIDAY_COUNTRIES.filter(c => c !== 'BR')] as const;

export function accentChipClass(active: boolean): string {
  return 'px-2.5 py-1.5 rounded-[8px] border-[1.5px] transition-colors ' + (active
    ? 'bg-accent text-white border-accent shadow-[var(--shadow-glow)]'
    : 'bg-surface border-[var(--theme-control-border)] text-text-secondary hover:bg-surface-hover');
}

export function CalendarGeneratorFields({
  value,
  onChange,
  fromYear,
  toYear,
  allowNone = true,
  noneLabel,
  extraCountryOptions = [],
}: {
  value: Omit<HolidayGenParams, 'country'> & { country: string };
  onChange: (patch: Partial<HolidayGenParams>) => void;
  fromYear: number;
  toYear: number;
  allowNone?: boolean;
  noneLabel?: string;
  extraCountryOptions?: { value: string; label: string }[];
}) {
  const { t: tCommon } = useTranslation('common');
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (value.bouwvak !== 'geen') {
      onChange({ bouwvak: 'geen' });
    }
  }, [value.bouwvak, onChange]);

  const isKnownCountry = value.country === 'none' || isHolidayCountry(value.country);
  const set = isHolidayCountry(value.country) ? HOLIDAY_SETS[value.country] : undefined;
  const hasRegions = !!set?.regions && set.regions.length > 0;

  const countryOptions = [
    ...PICKER_COUNTRIES.filter(c => c !== 'NL' || value.country === 'NL').map(c => ({ value: c, label: tCommon(`calendar.countryName.${c}`) })),
    ...(allowNone ? [{ value: 'none', label: noneLabel ?? tCommon('calendar.countryName.none') }] : []),
    ...extraCountryOptions,
  ];

  const preview = useMemo(
    () => (isKnownCountry ? materializeHolidays(value as HolidayGenParams, fromYear, toYear) : { holidays: [], generation: undefined }),
    [value, fromYear, toYear, isKnownCountry],
  );

  return (
    <div className="flex flex-col gap-3 text-small leading-4" data-ops-calendar-generator>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-text-secondary font-medium">{tCommon('calendar.generate.country')}</label>
          <Select
            aria-label={tCommon('calendar.generate.country')}
            value={value.country}
            onChange={v => onChange({
              country: v as GeneratorCountry,
              region: undefined,
              ...(v !== 'NL' ? { bouwvak: 'geen' as BouwvakChoice } : {}),
            })}
            options={countryOptions}
          />
        </div>
        {hasRegions && (
          <div className="flex flex-col gap-1">
            <label className="text-text-secondary font-medium">{tCommon('calendar.generate.region')}</label>
            <Select
              aria-label={tCommon('calendar.generate.region')}
              value={value.region ?? ''}
              onChange={v => onChange({ region: v || undefined })}
              options={[
                { value: '', label: tCommon(value.country === 'CA' ? 'calendar.generate.regionFederal' : 'calendar.generate.regionNone') },
                ...(set!.regions ?? []).map(r => ({ value: r.id, label: r.name })),
              ]}
            />
          </div>
        )}
      </div>

      {isKnownCountry && (
      <div className="flex flex-col gap-1 border-t border-border pt-2">
        <button
          type="button"
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
          disabled={preview.holidays.length === 0}
        >
          {preview.holidays.length > 0 ? (
            expanded ? <Icon id="tree.collapse" size={14} /> : <Icon id="tree.expand" size={14} className="ops-icon-inline-flip" />
          ) : null}
          <span>
            {preview.holidays.length === 0
              ? tCommon('calendar.countryName.none')
              : tCommon('calendar.generate.preview', { n: preview.holidays.length, from: fromYear, to: toYear })}
          </span>
        </button>
        {expanded && preview.holidays.length > 0 && (
          <div className="max-h-32 overflow-y-auto flex flex-col gap-0.5 pl-5">
            {preview.holidays.map((h, i) => (
              <div key={i} className="flex justify-between gap-2 !text-body text-text-secondary">
                <span className="truncate">{h.name}</span>
                <span className="shrink-0">{h.startDate}{h.endDate !== h.startDate ? ` – ${h.endDate}` : ''}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
