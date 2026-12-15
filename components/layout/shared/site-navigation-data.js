const HOME_HREF = { pathname: '/', hash: 'top' };
const APARTMENTS_HREF = { pathname: '/', hash: 'apartments' };

const NAVIGATION_ITEMS = [
  { hash: 'about', label: 'about.label' },
  { hash: 'advantages', label: 'advantages.label' },
  { hash: APARTMENTS_HREF.hash, label: 'apartments.label' },
  { hash: 'terms', label: 'terms.label' },
  { hash: 'developer', label: 'developer.label' },
  { hash: 'news', label: 'news.label' },
  { hash: 'contacts', label: 'contacts.label' },
];

export { APARTMENTS_HREF, HOME_HREF, NAVIGATION_ITEMS };
