import 'server-only';

import { cache } from 'react';

import { db, Prisma } from '@/lib/db';
import { LogEvent } from '@/lib/logging/log-event';
import { logger } from '@/lib/logging/logger';
import { NEWS_ORDER, NEWS_ORDER_OLDEST_FIRST } from '@/lib/news/news-order';
import { richTextBodySchema } from '@/lib/validation/rich-text/rich-text-body-schemas';
import { PublishStatus } from '@/prisma/generated/enums';

const NO_BLOCKS = [];
const COVER_COUNT = 1;
const LATEST_NEWS_PAGE_SIZE = 10;

const log = logger.child({ module: 'published-news' });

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
    select: { translations: { where: { locale }, select: { name: true } } },
  },
  translations: { where: { locale }, select: { title: true } },
  media: { ...toMediaSelect(locale), take: COVER_COUNT },
});

const toDetailSelect = locale => ({
  ...toCardSelect(locale),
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

const toNewsCard = ({
  id,
  slug,
  publishedOn,
  createdAt,
  type,
  translations: [{ title }],
  media,
}) => ({
  id,
  slug,
  publishedOn,
  createdAt,
  typeName: type?.translations[0]?.name ?? null,
  title,
  cover: media[0] ? toPhoto(media[0], title) : null,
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

const toNewsDetail = news => {
  const card = toNewsCard(news);
  const [{ body }] = news.translations;
  const [cover = null, ...gallery] = news.media.map(item =>
    toPhoto(item, card.title)
  );

  return { ...card, cover, gallery, blocks: toBlocks(body, card.slug) };
};

const loadPublishedNews = async (locale, slug) => {
  const news = await db.news.findFirst({
    where: { ...toPublishedWhere(locale), slug },
    select: toDetailSelect(locale),
  });

  return news ? toNewsDetail(news) : null;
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

  return news ? toNewsCard(news) : null;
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
    news: news.slice(0, LATEST_NEWS_PAGE_SIZE).map(toNewsCard),
    hasMore: news.length > LATEST_NEWS_PAGE_SIZE,
  };
};

export { getLatestPublishedNews, getNeighbourNews, getPublishedNews };
