const DateTimeFormat = {
  DATE: 'date',
  DATE_TIME: 'dateTime',
};

const DATE_TIME_FORMATS = {
  [DateTimeFormat.DATE]: { dateStyle: 'medium' },
  [DateTimeFormat.DATE_TIME]: { dateStyle: 'medium', timeStyle: 'short' },
};

export { DATE_TIME_FORMATS, DateTimeFormat };
