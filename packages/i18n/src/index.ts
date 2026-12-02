import { DEFAULT_LOCALE, LOCALES, type Locale } from '@wareguruji/shared';

export { DEFAULT_LOCALE, LOCALES, type Locale };

export const localeLabels: Record<Locale, string> = {
  mr: 'मराठी',
  en: 'English',
  hi: 'हिंदी',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(value?: string | null): Locale {
  if (value && isLocale(value)) return value;
  return DEFAULT_LOCALE;
}
