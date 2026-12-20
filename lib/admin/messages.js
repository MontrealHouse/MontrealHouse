import { defaultLocale } from '@/lib/i18n/locales';

const toAdminMessages = section => ({
  locale: defaultLocale,
  namespace: `Admin.${section}`,
});

const AdminMessages = {
  LOGIN: toAdminMessages('login'),
  SHELL: toAdminMessages('shell'),
  HOME: toAdminMessages('home'),
  ERROR_PAGE: toAdminMessages('error'),
  NOT_FOUND_PAGE: toAdminMessages('notFound'),
  FORBIDDEN_PAGE: toAdminMessages('forbidden'),
  FORM: toAdminMessages('form'),
  CONFIRM: toAdminMessages('confirm'),
  PUBLICATION: toAdminMessages('publication'),
  ACCOUNTS: toAdminMessages('accounts'),
  DESIGN: toAdminMessages('design'),
  NEWS: toAdminMessages('news'),
  NEWS_LIST: toAdminMessages('news.list'),
  NEWS_FORM: toAdminMessages('news.form'),
  NEWS_MEDIA: toAdminMessages('news.form.media'),
  LOCALE_TABS: toAdminMessages('localeTabs'),
  MEDIA_FILE_FIELD: toAdminMessages('mediaFileField'),
  MEDIA_CARD: toAdminMessages('mediaCard'),
  RICH_TEXT_EDITOR: toAdminMessages('richTextEditor'),
  TABLE: toAdminMessages('table'),
  ROW_ACTIONS: toAdminMessages('rowActions'),
  TRANSLATIONS: toAdminMessages('translations'),
  NEWS_TYPES: toAdminMessages('newsTypes'),
};

export { AdminMessages };
