import 'server-only';

import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';

const DEFAULT_SITE_URL = 'https://montreal.ua';
const DEFAULT_LANGUAGE_KEY = 'x-default';

const siteOrigin = new URL(process.env.SITE_URL || DEFAULT_SITE_URL).origin;

const toAbsoluteSiteUrl = pathname => new URL(pathname, siteOrigin).href;

const toSiteUrl = (href, locale) =>
  toAbsoluteSiteUrl(getPathname({ href, locale }));

const toLanguageAlternates = (href, availableLocales = routing.locales) => {
  const languages = Object.fromEntries(
    routing.locales
      .filter(locale => availableLocales.includes(locale))
      .map(locale => [locale, toSiteUrl(href, locale)])
  );
  const defaultUrl = languages[routing.defaultLocale];

  if (defaultUrl) {
    languages[DEFAULT_LANGUAGE_KEY] = defaultUrl;
  }

  return languages;
};

export { toAbsoluteSiteUrl, toLanguageAlternates, toSiteUrl };
