import { LEGAL_ROUTES } from '@/lib/site/legal-routes';
import { SITE_HOME_PATH } from '@/lib/site/navigation';

const INDEXABLE_STATIC_PATHS = [
  SITE_HOME_PATH,
  ...Object.values(LEGAL_ROUTES).map(({ href }) => href),
];

export { INDEXABLE_STATIC_PATHS };
