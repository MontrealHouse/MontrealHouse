import { defaultLocale } from '@/lib/i18n/locales';

const LOGIN_MESSAGES = { locale: defaultLocale, namespace: 'Admin.login' };
const SHELL_MESSAGES = { locale: defaultLocale, namespace: 'Admin.shell' };
const HOME_MESSAGES = { locale: defaultLocale, namespace: 'Admin.home' };
const ERROR_PAGE_MESSAGES = { locale: defaultLocale, namespace: 'Admin.error' };
const NOT_FOUND_PAGE_MESSAGES = {
  locale: defaultLocale,
  namespace: 'Admin.notFound',
};
const FORBIDDEN_PAGE_MESSAGES = {
  locale: defaultLocale,
  namespace: 'Admin.forbidden',
};

export {
  ERROR_PAGE_MESSAGES,
  FORBIDDEN_PAGE_MESSAGES,
  HOME_MESSAGES,
  LOGIN_MESSAGES,
  NOT_FOUND_PAGE_MESSAGES,
  SHELL_MESSAGES,
};
