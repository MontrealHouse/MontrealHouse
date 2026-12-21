import { defaultLocale, enabledLocaleCodes } from '../i18n/locales.js';
import { toNewsHref } from '../news/news-href.js';
import {
  MIGRATED_NEWS,
  UNMIGRATED_NEWS_PATHS,
} from './legacy-article-redirects-data.js';

const MOVED_PERMANENTLY = 301;
const LEGACY_ENGLISH_PREFIX = '/en';
const LEGACY_RUSSIAN_PREFIX = '/ru';
const CANONICAL_LANDING_PATHS = enabledLocaleCodes.map(locale =>
  locale === defaultLocale ? '/' : `/${locale}`
);

const LANDING_ANCHORS = {
  '/about': 'about',
  '/about-developer': 'developer',
  '/children': 'advantages',
  '/contact': 'contacts',
  '/infrastructura': 'location',
  '/kupit-kvartiru': 'apartments',
  '/news': 'news',
  '/panoramic': 'terraces',
  '/parkinghome': 'parking',
  '/primeservice': 'advantages',
  '/progress': 'news',
  '/shopterms': 'terms',
  '/smarthome': 'advantages',
  '/terraces': 'terraces',
};

const LEGACY_LOCALES = [
  { prefix: '', landing: '/' },
  {
    prefix: LEGACY_ENGLISH_PREFIX,
    landing:
      CANONICAL_LANDING_PATHS.find(path => path === LEGACY_ENGLISH_PREFIX) ??
      '/',
  },
  { prefix: LEGACY_RUSSIAN_PREFIX, landing: '/' },
];

const LEGACY_ARTICLE_PATTERN = '/news/info/:path*';
const NEWS_ANCHOR = LANDING_ANCHORS['/news'];

const toLocalizedPath = (landing, path) =>
  landing === '/' ? path : `${landing}${path}`;

const toMigratedArticles = ({ prefix, landing }) =>
  MIGRATED_NEWS.map(({ oldPath, slug }) => ({
    source: `${prefix}${oldPath}`,
    destination: toLocalizedPath(landing, toNewsHref(slug)),
  }));

const toArticleRedirects = legacyLocale => [
  ...toMigratedArticles(legacyLocale),
  {
    source: `${legacyLocale.prefix}${LEGACY_ARTICLE_PATTERN}`,
    destination: `${legacyLocale.landing}#${NEWS_ANCHOR}`,
  },
];

const toArticleAddresses = legacyLocale => [
  ...toMigratedArticles(legacyLocale),
  ...UNMIGRATED_NEWS_PATHS.map(oldPath => ({
    source: `${legacyLocale.prefix}${oldPath}`,
    destination: `${legacyLocale.landing}#${NEWS_ANCHOR}`,
  })),
];

const getLegacyArticleAddresses = () =>
  LEGACY_LOCALES.flatMap(toArticleAddresses);

function getLegacyRedirects() {
  const landingRedirects = LEGACY_LOCALES.flatMap(({ prefix, landing }) =>
    Object.entries(LANDING_ANCHORS).map(([path, anchor]) => ({
      source: `${prefix}${path}`,
      destination: `${landing}#${anchor}`,
    }))
  );

  const apartmentRedirects = LEGACY_LOCALES.map(({ prefix, landing }) => ({
    // Leave file requests to the public asset and locale rules.
    source: `${prefix}/kupit-kvartiru/:path([^.]*)`,
    destination: `${landing}#apartments`,
  }));

  return [
    { source: LEGACY_RUSSIAN_PREFIX, destination: '/' },
    ...landingRedirects,
    ...apartmentRedirects,
    ...LEGACY_LOCALES.flatMap(toArticleRedirects),
  ].map(redirect => ({ ...redirect, statusCode: MOVED_PERMANENTLY }));
}

export {
  CANONICAL_LANDING_PATHS,
  getLegacyArticleAddresses,
  getLegacyRedirects,
};
