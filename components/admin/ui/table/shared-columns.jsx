import Link from 'next/link';

import { PositionControl } from '@/components/admin/ui/position/position-control';
import { StatusBadge } from '@/components/admin/ui/status-badge';
import { TranslationsBadge } from '@/components/admin/ui/table/translations-badge';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';

const toRowTitle = row => row.title;

const renderTitle = ({ href, text }) => (
  <Link
    href={href}
    className="inline-flex items-center gap-layout-8 text-functional text-foreground transition-colors duration-control ease-smooth hover:text-primary"
  >
    <span title={text} className="line-clamp-2 wrap-anywhere">
      {text}
    </span>
    <AdminIcon
      name={AdminIconName.PENCIL}
      size={IconSize.SIZE_14}
      className="shrink-0"
    />
  </Link>
);

const getTitleColumn = ({ getHref, getText = toRowTitle, label }) => ({
  id: 'title',
  label,
  isRowHeader: true,
  render: row => renderTitle({ href: getHref(row.id), text: getText(row) }),
});

const getTranslationsColumn = ({ tableT }) => ({
  id: 'translations',
  label: tableT('columns.translations'),
  render: row => <TranslationsBadge missingLocales={row.missingLocales} />,
});

const getStatusColumn = ({ tableT }) => ({
  id: 'status',
  label: tableT('columns.status'),
  render: row => <StatusBadge status={row.status} />,
});

const getLastSavedColumn = ({ format, tableT }) => ({
  id: 'lastSaved',
  label: tableT('columns.lastSaved'),
  className: 'whitespace-nowrap',
  render: row => (
    <div className="flex flex-col">
      <span>{format.dateTime(row.updatedAt, DateTimeFormat.DATE)}</span>
      {row.updatedByEmail ? (
        <span className="text-fine text-muted">{row.updatedByEmail}</span>
      ) : null}
    </div>
  ),
});

const getActionsColumn = ({ render, tableT }) => ({
  id: 'actions',
  label: <span className="sr-only">{tableT('columns.actions')}</span>,
  render,
});

const getPositionColumn = ({
  action,
  getItemName = toRowTitle,
  positions,
  tableT,
}) => ({
  id: 'position',
  label: tableT('columns.position'),
  render: row => (
    <PositionControl
      action={action}
      count={positions.count}
      id={row.id}
      itemName={getItemName(row)}
      orderSignature={positions.orderSignature}
      position={positions.positionById.get(row.id)}
    />
  ),
});

export {
  getActionsColumn,
  getLastSavedColumn,
  getPositionColumn,
  getStatusColumn,
  getTitleColumn,
  getTranslationsColumn,
};
