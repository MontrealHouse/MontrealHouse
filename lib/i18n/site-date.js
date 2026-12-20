import { getEnabledLocale } from '@/lib/i18n/locales';
import { TIME_ZONE } from '@/lib/i18n/time-zone';

const formattersByLocale = new Map();

const createFormatter = locale => {
  const language = getEnabledLocale(locale);

  if (!language) {
    throw new Error(`Unknown site locale: ${locale}`);
  }

  const { formatLocale, options } = language.siteDate;

  return new Intl.DateTimeFormat(formatLocale, {
    ...options,
    timeZone: TIME_ZONE,
  });
};

const getFormatter = locale => {
  if (!formattersByLocale.has(locale)) {
    formattersByLocale.set(locale, createFormatter(locale));
  }

  return formattersByLocale.get(locale);
};

const formatSiteDate = (date, locale) => getFormatter(locale).format(date);

export { formatSiteDate };
