const SITE_HOME_PATH = '/';
const ADMIN_ROOT = '/admin';
const ADMIN_LOGIN_PATH = `${ADMIN_ROOT}/login`;
const ADMIN_ACCOUNTS_PATH = `${ADMIN_ROOT}/accounts`;
const ADMIN_NEW_ACCOUNT_PATH = `${ADMIN_ACCOUNTS_PATH}/new`;
const ADMIN_DESIGN_PATH = `${ADMIN_ROOT}/design`;
const ADMIN_NEWS_PATH = `${ADMIN_ROOT}/news`;
const ADMIN_NEW_NEWS_PATH = `${ADMIN_NEWS_PATH}/new`;
const ADMIN_NEWS_TYPES_PATH = `${ADMIN_NEWS_PATH}/types`;
const ADMIN_NEW_NEWS_TYPE_PATH = `${ADMIN_NEWS_TYPES_PATH}/new`;
const ADMIN_SESSION_EXPIRED_PATH = `${ADMIN_ROOT}/session-expired`;
const ADMIN_API_ROOT = `${ADMIN_ROOT}/api`;
const ADMIN_CLOUDINARY_SIGN_PATH = `${ADMIN_API_ROOT}/cloudinary/sign`;

const getAdminAccountPath = id => `${ADMIN_ACCOUNTS_PATH}/${id}`;

const getAdminNewsTypePath = id => `${ADMIN_NEWS_TYPES_PATH}/${id}`;

const getAdminNewsPath = id => `${ADMIN_NEWS_PATH}/${id}`;

const isAdminPath = pathname =>
  pathname === ADMIN_ROOT || pathname.startsWith(`${ADMIN_ROOT}/`);

const isAdminApiPath = pathname => pathname.startsWith(`${ADMIN_API_ROOT}/`);

export {
  ADMIN_ACCOUNTS_PATH,
  ADMIN_CLOUDINARY_SIGN_PATH,
  ADMIN_DESIGN_PATH,
  ADMIN_LOGIN_PATH,
  ADMIN_NEW_ACCOUNT_PATH,
  ADMIN_NEW_NEWS_PATH,
  ADMIN_NEW_NEWS_TYPE_PATH,
  ADMIN_NEWS_PATH,
  ADMIN_NEWS_TYPES_PATH,
  ADMIN_ROOT,
  ADMIN_SESSION_EXPIRED_PATH,
  getAdminAccountPath,
  getAdminNewsPath,
  getAdminNewsTypePath,
  isAdminApiPath,
  isAdminPath,
  SITE_HOME_PATH,
};
