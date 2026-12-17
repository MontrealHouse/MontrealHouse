import { NewsTypeDeleteButton } from '@/components/admin/news-types/news-type-delete-button';
import {
  getActionsColumn,
  getLastSavedColumn,
  getPositionColumn,
  getTitleColumn,
  getTranslationsColumn,
} from '@/components/admin/ui/table/shared-columns';
import { getAdminNewsTypePath } from '@/lib/admin/routes';
import { moveTypeAction } from '@/lib/news-types/move-type-action';

const renderActive = (type, t) =>
  type.isActive ? (
    t('badges.active')
  ) : (
    <span className="text-muted">{t('badges.archived')}</span>
  );

const getNewsTypeColumns = ({ format, positions, tableT, t }) => [
  getTitleColumn({ getHref: getAdminNewsTypePath, label: t('columns.name') }),
  getTranslationsColumn({ tableT }),
  {
    id: 'items',
    label: t('columns.items'),
    render: type => type.usageCount,
  },
  {
    id: 'active',
    label: t('columns.active'),
    render: type => renderActive(type, t),
  },
  getLastSavedColumn({ format, tableT }),
  getPositionColumn({ action: moveTypeAction, positions, tableT }),
  getActionsColumn({
    render: type => <NewsTypeDeleteButton type={type} />,
    tableT,
  }),
];

export { getNewsTypeColumns };
