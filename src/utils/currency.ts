import { latnNumberLocale } from '@/utils/reportNumber';

export const CURRENCIES = ['BRL', 'USD', 'EUR'] as const;
export type CurrencyCode = typeof CURRENCIES[number];
export const DEFAULT_CURRENCY: CurrencyCode = 'BRL';

export interface CurrencyInfo {
  symbol: string;
  mspdiSymbolPosition: 0 | 1 | 2 | 3;
}

export const CURRENCY_INFO: Record<CurrencyCode, CurrencyInfo> = {
  BRL: { symbol: 'R$', mspdiSymbolPosition: 2 },
  USD: { symbol: '$', mspdiSymbolPosition: 0 },
  EUR: { symbol: '€', mspdiSymbolPosition: 3 },
};

const moneyFormatters = new Map<string, Intl.NumberFormat | null>();

export function formatMoney(amount: number, locale: string, currency: CurrencyCode): string {
  if (!Number.isFinite(amount)) return '';
  const key = `${locale}|${currency}`;
  let fmt = moneyFormatters.get(key);
  if (fmt === undefined) {
    const base = latnNumberLocale(locale);
    try {
      fmt = base
        ? new Intl.NumberFormat(`${base}-u-nu-latn`, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : null;
    } catch {
      fmt = null;
    }
    moneyFormatters.set(key, fmt);
  }
  if (fmt) return fmt.format(amount + 0);
  return `${CURRENCY_INFO[currency].symbol} ${(Math.round(amount * 100) / 100).toFixed(2)}`;
}
