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
  type: 'image/jpeg',
};

function getSocialMetadataBase() {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = productionHost
    ? `https://${productionHost}`
    : toAbsoluteSiteUrl('/');

  return new URL(origin);
}

async function getPublicMetadata({
  locale,
  href,
  title,
  description,
  availableLocales = routing.locales,
  openGraph = {},
}) {
  const translate = await getTranslations({ locale, namespace: 'Seo' });
  const canonical = toSiteUrl(href, locale);
  const alternateLocale = availableLocales
    .filter(code => code !== locale)
    .map(code => getEnabledLocale(code).openGraphLocale);
  const images = openGraph.images ?? [
    { ...DEFAULT_SHARE_IMAGE, alt: translate('shareImageAlt') },
  ];

  return {
    metadataBase: getSocialMetadataBase(),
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
      ...openGraph,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: openGraph.title ?? title,
      description: openGraph.description ?? description,
      images,
    },
  };
}

export { getPublicMetadata };
