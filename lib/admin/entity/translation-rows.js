import 'server-only';

const toTranslationsByLocale = translations =>
  Object.fromEntries(translations.map(({ locale, ...row }) => [locale, row]));

export { toTranslationsByLocale };
