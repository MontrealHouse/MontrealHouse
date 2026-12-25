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

const getTranslationsColumn = ({ translateTable }) => ({
  id: 'translations',
  label: translateTable('columns.translations'),
  render: row => <TranslationsBadge missingLocales={row.missingLocales} />,
});

const getStatusColumn = ({ translateTable }) => ({
  id: 'status',
  label: translateTable('columns.status'),
  render: row => <StatusBadge hasDraft={row.hasDraft} status={row.status} />,
});

const getLastSavedColumn = ({ format, translateTable }) => ({
  id: 'lastSaved',
  label: translateTable('columns.lastSaved'),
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

const getActionsColumn = ({ render, translateTable }) => ({
  id: 'actions',
  label: translateTable('columns.actions'),
  headerClassName: 'text-center',
  className: 'text-center',
  render,
});

const getPositionColumn = ({
  action,
  getItemName = toRowTitle,
  positions,
  translateTable,
}) => ({
  id: 'position',
  label: translateTable('columns.position'),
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
