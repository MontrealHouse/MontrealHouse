import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { toLookupKey } from '@/lib/helpers/lookup-key';
import { locales } from '@/lib/i18n/locales';

const EDIT_SELECT = {
  id: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
  createdBy: { select: { email: true } },
  updatedBy: { select: { email: true } },
  translations: { select: { locale: true, name: true } },
};

const toNames = translations => {
  const byLocale = toTranslationsByLocale(translations);

  return Object.fromEntries(
    locales.map(({ code }) => [code, byLocale[code]?.name ?? ''])
  );
};

const toSignature = ({ isActive, names }) =>
  toLookupKey(JSON.stringify({ isActive, names }));

const toTypeForEdit = ({ translations, createdBy, updatedBy, ...type }) => {
  const names = toNames(translations);

  return {
    ...type,
    names,
    signature: toSignature({ isActive: type.isActive, names }),
    createdByEmail: createdBy?.email ?? null,
    updatedByEmail: updatedBy?.email ?? null,
  };
};

const readTypeForEdit = async (client, id) => {
  const type = await client.newsType.findUnique({
    where: { id },
    select: EDIT_SELECT,
  });

  return type ? toTypeForEdit(type) : null;
};

const getTypeForEdit = async id => {
  await requireAdmin(Permission.MANAGE_NEWS_TYPES);

  return readTypeForEdit(db, id);
};

export { getTypeForEdit, readTypeForEdit };
