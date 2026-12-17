import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { getPageWindow } from '@/lib/admin/page-window';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { toContainsFilter } from '@/lib/helpers/contains-filter';
import { defaultLocale, locales } from '@/lib/i18n/locales';
import { NewsTypeFilter } from '@/lib/validation/news/news-type-filter';
import { TableFilterParam } from '@/lib/validation/table/filters/table-filter-param';
import { TranslationsFilter } from '@/lib/validation/table/filters/translations-filter';
import { ROWS_PER_PAGE } from '@/lib/validation/table/table-query';
import { TableQueryParam } from '@/lib/validation/table/table-query-param';
import { Prisma } from '@/prisma/generated/client';

const ENABLED_LOCALE_CODES = locales
  .filter(({ isEnabled }) => isEnabled)
  .map(({ code }) => code);

const NEWS_ORDER = [
  {
    publishedOn: {
      sort: Prisma.SortOrder.desc,
      nulls: Prisma.NullsOrder.first,
    },
  },
  { createdAt: Prisma.SortOrder.desc },
  { id: Prisma.SortOrder.desc },
];

const ROW_SELECT = {
  id: true,
  version: true,
  status: true,
  publishedOn: true,
  updatedAt: true,
  updatedBy: { select: { email: true } },
  type: {
    select: {
      translations: {
        where: { locale: defaultLocale },
        select: { name: true },
      },
    },
  },
  translations: { select: { locale: true, title: true, body: true } },
};

const toCompleteLocaleCondition = locale => ({
  translations: {
    some: { locale, NOT: { body: { equals: Prisma.AnyNull } } },
  },
});

const COMPLETE_CONDITION = {
  AND: ENABLED_LOCALE_CODES.map(toCompleteLocaleCondition),
};

const TRANSLATIONS_CONDITIONS = {
  [TranslationsFilter.COMPLETE]: COMPLETE_CONDITION,
  [TranslationsFilter.MISSING]: { NOT: COMPLETE_CONDITION },
};

const toTypeCondition = type => {
  if (type === NewsTypeFilter.NONE) {
    return { typeId: null };
  }

  return type ? { typeId: type } : {};
};

const toSearchCondition = search =>
  search ? { translations: { some: { title: toContainsFilter(search) } } } : {};

const toWhere = query => ({
  AND: [
    toSearchCondition(query[TableQueryParam.SEARCH]),
    toTypeCondition(query[TableFilterParam.TYPE]),
    TRANSLATIONS_CONDITIONS[query[TableFilterParam.TRANSLATIONS]] ?? {},
  ],
});

const toTitle = translationsByLocale =>
  translationsByLocale[defaultLocale]?.title ??
  locales.map(({ code }) => translationsByLocale[code]?.title).find(Boolean) ??
  null;

const isLocaleComplete = row => Boolean(row?.title) && row.body !== null;

const toRow = ({ translations, type, updatedBy, ...news }) => {
  const translationsByLocale = toTranslationsByLocale(translations);

  return {
    ...news,
    title: toTitle(translationsByLocale),
    typeName: type?.translations[0]?.name ?? null,
    missingLocales: ENABLED_LOCALE_CODES.filter(
      code => !isLocaleComplete(translationsByLocale[code])
    ),
    updatedByEmail: updatedBy?.email ?? null,
  };
};

const getNewsRows = async query => {
  await requireAdmin(Permission.MANAGE_NEWS);

  const where = toWhere(query);
  const total = await db.news.count({ where });
  const { page, pageCount, skip } = getPageWindow(
    total,
    query[TableQueryParam.PAGE]
  );
  const news = await db.news.findMany({
    where,
    orderBy: NEWS_ORDER,
    skip,
    take: ROWS_PER_PAGE,
    select: ROW_SELECT,
  });

  return {
    rows: news.map(toRow),
    total,
    pageCount,
    query: { ...query, page },
  };
};

export { getNewsRows };
