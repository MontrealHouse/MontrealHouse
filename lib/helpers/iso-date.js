import { defaultLocale } from '../i18n/locales.js';

const ISO_TIME_SEPARATOR = 'T';
const DATE_PARTS_OPTIONS = {
  calendar: 'gregory',
  numberingSystem: 'latn',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
};

const toIsoDate = date =>
  date ? date.toISOString().split(ISO_TIME_SEPARATOR)[0] : null;

const fromIsoDate = text => (text ? new Date(text) : null);

const getTodayIsoDate = timeZone => {
  const parts = new Intl.DateTimeFormat(defaultLocale, {
    ...DATE_PARTS_OPTIONS,
    timeZone,
  }).formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return `${year}-${month}-${day}`;
};

export { fromIsoDate, getTodayIsoDate, toIsoDate };
