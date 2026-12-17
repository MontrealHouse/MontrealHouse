const ISO_TIME_SEPARATOR = 'T';
const DATE_PARTS_LOCALE = 'en';
const DATE_PARTS_OPTIONS = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
};

const toIsoDate = date =>
  date ? date.toISOString().split(ISO_TIME_SEPARATOR)[0] : null;

const fromIsoDate = text => (text ? new Date(text) : null);

const getTodayIsoDate = timeZone => {
  const parts = new Intl.DateTimeFormat(DATE_PARTS_LOCALE, {
    ...DATE_PARTS_OPTIONS,
    timeZone,
  }).formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return `${year}-${month}-${day}`;
};

export { fromIsoDate, getTodayIsoDate, toIsoDate };
