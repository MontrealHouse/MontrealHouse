import 'server-only';

import { revalidatePath } from 'next/cache';

import { AuditEntity } from '@/lib/admin/audit-entity';
import { findFreeSlug } from '@/lib/admin/free-slug';
import { getNextOrder } from '@/lib/admin/next-order';
import {
  ADMIN_NEWS_TYPES_PATH,
  getAdminNewsTypePath,
} from '@/lib/admin/routes';
import { toSlug } from '@/lib/helpers/slug';
import { slugSourceLocale } from '@/lib/i18n/locales';
import { readTypeForEdit } from '@/lib/news-types/read-type-for-edit';
import { refuseTakenTypeNames } from '@/lib/news-types/refuse-taken-type-names';
import { revalidatePublicNewsPaths } from '@/lib/news/revalidate-public-news-paths';

const MODEL = 'newsType';
const FALLBACK_SLUG = 'type';
const NEW_TYPE_DATA = { isActive: true };

const toNameTranslations = names =>
  Object.fromEntries(
    Object.entries(names)
      .filter(([, name]) => name)
      .map(([locale, name]) => [locale, { name }])
  );

const toTypeSlug = names =>
  [names[slugSourceLocale], ...Object.values(names)]
    .filter(Boolean)
    .map(toSlug)
    .find(Boolean) ?? FALLBACK_SLUG;

const prepareTypeCreate = async (transaction, { names }) => {
  const refusal = await refuseTakenTypeNames(transaction, { names });

  if (refusal) {
    return refusal;
  }

  return {
    slug: await findFreeSlug(transaction, MODEL, toTypeSlug(names)),
    order: await getNextOrder(transaction, MODEL),
  };
};

const NEWS_TYPE_ENTITY = {
  model: MODEL,
  auditEntity: AuditEntity.NEWS_TYPE,
  adminPath: ADMIN_NEWS_TYPES_PATH,
  translationRows: {
    model: 'newsTypeTranslation',
    parentKey: 'typeId',
    uniqueKey: 'typeId_locale',
  },
  getPathAfterCreate: () => ADMIN_NEWS_TYPES_PATH,
  toData: () => NEW_TYPE_DATA,
  toTranslations: ({ names }) => toNameTranslations(names),
  prepareCreate: prepareTypeCreate,
  readForEdit: readTypeForEdit,
  revalidatePaths: id => revalidatePath(getAdminNewsTypePath(id)),
  revalidatePublicPaths: revalidatePublicNewsPaths,
};

export { NEWS_TYPE_ENTITY, toNameTranslations };
