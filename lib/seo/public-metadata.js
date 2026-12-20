import 'server-only';

import { getTranslations } from 'next-intl/server';

import { getEnabledLocale } from '@/lib/i18n/locales';
import { routing } from '@/lib/i18n/routing';
import {
  toAbsoluteSiteUrl,
  toLanguageAlternates,
  toSiteUrl,
} from '@/lib/i18n/site-url';

const DEFAULT_SHARE_IMAGE = {
  url: '/images/seo/montreal-house.jpg',
  width: 1200,
  height: 630,
};

async function getPublicMetadata({
  locale,
  href,
  title,
  description,
  availableLocales = routing.locales,
  openGraph,
}) {
  const translate = await getTranslations({ locale, namespace: 'Seo' });
  const canonical = toSiteUrl(href, locale);
  const alternateLocale = availableLocales
    .filter(code => code !== locale)
    .map(code => getEnabledLocale(code).openGraphLocale);
  const defaultImage = {
    ...DEFAULT_SHARE_IMAGE,
    url: toAbsoluteSiteUrl(DEFAULT_SHARE_IMAGE.url),
    alt: translate('shareImageAlt'),
  };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: toLanguageAlternates(href, availableLocales),
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      siteName: translate('siteName'),
      locale: getEnabledLocale(locale).openGraphLocale,
      alternateLocale,
      images: [defaultImage],
      ...openGraph,
    },
  };
}

export { getPublicMetadata };
