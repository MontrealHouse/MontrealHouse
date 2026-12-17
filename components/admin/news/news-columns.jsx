import { NewsRowActions } from '@/components/admin/news/news-row-actions';
import { EmptyValue } from '@/components/admin/ui/table/empty-value';
import {
  getActionsColumn,
  getLastSavedColumn,
  getStatusColumn,
  getTitleColumn,
  getTranslationsColumn,
} from '@/components/admin/ui/table/shared-columns';
import { getAdminNewsPath } from '@/lib/admin/routes';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';

const renderType = (row, t) =>
  row.typeName ? (
    <span className="text-muted">{row.typeName}</span>
  ) : (
    <EmptyValue label={t('noType')} />
  );

const renderDate = (row, { format, t }) =>
  row.publishedOn ? (
    format.dateTime(row.publishedOn, DateTimeFormat.DATE)
  ) : (
    <EmptyValue label={t('noDate')} />
  );

const getNewsColumns = ({ format, t, tableT }) => [
  getTitleColumn({
    getHref: getAdminNewsPath,
    getText: row => row.title ?? t('noTitle'),
    label: t('columns.title'),
  }),
  {
    id: 'type',
    label: t('columns.type'),
    render: row => renderType(row, t),
  },
  {
    id: 'date',
    label: t('columns.date'),
    className: 'whitespace-nowrap',
    render: row => renderDate(row, { format, t }),
  },
  getTranslationsColumn({ tableT }),
  getStatusColumn({ tableT }),
  getLastSavedColumn({ format, tableT }),
  getActionsColumn({
    render: row => <NewsRowActions news={row} />,
    tableT,
  }),
];

export { getNewsColumns };
