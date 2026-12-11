import { z } from 'zod';

import { locales } from '@/lib/i18n/locales';
import { IMAGE_FOLDERS } from '@/lib/media/upload-folder';
import {
  MAX_ALT_TEXT_LENGTH,
  MAX_TITLE_LENGTH,
} from '@/lib/validation/character-limits';
import { createFolderImagePointerShape } from '@/lib/validation/media/image-pointer';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { MediaField } from '@/lib/validation/media/media-field';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';
import { MediaType } from '@/lib/validation/media/media-type';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';
import { requiredToPublishTextSchema } from '@/lib/validation/publication';

const NewsErrorMessageKey = {
  TITLE_TOO_LONG: 'fields.titleTooLong',
  ALT_TOO_LONG: 'fields.altTooLong',
  IMAGE_DUPLICATE: 'fields.imageDuplicate',
  MEDIA_LIMIT_EXCEEDED: 'fields.mediaLimitExceeded',
};

const EMPTY_ROW = {};
const NO_MEDIA = [];

const optionalTextSchema = z
  .string()
  .trim()
  .nullish()
  .transform(value => value || null);

const createLimitedTextSchema = (maxLength, errorKey) =>
  optionalTextSchema.refine(text => text === null || text.length <= maxLength, {
    error: errorKey,
  });

const toLocaleShape = schema =>
  Object.fromEntries(locales.map(({ code }) => [code, schema]));

const newsTranslationSchema = z
  .object({
    [NewsTranslationField.TITLE]: createLimitedTextSchema(
      MAX_TITLE_LENGTH,
      NewsErrorMessageKey.TITLE_TOO_LONG
    ),
  })
  .prefault(EMPTY_ROW);

const newsTranslationPublishSchema = z.object({
  [NewsTranslationField.TITLE]: requiredToPublishTextSchema,
});

const accessibleTextSchema = z
  .object(
    toLocaleShape(
      createLimitedTextSchema(
        MAX_ALT_TEXT_LENGTH,
        NewsErrorMessageKey.ALT_TOO_LONG
      )
    )
  )
  .prefault(EMPTY_ROW);

const imageItemSchema = z.object({
  [MediaField.TYPE]: z.literal(MediaType.IMAGE),
  ...createFolderImagePointerShape(IMAGE_FOLDERS),
  [MediaField.ACCESSIBLE_TEXT]: accessibleTextSchema,
});

const refuseDuplicates = (items, context) => {
  const seenPublicIds = new Set();

  items.forEach((item, index) => {
    const publicId = item[ImagePointerField.PUBLIC_ID];

    if (seenPublicIds.has(publicId)) {
      context.addIssue({
        code: 'custom',
        message: NewsErrorMessageKey.IMAGE_DUPLICATE,
        path: [index, ImagePointerField.PUBLIC_ID],
      });
    }

    seenPublicIds.add(publicId);
  });
};

const newsMediaSchema = z
  .array(imageItemSchema)
  .max(MAX_NEWS_MEDIA_ITEMS, {
    error: NewsErrorMessageKey.MEDIA_LIMIT_EXCEEDED,
  })
  .superRefine(refuseDuplicates)
  .prefault(NO_MEDIA);

const newsFormSchema = z.object({
  [NewsField.TRANSLATIONS]: z
    .object(toLocaleShape(newsTranslationSchema))
    .prefault(EMPTY_ROW),
  [NewsField.MEDIA]: newsMediaSchema,
});

export { newsFormSchema, newsTranslationPublishSchema };
