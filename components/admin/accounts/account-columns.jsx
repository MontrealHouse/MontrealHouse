import { getTitleColumn } from '@/components/admin/ui/table/shared-columns';
import { Badge } from '@/components/ui/badge/badge';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { ROLE_LABEL_KEYS } from '@/lib/admin/role-label-keys';
import { getAdminAccountPath } from '@/lib/admin/routes';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';

const getAccountColumns = ({ format, translate }) => [
  getTitleColumn({
    getHref: getAdminAccountPath,
    getText: account => account.email,
    label: translate('columns.email'),
  }),
  {
    id: 'role',
    label: translate('columns.role'),
    render: account => translate(ROLE_LABEL_KEYS[account.role]),
  },
  {
    id: 'status',
    label: translate('columns.status'),
    render: account => {
      const statusVariant = account.isActive
        ? BadgeVariant.BRAND
        : BadgeVariant.NEUTRAL;

      return (
        <Badge variant={statusVariant}>
          {translate(account.isActive ? 'status.active' : 'status.inactive')}
        </Badge>
      );
    },
  },
  {
    id: 'lastLogin',
    label: translate('columns.lastLogin'),
    className: 'whitespace-nowrap',
    render: account =>
      account.lastLoginAt
        ? format.dateTime(account.lastLoginAt, DateTimeFormat.DATE)
        : translate('neverSignedIn'),
  },
];

export { getAccountColumns };
