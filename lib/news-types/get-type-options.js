import 'server-only';

import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { defaultLocale } from '@/lib/i18n/locales';
import { TYPE_ORDER } from '@/lib/news-types/type-positions';

const OPTION_SELECT = {
  id: true,
  translations: { where: { locale: defaultLocale }, select: { name: true } },
};

const toTypeOption = ({ id, translations }) => ({
  value: id,
  label: translations[0]?.name ?? id,
});

const getTypeOptions = async () => {
  await requireAdmin(Permission.MANAGE_NEWS);

  const types = await db.newsType.findMany({
    orderBy: TYPE_ORDER,
    select: OPTION_SELECT,
  });

  return types.map(toTypeOption);
};

export { getTypeOptions };
