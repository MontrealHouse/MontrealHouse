const locales = [
  {
    code: 'uk',
    label: 'Українська',
    shortLabel: 'UA',
    dir: 'ltr',
    isEnabled: true,
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
    isEnabled: true,
  },
];

const defaultLocale = 'uk';

const slugSourceLocale = 'en';

const enabledLocaleCodes = locales
  .filter(({ isEnabled }) => isEnabled)
  .map(({ code }) => code);

const getEnabledLocale = code =>
  locales.find(locale => locale.isEnabled && locale.code === code);

export {
  defaultLocale,
  enabledLocaleCodes,
  getEnabledLocale,
  locales,
  slugSourceLocale,
};
