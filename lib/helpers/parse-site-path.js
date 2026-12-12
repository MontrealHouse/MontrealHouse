const SITE_PATH_BASE = 'https://site.invalid';
const SITE_PATH_ORIGIN = new URL(SITE_PATH_BASE).origin;

const parseSitePath = value => {
  const url = URL.parse(value, SITE_PATH_BASE);

  return url?.origin === SITE_PATH_ORIGIN ? url : null;
};

export { parseSitePath };
