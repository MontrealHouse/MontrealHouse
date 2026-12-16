import { AdminRole } from '@/prisma/generated/enums';

const { MARKETING, SUPERADMIN } = AdminRole;

const Permission = {
  VIEW_OVERVIEW: 'overview:view',
  MANAGE_NEWS: 'news:manage',
  UNPUBLISH_NEWS: 'news:unpublish',
  DELETE_NEWS: 'news:delete',
  MANAGE_NEWS_TYPES: 'news-types:manage',
  MANAGE_MEDIA: 'media:manage',
  MANAGE_LEADS: 'leads:manage',
  MANAGE_ACCOUNTS: 'accounts:manage',
  VIEW_DESIGN: 'design:view',
};

const PERMISSION_ROLES = {
  [Permission.VIEW_OVERVIEW]: [SUPERADMIN, MARKETING],
  [Permission.MANAGE_NEWS]: [SUPERADMIN, MARKETING],
  [Permission.UNPUBLISH_NEWS]: [SUPERADMIN, MARKETING],
  [Permission.DELETE_NEWS]: [SUPERADMIN, MARKETING],
  [Permission.MANAGE_NEWS_TYPES]: [SUPERADMIN, MARKETING],
  [Permission.MANAGE_MEDIA]: [SUPERADMIN, MARKETING],
  [Permission.MANAGE_LEADS]: [SUPERADMIN, MARKETING],
  [Permission.MANAGE_ACCOUNTS]: [SUPERADMIN],
  [Permission.VIEW_DESIGN]: [SUPERADMIN],
};

const hasPermission = (role, permission) =>
  PERMISSION_ROLES[permission]?.includes(role) ?? false;

export { hasPermission, Permission };
