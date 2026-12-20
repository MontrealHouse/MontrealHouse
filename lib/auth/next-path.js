import {
  ADMIN_LOGIN_PATH,
  ADMIN_ROOT,
  ADMIN_SESSION_EXPIRED_PATH,
  isAdminPath,
} from '@/lib/admin/routes';
import { parseSitePath } from '@/lib/helpers/parse-site-path';

const EXCLUDED_NEXT_PATHS = new Set([
  ADMIN_LOGIN_PATH,
  ADMIN_SESSION_EXPIRED_PATH,
]);

const isSafeNextUrl = url =>
  url !== null &&
  isAdminPath(url.pathname) &&
  !EXCLUDED_NEXT_PATHS.has(url.pathname);

const toRelativePath = url => `${url.pathname}${url.search}`;

const getSafeNextPath = value => {
  const url = typeof value === 'string' ? parseSitePath(value) : null;

  if (!isSafeNextUrl(url)) {
    return ADMIN_ROOT;
  }

  return toRelativePath(url);
};

export { getSafeNextPath, toRelativePath };
