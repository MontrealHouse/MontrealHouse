import {
  ADMIN_LOGIN_PATH,
  ADMIN_ROOT,
  ADMIN_SESSION_EXPIRED_PATH,
  isAdminPath,
} from '@/lib/admin/routes';

const NEXT_PATH_BASE = 'http://admin.invalid';
const NEXT_PATH_ORIGIN = new URL(NEXT_PATH_BASE).origin;
const EXCLUDED_NEXT_PATHS = new Set([
  ADMIN_LOGIN_PATH,
  ADMIN_SESSION_EXPIRED_PATH,
]);

const isSafeNextUrl = url =>
  url !== null &&
  url.origin === NEXT_PATH_ORIGIN &&
  isAdminPath(url.pathname) &&
  !EXCLUDED_NEXT_PATHS.has(url.pathname);

const toRelativePath = url => `${url.pathname}${url.search}`;

const getSafeNextPath = value => {
  const url =
    typeof value === 'string' ? URL.parse(value, NEXT_PATH_BASE) : null;

  if (!isSafeNextUrl(url)) {
    return ADMIN_ROOT;
  }

  return toRelativePath(url);
};

export { getSafeNextPath, toRelativePath };
