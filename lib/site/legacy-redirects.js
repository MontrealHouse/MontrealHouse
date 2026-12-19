import { defaultLocale, enabledLocaleCodes } from '../i18n/locales.js';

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

// Article redirects belong here once the migration provides their new slugs.
const LEGACY_ARTICLE_REDIRECTS = [];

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
    ...LEGACY_ARTICLE_REDIRECTS,
  ].map(redirect => ({ ...redirect, statusCode: MOVED_PERMANENTLY }));
}

export { CANONICAL_LANDING_PATHS, getLegacyRedirects };
