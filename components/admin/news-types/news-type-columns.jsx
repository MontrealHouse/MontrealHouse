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

const renderActive = (type, translate) =>
  type.isActive ? (
    translate('badges.active')
  ) : (
    <span className="text-muted">{translate('badges.archived')}</span>
  );

const getNewsTypeColumns = ({
  format,
  positions,
  translateTable,
  translate,
}) => [
  getTitleColumn({
    getHref: getAdminNewsTypePath,
    label: translate('columns.name'),
  }),
  getTranslationsColumn({ translateTable }),
  {
    id: 'items',
    label: translate('columns.items'),
    render: type => type.usageCount,
  },
  {
    id: 'active',
    label: translate('columns.active'),
    render: type => renderActive(type, translate),
  },
  getLastSavedColumn({ format, translateTable }),
  getPositionColumn({ action: moveTypeAction, positions, translateTable }),
  getActionsColumn({
    render: type => <NewsTypeDeleteButton type={type} />,
    translateTable,
  }),
];

export { getNewsTypeColumns };
