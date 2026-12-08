import { defineRouting } from 'next-intl/routing';

import { defaultLocale, locales } from './locales';

const routing = defineRouting({
  locales: locales
    .filter(locale => locale.isEnabled)
    .map(locale => locale.code),
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});

export { routing };
