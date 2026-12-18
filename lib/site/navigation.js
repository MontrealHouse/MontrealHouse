const HOME_HREF = { pathname: '/', hash: 'top' };
const APARTMENTS_HREF = { pathname: '/', hash: 'apartments' };
const NEWS_HREF = { pathname: '/', hash: 'news' };

const NAVIGATION_ITEMS = [
  { hash: 'about', label: 'about.label' },
  { hash: 'advantages', label: 'advantages.label' },
  { hash: APARTMENTS_HREF.hash, label: 'apartments.label' },
  { hash: 'terms', label: 'terms.label' },
  { hash: 'developer', label: 'developer.label' },
  { hash: NEWS_HREF.hash, label: 'news.label' },
  { hash: 'contacts', label: 'contacts.label' },
];

export { APARTMENTS_HREF, HOME_HREF, NAVIGATION_ITEMS, NEWS_HREF };
