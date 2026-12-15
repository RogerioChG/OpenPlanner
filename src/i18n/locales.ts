export const LOCALES = ['nl', 'en', 'pt-BR'] as const;
export type Locale = typeof LOCALES[number];

export const USER_LOCALES: readonly Locale[] = ['en', 'pt-BR'];

export const RTL_LOCALES: Locale[] = [];

const RTL_LANGUAGES = ['ar', 'fa'];

export function localeDirection(lng: string): 'ltr' | 'rtl' {
  return RTL_LANGUAGES.includes(lng.split('-')[0]) ? 'rtl' : 'ltr';
}
