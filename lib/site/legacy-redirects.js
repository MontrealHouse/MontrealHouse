const MOVED_PERMANENTLY = 301;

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
  { prefix: '/en', landing: '/en' },
  { prefix: '/ru', landing: '/' },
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
    { source: '/ru', destination: '/' },
    ...landingRedirects,
    ...apartmentRedirects,
    ...LEGACY_ARTICLE_REDIRECTS,
  ].map(redirect => ({ ...redirect, statusCode: MOVED_PERMANENTLY }));
}

export { getLegacyRedirects };
