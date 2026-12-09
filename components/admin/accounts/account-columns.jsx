import Link from 'next/link';

import { getAdminAccountPath } from '@/lib/admin/routes';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';
import { AdminRole } from '@/prisma/generated/enums';

const ROLE_LABEL_KEYS = {
  [AdminRole.SUPERADMIN]: 'roles.superadmin',
  [AdminRole.MARKETING]: 'roles.marketing',
};

const PENCIL_ICON = (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const getAccountColumns = ({ format, translate }) => [
  {
    id: 'email',
    label: translate('columns.email'),
    isRowHeader: true,
    render: account => (
      <Link
        href={getAdminAccountPath(account.id)}
        className="inline-flex items-center gap-1 whitespace-nowrap underline"
      >
        {account.email}
        {PENCIL_ICON}
      </Link>
    ),
  },
  {
    id: 'role',
    label: translate('columns.role'),
    render: account => translate(ROLE_LABEL_KEYS[account.role]),
  },
  {
    id: 'status',
    label: translate('columns.status'),
    render: account =>
      translate(account.isActive ? 'status.active' : 'status.inactive'),
  },
  {
    id: 'lastLogin',
    label: translate('columns.lastLogin'),
    className: 'whitespace-nowrap',
    render: account =>
      account.lastLoginAt
        ? format.dateTime(account.lastLoginAt, DateTimeFormat.DATE_TIME)
        : translate('neverSignedIn'),
  },
];

export { getAccountColumns };
