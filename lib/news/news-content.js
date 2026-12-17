import 'server-only';

import { fromIsoDate } from '@/lib/helpers/iso-date';
import { locales } from '@/lib/i18n/locales';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { MediaField } from '@/lib/validation/media/media-field';
import { MediaType } from '@/lib/validation/media/media-type';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';
import { richTextBodySchema } from '@/lib/validation/rich-text/rich-text-body-schemas';
import { Prisma } from '@/prisma/generated/client';

const NO_MEDIA = [];

const toAccessibleTexts = texts =>
  Object.fromEntries(locales.map(({ code }) => [code, texts?.[code] ?? null]));

const toMediaItem = item => ({
  [MediaField.TYPE]: MediaType.IMAGE,
  [ImagePointerField.PUBLIC_ID]: item[ImagePointerField.PUBLIC_ID],
  [ImagePointerField.WIDTH]: item[ImagePointerField.WIDTH],
  [ImagePointerField.HEIGHT]: item[ImagePointerField.HEIGHT],
  [MediaField.ACCESSIBLE_TEXT]: toAccessibleTexts(
    item[MediaField.ACCESSIBLE_TEXT]
  ),
});

const toCanonicalBody = body => {
  const result = richTextBodySchema.safeParse(body);

  return result.success ? result.data : (body ?? null);
};

const hasTitle = row => Boolean(row?.[NewsTranslationField.TITLE]);

const toTranslationContent = row => ({
  [NewsTranslationField.TITLE]: row[NewsTranslationField.TITLE],
  [NewsTranslationField.BODY]: toCanonicalBody(row[NewsTranslationField.BODY]),
});

const toTranslationsContent = translations =>
  Object.fromEntries(
    locales
      .filter(({ code }) => hasTitle(translations[code]))
      .map(({ code }) => [code, toTranslationContent(translations[code])])
  );

const toNewsContent = content => ({
  [NewsField.TYPE_ID]: content[NewsField.TYPE_ID] ?? null,
  [NewsField.PUBLISHED_ON]: content[NewsField.PUBLISHED_ON] ?? null,
  [NewsField.MEDIA]: (content[NewsField.MEDIA] ?? NO_MEDIA).map(toMediaItem),
  [NewsField.TRANSLATIONS]: toTranslationsContent(
    content[NewsField.TRANSLATIONS]
  ),
});

const toNewsData = content => ({
  typeId: content[NewsField.TYPE_ID],
  publishedOn: fromIsoDate(content[NewsField.PUBLISHED_ON]),
});

const toNewsLists = content => ({
  [NewsField.MEDIA]: content[NewsField.MEDIA],
});

const toNewsTranslationData = ({
  [NewsTranslationField.BODY]: body,
  ...row
}) => ({
  ...row,
  [NewsTranslationField.BODY]: body ?? Prisma.DbNull,
});

export { toNewsContent, toNewsData, toNewsLists, toNewsTranslationData };
