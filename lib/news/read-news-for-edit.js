import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { db } from '@/lib/db';
import { toIsoDate } from '@/lib/helpers/iso-date';
import { toNewsContent } from '@/lib/news/news-content';
import { toNewsFormValues } from '@/lib/news/news-form-values';
import { MediaField } from '@/lib/validation/media/media-field';
import { NewsField } from '@/lib/validation/news/news-field';
import { Prisma } from '@/prisma/generated/client';

const EDIT_SELECT = {
  id: true,
  status: true,
  version: true,
  typeId: true,
  publishedOn: true,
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

const toNewsForEdit = ({
  typeId,
  publishedOn,
  translations,
  media,
  createdBy,
  updatedBy,
  ...news
}) => {
  const content = toNewsContent({
    [NewsField.TYPE_ID]: typeId,
    [NewsField.PUBLISHED_ON]: toIsoDate(publishedOn),
    [NewsField.MEDIA]: media.map(toSavedMediaItem),
    [NewsField.TRANSLATIONS]: toTranslationsByLocale(translations),
  });

  return {
    ...news,
    content,
    formValue: toNewsFormValues(content),
    createdByEmail: createdBy?.email ?? null,
    updatedByEmail: updatedBy?.email ?? null,
  };
};

const readNewsForEdit = async (client, id) => {
  const news = await client.news.findUnique({
    where: { id },
    select: EDIT_SELECT,
  });

  return news ? toNewsForEdit(news) : null;
};

const getNewsForEdit = async id => {
  await requireAdmin(Permission.MANAGE_NEWS);

  return readNewsForEdit(db, id);
};

export { getNewsForEdit, readNewsForEdit };
