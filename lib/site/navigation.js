const SITE_HOME_PATH = '/';
const HOME_HREF = { pathname: SITE_HOME_PATH, hash: 'top' };
const APARTMENTS_HREF = { pathname: SITE_HOME_PATH, hash: 'apartments' };
const NEWS_HREF = { pathname: SITE_HOME_PATH, hash: 'news' };
const CONTACTS_HREF = { pathname: SITE_HOME_PATH, hash: 'contacts' };
const CONTACTS_ANCHOR = `#${CONTACTS_HREF.hash}`;

const NAVIGATION_ITEMS = [
  { hash: 'about', label: 'about.label' },
  { hash: 'advantages', label: 'advantages.label' },
  { hash: APARTMENTS_HREF.hash, label: 'apartments.label' },
  { hash: 'terms', label: 'terms.label' },
  { hash: 'developer', label: 'developer.label' },
  { hash: NEWS_HREF.hash, label: 'news.label' },
  { hash: CONTACTS_HREF.hash, label: 'contacts.label' },
];

export {
  APARTMENTS_HREF,
  CONTACTS_ANCHOR,
  CONTACTS_HREF,
  HOME_HREF,
  NAVIGATION_ITEMS,
  NEWS_HREF,
  SITE_HOME_PATH,
};
