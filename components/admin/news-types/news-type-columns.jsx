import Link from 'next/link';

import { NewsTypeDeleteButton } from '@/components/admin/news-types/news-type-delete-button';
import { PositionControl } from '@/components/admin/ui/position/position-control';
import { TranslationsBadge } from '@/components/admin/ui/table/translations-badge';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { getAdminNewsTypePath } from '@/lib/admin/routes';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';
import { moveTypeAction } from '@/lib/news-types/move-type-action';

const getNewsTypeColumns = ({ format, positions, tableT, t }) => [
  {
    id: 'name',
    label: t('columns.name'),
    isRowHeader: true,
    render: type => (
      <Link
        href={getAdminNewsTypePath(type.id)}
        className="inline-flex items-center gap-layout-8 text-functional text-foreground transition-colors duration-control ease-smooth hover:text-primary"
      >
        {type.title}
        <AdminIcon name={AdminIconName.PENCIL} size={IconSize.SIZE_14} />
      </Link>
    ),
  },
  {
    id: 'translations',
    label: tableT('columns.translations'),
    render: type => <TranslationsBadge missingLocales={type.missingLocales} />,
  },
  {
    id: 'items',
    label: t('columns.items'),
    render: type => type.usageCount,
  },
  {
    id: 'active',
    label: t('columns.active'),
    render: type =>
      type.isActive ? (
        t('badges.active')
      ) : (
        <span className="text-muted">{t('badges.archived')}</span>
      ),
  },
  {
    id: 'saved',
    label: tableT('columns.lastSaved'),
    className: 'whitespace-nowrap',
    render: type => (
      <div className="flex flex-col">
        <span>{format.dateTime(type.updatedAt, DateTimeFormat.DATE)}</span>
        {type.updatedByEmail ? (
          <span className="text-fine text-muted">{type.updatedByEmail}</span>
        ) : null}
      </div>
    ),
  },
  {
    id: 'position',
    label: tableT('columns.position'),
    render: type => (
      <PositionControl
        action={moveTypeAction}
        count={positions.count}
        id={type.id}
        itemName={type.title}
        orderSignature={positions.orderSignature}
        position={positions.positionById.get(type.id)}
      />
    ),
  },
  {
    id: 'actions',
    label: <span className="sr-only">{tableT('columns.actions')}</span>,
    render: type => <NewsTypeDeleteButton type={type} />,
  },
];

export { getNewsTypeColumns };
