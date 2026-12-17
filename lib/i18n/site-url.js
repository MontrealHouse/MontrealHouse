import 'server-only';

import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';

const DEFAULT_SITE_URL = 'https://montreal.ua';
const DEFAULT_LANGUAGE_KEY = 'x-default';

const siteOrigin = new URL(process.env.SITE_URL || DEFAULT_SITE_URL).origin;

const toSiteUrl = (href, locale) =>
  new URL(getPathname({ href, locale }), siteOrigin).href;

const toLanguageAlternates = href => {
  const languages = Object.fromEntries(
    routing.locales.map(locale => [locale, toSiteUrl(href, locale)])
  );

  return {
    ...languages,
    [DEFAULT_LANGUAGE_KEY]: languages[routing.defaultLocale],
  };
};

export { toLanguageAlternates, toSiteUrl };
