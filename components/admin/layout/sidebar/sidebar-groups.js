import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import {
  ADMIN_ACCOUNTS_PATH,
  ADMIN_DESIGN_PATH,
  ADMIN_NEW_NEWS_PATH,
  ADMIN_NEWS_PATH,
  ADMIN_NEWS_TYPES_PATH,
  ADMIN_ROOT,
} from '@/lib/admin/routes';
import { Permission } from '@/lib/auth/permissions';

const SIDEBAR_GROUPS = [
  {
    id: 'overview',
    links: [
      {
        href: ADMIN_ROOT,
        icon: AdminIconName.DASHBOARD,
        labelKey: 'overview',
        permission: Permission.VIEW_OVERVIEW,
      },
    ],
  },
  {
    id: 'news',
    labelKey: 'groups.news',
    links: [
      {
        href: ADMIN_NEWS_PATH,
        icon: AdminIconName.NEWSPAPER,
        labelKey: 'allNews',
        permission: Permission.MANAGE_NEWS,
      },
      {
        href: ADMIN_NEW_NEWS_PATH,
        icon: AdminIconName.PLUS,
        labelKey: 'newNews',
        permission: Permission.MANAGE_NEWS,
      },
      {
        href: ADMIN_NEWS_TYPES_PATH,
        icon: AdminIconName.TAGS,
        labelKey: 'newsTypes',
        permission: Permission.MANAGE_NEWS_TYPES,
      },
    ],
  },
  {
    id: 'system',
    labelKey: 'groups.system',
    links: [
      {
        href: ADMIN_ACCOUNTS_PATH,
        icon: AdminIconName.USERS,
        labelKey: 'accounts',
        permission: Permission.MANAGE_ACCOUNTS,
      },
      {
        href: ADMIN_DESIGN_PATH,
        icon: AdminIconName.PALETTE,
        labelKey: 'design',
        permission: Permission.VIEW_DESIGN,
      },
    ],
  },
];

const SIDEBAR_HREFS = SIDEBAR_GROUPS.flatMap(({ links }) =>
  links.map(({ href }) => href)
);

const isWithinPath = (pathname, href) =>
  pathname === href || (href !== ADMIN_ROOT && pathname.startsWith(`${href}/`));

const getCurrentSidebarHref = pathname =>
  SIDEBAR_HREFS.filter(href => isWithinPath(pathname, href))
    .toSorted((first, second) => second.length - first.length)
    .at(0);

export { getCurrentSidebarHref, SIDEBAR_GROUPS };
