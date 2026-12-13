import 'server-only';

export type Locale = 'en' | 'ar';

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  ar: () => import('@/dictionaries/ar.json').then((module) => module.default),
};

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'ar'];

export async function getDictionary(locale: Locale) {
  if (!dictionaries[locale]) {
    return dictionaries[defaultLocale]();
  }
  return dictionaries[locale]();
}

export function isRtlLocale(locale: string): boolean {
  return locale === 'ar';
}
