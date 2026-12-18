import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db, Prisma } from '@/lib/db';
import { toIsoDate } from '@/lib/helpers/iso-date';
import { isLastPublished } from '@/lib/news/last-published';
import { toNewsContent } from '@/lib/news/news-content';
import { toNewsFormValues } from '@/lib/news/news-form-values';
import { MediaField } from '@/lib/validation/media/media-field';
import { NewsField } from '@/lib/validation/news/news-field';

const EDIT_SELECT = {
  id: true,
  slug: true,
  status: true,
  version: true,
  typeId: true,
  publishedOn: true,
  draft: true,
  firstPublishedAt: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  createdBy: { select: { email: true } },
  updatedBy: { select: { email: true } },
  translations: { select: { locale: true, title: true, body: true } },
  media: {
    orderBy: { order: Prisma.SortOrder.asc },
    select: {
      publicId: true,
      width: true,
      height: true,
      translations: { select: { locale: true, accessibleText: true } },
    },
  },
};

const toAccessibleTexts = translations =>
  Object.fromEntries(
    translations.map(({ locale, accessibleText }) => [locale, accessibleText])
  );

const toSavedMediaItem = ({ translations, ...pointer }) => ({
  ...pointer,
  [MediaField.ACCESSIBLE_TEXT]: toAccessibleTexts(translations),
});

const toLiveContent = ({ typeId, publishedOn, translations, media }) =>
  toNewsContent({
    [NewsField.TYPE_ID]: typeId,
    [NewsField.PUBLISHED_ON]: toIsoDate(publishedOn),
    [NewsField.MEDIA]: media.map(toSavedMediaItem),
    [NewsField.TRANSLATIONS]: toTranslationsByLocale(translations),
  });

const toDraftContent = draft => (draft ? toNewsContent(draft) : null);

const toRecordFields = ({
  typeId,
  publishedOn,
  translations,
  media,
  draft,
  createdBy,
  updatedBy,
  ...fields
}) => fields;

const readNews = (client, id) =>
  client.news.findUnique({ where: { id }, select: EDIT_SELECT });

const readNewsForEdit = async (client, id) => {
  const news = await readNews(client, id);

  if (!news) {
    return null;
  }

  const content = toDraftContent(news.draft) ?? toLiveContent(news);

  return {
    ...toRecordFields(news),
    content,
    formValue: toNewsFormValues(content),
    hasDraft: news.draft !== null,
    isLastPublished: await isLastPublished(client, news),
    createdByEmail: news.createdBy?.email ?? null,
    updatedByEmail: news.updatedBy?.email ?? null,
  };
};

const readNewsForUpdate = async (client, id) => {
  const news = await readNews(client, id);

  if (!news) {
    return null;
  }

  const liveContent = toLiveContent(news);
  const draftContent = toDraftContent(news.draft);

  return {
    ...toRecordFields(news),
    liveContent,
    draftContent,
    content: draftContent ?? liveContent,
  };
};

const getNewsForEdit = async id => {
  await requireAdmin(Permission.MANAGE_NEWS);

  return readNewsForEdit(db, id);
};

export { getNewsForEdit, readNewsForEdit, readNewsForUpdate };
