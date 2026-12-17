import { DateTimeFormat } from '@/lib/i18n/date-time-format';

const getSavedDates = ({ format, record, translate }) => [
  {
    key: 'created',
    label: translate('panel.created'),
    value: format.dateTime(record.createdAt, DateTimeFormat.DATE),
    by: record.createdByEmail,
  },
  {
    key: 'lastSaved',
    label: translate('panel.lastSaved'),
    value: format.dateTime(record.updatedAt, DateTimeFormat.DATE),
    by: record.updatedByEmail,
  },
];

export { getSavedDates };
