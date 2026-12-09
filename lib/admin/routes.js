const ADMIN_ROOT = '/admin';
const ADMIN_LOGIN_PATH = `${ADMIN_ROOT}/login`;
const ADMIN_SESSION_EXPIRED_PATH = `${ADMIN_ROOT}/session-expired`;
const ADMIN_API_ROOT = `${ADMIN_ROOT}/api`;

const isAdminPath = pathname =>
  pathname === ADMIN_ROOT || pathname.startsWith(`${ADMIN_ROOT}/`);

const isAdminApiPath = pathname => pathname.startsWith(`${ADMIN_API_ROOT}/`);

export {
  ADMIN_LOGIN_PATH,
  ADMIN_ROOT,
  ADMIN_SESSION_EXPIRED_PATH,
  isAdminApiPath,
  isAdminPath,
};
