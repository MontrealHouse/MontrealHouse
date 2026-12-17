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

const renderType = (row, translate) =>
  row.typeName ? (
    <span className="text-muted">{row.typeName}</span>
  ) : (
    <EmptyValue label={translate('noType')} />
  );

const renderDate = (row, { format, translate }) =>
  row.publishedOn ? (
    format.dateTime(row.publishedOn, DateTimeFormat.DATE)
  ) : (
    <EmptyValue label={translate('noDate')} />
  );

const renderLastPublished = (row, { format, translate }) =>
  row.publishedAt ? (
    format.dateTime(row.publishedAt, DateTimeFormat.DATE)
  ) : (
    <EmptyValue label={translate('neverPublished')} />
  );

const getNewsColumns = ({ format, translate, translateTable }) => [
  getTitleColumn({
    getHref: getAdminNewsPath,
    getText: row => row.title ?? translate('noTitle'),
    label: translate('columns.title'),
  }),
  {
    id: 'type',
    label: translate('columns.type'),
    render: row => renderType(row, translate),
  },
  {
    id: 'date',
    label: translate('columns.date'),
    className: 'whitespace-nowrap',
    render: row => renderDate(row, { format, translate }),
  },
  getTranslationsColumn({ translateTable }),
  getStatusColumn({ translateTable }),
  {
    id: 'lastPublished',
    label: translate('columns.lastPublished'),
    className: 'whitespace-nowrap',
    render: row => renderLastPublished(row, { format, translate }),
  },
  getLastSavedColumn({ format, translateTable }),
  getActionsColumn({
    render: row => <NewsRowActions news={row} />,
    translateTable,
  }),
];

export { getNewsColumns };
