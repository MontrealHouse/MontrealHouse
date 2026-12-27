const locales = [
  {
    code: 'uk',
    label: 'Українська',
    shortLabel: 'UA',
    openGraphLocale: 'uk_UA',
    gPlusLocale: 'ua',
    binotelLocale: 'ua',
    dir: 'ltr',
    isEnabled: true,
    siteDate: {
      formatLocale: 'uk',
      options: { day: '2-digit', month: '2-digit', year: 'numeric' },
    },
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    openGraphLocale: 'en_GB',
    gPlusLocale: 'en',
    binotelLocale: null,
    dir: 'ltr',
    isEnabled: true,
    siteDate: {
      formatLocale: 'en-GB',
      options: { day: 'numeric', month: 'short', year: 'numeric' },
    },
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
