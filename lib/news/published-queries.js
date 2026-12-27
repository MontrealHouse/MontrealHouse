import 'server-only';

import { cache } from 'react';

import { db, Prisma } from '@/lib/db';
import { toIsoDate } from '@/lib/helpers/iso-date';
import { routing } from '@/lib/i18n/routing';
import { formatSiteDate } from '@/lib/i18n/site-date';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { NEWS_ORDER, NEWS_ORDER_OLDEST_FIRST } from '@/lib/news/news-order';
import { NewsTypeSlug } from '@/lib/news/news-type-slug';
import { richTextBodySchema } from '@/lib/validation/rich-text/rich-text-body-schemas';
import { PublishStatus } from '@/prisma/generated/enums';

const NO_BLOCKS = [];
const COVER_COUNT = 1;
const LATEST_NEWS_PAGE_SIZE = 10;
const TRANSLATION_LOCALES = {
  where: { locale: { in: routing.locales } },
  select: { locale: true },
};

const log = logger.child({ module: 'published-queries' });

const toPublishedWhere = locale => ({
  status: PublishStatus.PUBLISHED,
  translations: { some: { locale } },
});

const toMediaSelect = locale => ({
  orderBy: { order: Prisma.SortOrder.asc },
  select: {
    publicId: true,
    width: true,
    height: true,
    translations: { where: { locale }, select: { accessibleText: true } },
  },
});

const toCardSelect = locale => ({
  id: true,
  slug: true,
  publishedOn: true,
  createdAt: true,
  type: {
    select: {
      slug: true,
      translations: { where: { locale }, select: { name: true } },
    },
  },
  translations: { where: { locale }, select: { title: true } },
  media: { ...toMediaSelect(locale), take: COVER_COUNT },
});

const toDetailSelect = locale => ({
  ...toCardSelect(locale),
  firstPublishedAt: true,
  publishedAt: true,
  media: toMediaSelect(locale),
  translations: {
    where: { locale },
    select: { title: true, body: true },
  },
});

const toPhoto = ({ publicId, width, height, translations }, title) => ({
  image: { publicId, width, height },
  alt: translations[0]?.accessibleText ?? title,
});

const toCover = (item, title, type) => ({
  ...toPhoto(item, title),
  isWhole: type?.slug === NewsTypeSlug.OFFER,
});

const toNewsCard = (
  locale,
  { id, slug, publishedOn, createdAt, type, translations: [{ title }], media }
) => ({
  id,
  slug,
  publishedOn,
  dateLabel: formatSiteDate(publishedOn, locale),
  createdAt,
  typeName: type?.translations[0]?.name ?? null,
  title,
  cover: media[0] ? toCover(media[0], title, type) : null,
});

const toBlocks = (body, slug) => {
  const result = richTextBodySchema.safeParse(body ?? NO_BLOCKS);

  if (!result.success) {
    log.error(
      { event: LogEvent.NEWS_BODY_INVALID, slug },
      'published news body failed the text schema'
    );

    return NO_BLOCKS;
  }

  return result.data;
};

const toNewsDetail = (locale, news) => {
  const card = toNewsCard(locale, news);
  const [{ body }] = news.translations;
  const gallery = news.media
    .slice(COVER_COUNT)
    .map(item => toPhoto(item, card.title));

  return {
    ...card,
    publicationDate:
      toIsoDate(card.publishedOn) ?? news.firstPublishedAt?.toISOString(),
    publishedAt: news.publishedAt,
    gallery,
    blocks: toBlocks(body, card.slug),
  };
};

const loadPublishedNews = async (locale, slug) => {
  const news = await db.news.findFirst({
    where: { ...toPublishedWhere(locale), slug },
    select: toDetailSelect(locale),
  });

  return news ? toNewsDetail(locale, news) : null;
};

const getPublishedNews = cache(loadPublishedNews);

const toNeighbourWhere = (operator, { publishedOn, createdAt, id }) => ({
  OR: [
    { publishedOn: { [operator]: publishedOn } },
    { publishedOn, createdAt: { [operator]: createdAt } },
    { publishedOn, createdAt, id: { [operator]: id } },
  ],
});

const findNeighbour = async (locale, where, orderBy) => {
  const news = await db.news.findFirst({
    where: { AND: [toPublishedWhere(locale), where] },
    orderBy,
    select: toCardSelect(locale),
  });

  return news ? toNewsCard(locale, news) : null;
};

const getNeighbourNews = async (locale, news) => {
  const [newer, older] = await Promise.all([
    findNeighbour(
      locale,
      toNeighbourWhere('gt', news),
      NEWS_ORDER_OLDEST_FIRST
    ),
    findNeighbour(locale, toNeighbourWhere('lt', news), NEWS_ORDER),
  ]);

  return { newer, older };
};

const toLatestWhere = (locale, after) =>
  after
    ? { AND: [toPublishedWhere(locale), toNeighbourWhere('lt', after)] }
    : toPublishedWhere(locale);

const getLatestPublishedNews = async (locale, after = null) => {
  const news = await db.news.findMany({
    where: toLatestWhere(locale, after),
    orderBy: NEWS_ORDER,
    take: LATEST_NEWS_PAGE_SIZE + 1,
    select: toCardSelect(locale),
  });

  return {
    news: news
      .slice(0, LATEST_NEWS_PAGE_SIZE)
      .map(item => toNewsCard(locale, item)),
    hasMore: news.length > LATEST_NEWS_PAGE_SIZE,
  };
};

const toAvailableLocales = translations =>
  routing.locales.filter(locale =>
    translations.some(row => row.locale === locale)
  );

const getPublishedNewsLocales = async slug => {
  const news = await db.news.findFirst({
    where: { slug, status: PublishStatus.PUBLISHED },
    select: { translations: TRANSLATION_LOCALES },
  });

  return toAvailableLocales(news?.translations ?? []);
};

const getPublishedNewsSitemapItems = async () => {
  const news = await db.news.findMany({
    where: {
      status: PublishStatus.PUBLISHED,
      slug: { not: null },
      translations: { some: TRANSLATION_LOCALES.where },
    },
    orderBy: { slug: Prisma.SortOrder.asc },
    select: {
      slug: true,
      publishedOn: true,
      publishedAt: true,
      translations: TRANSLATION_LOCALES,
    },
  });

  return news.map(({ slug, publishedOn, publishedAt, translations }) => ({
    slug,
    lastModified: publishedAt ?? publishedOn ?? undefined,
    locales: toAvailableLocales(translations),
  }));
};

export {
  getLatestPublishedNews,
  getNeighbourNews,
  getPublishedNews,
  getPublishedNewsLocales,
  getPublishedNewsSitemapItems,
};
