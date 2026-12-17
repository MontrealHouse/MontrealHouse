import 'server-only';

import { requireAdmin } from '@/lib/auth/guard';
import { hasPermission, Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { defaultLocale } from '@/lib/i18n/locales';
import { TYPE_ORDER } from '@/lib/news-types/type-positions';
import { PublishStatus } from '@/prisma/generated/enums';

const NO_NEWS = { total: 0, published: 0, drafts: 0 };

const STATUS_GROUP = {
  by: ['status'],
  _count: { _all: true },
};

const TYPE_STATUS_GROUP = {
  by: ['typeId', 'status'],
  where: { typeId: { not: null } },
  _count: { _all: true },
};

const TYPE_SELECT = {
  id: true,
  isActive: true,
  translations: {
    where: { locale: defaultLocale },
    select: { name: true },
  },
};

const addStatusCount = (counts, { status, _count }) => {
  const count = _count._all;
  const isPublished = status === PublishStatus.PUBLISHED;

  return {
    total: counts.total + count,
    published: counts.published + (isPublished ? count : 0),
    drafts: counts.drafts + (isPublished ? 0 : count),
  };
};

const toNewsCounts = groups => groups.reduce(addStatusCount, NO_NEWS);

const toCountsByType = groups => {
  const countsByType = new Map();

  for (const group of groups) {
    const current = countsByType.get(group.typeId) ?? NO_NEWS;

    countsByType.set(group.typeId, addStatusCount(current, group));
  }

  return countsByType;
};

const readTypeCounts = async () => {
  const [types, groups] = await Promise.all([
    db.newsType.findMany({ orderBy: TYPE_ORDER, select: TYPE_SELECT }),
    db.news.groupBy(TYPE_STATUS_GROUP),
  ]);
  const countsByType = toCountsByType(groups);

  return types
    .map(type => ({
      id: type.id,
      name: type.translations[0]?.name ?? null,
      isActive: type.isActive,
      ...(countsByType.get(type.id) ?? NO_NEWS),
    }))
    .filter(type => type.isActive || type.total > 0);
};

const readAccountCounts = async () => {
  const [total, active] = await Promise.all([
    db.adminUser.count(),
    db.adminUser.count({ where: { isActive: true } }),
  ]);

  return { total, active };
};

const getOverviewCounts = async () => {
  const session = await requireAdmin(Permission.VIEW_OVERVIEW);
  const { role } = session.user;
  const canSeeAccounts = hasPermission(role, Permission.MANAGE_ACCOUNTS);
  const canSeeTypes = hasPermission(role, Permission.VIEW_NEWS_BY_TYPE);
  const [newsGroups, accounts, types] = await Promise.all([
    db.news.groupBy(STATUS_GROUP),
    canSeeAccounts ? readAccountCounts() : null,
    canSeeTypes ? readTypeCounts() : null,
  ]);

  return { news: toNewsCounts(newsGroups), accounts, types };
};

export { getOverviewCounts };
