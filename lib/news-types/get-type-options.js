import 'server-only';

import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { defaultLocale } from '@/lib/i18n/locales';
import { TYPE_ORDER } from '@/lib/news-types/type-positions';

const ALL_TYPES = {};
const ACTIVE_TYPES = { isActive: true };

const OPTION_SELECT = {
  id: true,
  isActive: true,
  translations: { where: { locale: defaultLocale }, select: { name: true } },
};

const toTypeOption = ({ id, isActive, translations }) => ({
  value: id,
  label: translations[0]?.name ?? id,
  isActive,
});

const toFormTypesWhere = keptTypeId =>
  keptTypeId ? { OR: [ACTIVE_TYPES, { id: keptTypeId }] } : ACTIVE_TYPES;

const readTypeOptions = async where => {
  await requireAdmin(Permission.MANAGE_NEWS);

  const types = await db.newsType.findMany({
    where,
    orderBy: TYPE_ORDER,
    select: OPTION_SELECT,
  });

  return types.map(toTypeOption);
};

const getTypeOptions = () => readTypeOptions(ALL_TYPES);

const getFormTypeOptions = keptTypeId =>
  readTypeOptions(toFormTypesWhere(keptTypeId));

export { getFormTypeOptions, getTypeOptions };
