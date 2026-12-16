import { locales } from '../lib/i18n/locales.js';

const LOCALE_CODES = new Set(locales.map(({ code }) => code));

const ENABLED_LOCALE_CODES = locales
  .filter(({ isEnabled }) => isEnabled)
  .map(({ code }) => code);

const requireLocales = (translations, toError) => {
  const missingLocale = ENABLED_LOCALE_CODES.find(
    code => !Object.hasOwn(translations, code)
  );

  if (missingLocale) {
    throw toError(missingLocale, 'an enabled locale is missing');
  }

  const unregisteredLocale = Object.keys(translations).find(
    code => !LOCALE_CODES.has(code)
  );

  if (unregisteredLocale) {
    throw toError(
      unregisteredLocale,
      'the locale is not in lib/i18n/locales.js'
    );
  }
};

export { requireLocales };
