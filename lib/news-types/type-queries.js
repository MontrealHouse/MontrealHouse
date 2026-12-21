import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { getPageOfRows } from '@/lib/admin/page-window';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { toContainsFilter } from '@/lib/helpers/contains-filter';
import { defaultLocale } from '@/lib/i18n/locales';
import { countTypeUsage } from '@/lib/news-types/count-type-usage';
import { readTypePositions, TYPE_ORDER } from '@/lib/news-types/type-positions';
import { catalogTranslationPublishSchema } from '@/lib/validation/catalog/catalog-name-schemas';
import { findIncompleteLocales } from '@/lib/validation/publication-schemas';
import { ActiveFilter } from '@/lib/validation/table/filters/active-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import { UsageFilter } from '@/lib/validation/table/filters/usage-filter';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';

const ACTIVE_CONDITIONS = {
  [ActiveFilter.ACTIVE]: { isActive: true },
  [ActiveFilter.ARCHIVED]: { isActive: false },
};

const TRANSLATIONS_CHECKS = {
  [TranslationsFilter.COMPLETE]: row => row.missingLocales.length === 0,
  [TranslationsFilter.MISSING]: row => row.missingLocales.length > 0,
};

const USAGE_CHECKS = {
  [UsageFilter.USED]: row => row.usageCount > 0,
  [UsageFilter.UNUSED]: row => row.usageCount === 0,
};

const ROW_SELECT = {
  id: true,
  isActive: true,
  updatedAt: true,
  updatedBy: { select: { email: true } },
  translations: { select: { locale: true, name: true } },
};

const toSearchCondition = search =>
  search ? { translations: { some: { name: toContainsFilter(search) } } } : {};

const toWhere = query => ({
  ...toSearchCondition(query[TableQueryParam.SEARCH]),
  ...ACTIVE_CONDITIONS[query[TableFilterParam.ACTIVE]],
});

const toRowChecks = query =>
  [
    TRANSLATIONS_CHECKS[query[TableFilterParam.TRANSLATIONS]],
    USAGE_CHECKS[query[TableFilterParam.USAGE]],
  ].filter(Boolean);

const toRow = ({ translations, updatedBy, ...type }, usageCount) => {
  const translationsByLocale = toTranslationsByLocale(translations);

  return {
    ...type,
    title: translationsByLocale[defaultLocale]?.name ?? null,
    missingLocales: findIncompleteLocales(
      translationsByLocale,
      catalogTranslationPublishSchema
    ),
    usageCount,
    updatedByEmail: updatedBy?.email ?? null,
  };
};

const getTypeRows = async query => {
  await requireAdmin(Permission.MANAGE_NEWS_TYPES);

  const [types, positions] = await Promise.all([
    db.newsType.findMany({
      where: toWhere(query),
      orderBy: TYPE_ORDER,
      select: ROW_SELECT,
    }),
    readTypePositions(db),
  ]);
  const usageCounts = await countTypeUsage(
    db,
    types.map(({ id }) => id)
  );
  const rowChecks = toRowChecks(query);
  const rows = types
    .map(type => toRow(type, usageCounts.get(type.id)))
    .filter(row => rowChecks.every(check => check(row)));
  const { page, ...pageOfRows } = getPageOfRows(
    rows,
    query[TableQueryParam.PAGE]
  );

  return { ...pageOfRows, query: { ...query, page }, positions };
};

export { getTypeRows };
