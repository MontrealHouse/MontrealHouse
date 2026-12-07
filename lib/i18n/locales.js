const locales = [
  { code: 'uk', label: 'Українська', dir: 'ltr', isEnabled: true },
  { code: 'en', label: 'English', dir: 'ltr', isEnabled: true },
];

const defaultLocale = 'uk';

const getEnabledLocale = code =>
  locales.find(locale => locale.isEnabled && locale.code === code);

export { defaultLocale, getEnabledLocale };
