import { LEGAL_ROUTES } from '@/lib/site/legal-routes';

const HOME_PATH = '/';

const INDEXABLE_STATIC_PATHS = [
  HOME_PATH,
  ...Object.values(LEGAL_ROUTES).map(({ href }) => href),
];

export { HOME_PATH, INDEXABLE_STATIC_PATHS };
