import { z } from 'zod';

import { toSlug } from '@/lib/helpers/slug';
import {
  defaultLocale,
  enabledLocaleCodes,
  locales,
  slugSourceLocale,
} from '@/lib/i18n/locales';
import { IMAGE_FOLDERS } from '@/lib/media/upload-folder';
import {
  MAX_ALT_TEXT_LENGTH,
  MAX_TITLE_LENGTH,
} from '@/lib/validation/character-limits';
import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { createFolderImagePointerShape } from '@/lib/validation/media/image-pointer-schemas';
import { MediaField } from '@/lib/validation/media/media-field';
import { MAX_NEWS_MEDIA_ITEMS } from '@/lib/validation/media/media-limits';
import { MediaType } from '@/lib/validation/media/media-type';
import { idSchema, versionSchema } from '@/lib/validation/mutation-schemas';
import { NewsErrorKey } from '@/lib/validation/news/news-error-key';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';
import { requiredToPublishTextSchema } from '@/lib/validation/publication-schemas';
import {
  richTextBodyFormSchema,
  richTextBodyPublishSchema,
} from '@/lib/validation/rich-text/rich-text-body-schemas';

const FORM_INVALID_ERROR = { error: NewsErrorKey.FORM_INVALID };
const IMAGE_INVALID_ERROR = { error: NewsErrorKey.IMAGE_INVALID };

const EMPTY_ROW = {};
const NO_MEDIA = [];
const MIN_PUBLISHED_MEDIA = 1;

const optionalTextSchema = z
  .string(FORM_INVALID_ERROR)
  .trim()
  .nullish()
  .transform(value => value || null);

const createLimitedTextSchema = (maxLength, errorKey) =>
  optionalTextSchema.refine(text => text === null || text.length <= maxLength, {
    error: errorKey,
  });

const toLocaleShape = schema =>
  Object.fromEntries(locales.map(({ code }) => [code, schema]));

const toNullable = schema => schema.nullish().transform(value => value ?? null);

const refuseMissingTitle = (row, context) => {
  if (row[NewsTranslationField.TITLE] === null) {
    context.addIssue({
      code: 'custom',
      message: NewsErrorKey.TITLE_REQUIRED,
      path: [NewsTranslationField.TITLE],
    });
  }
};

const refuseBodyWithoutTitle = (row, context) => {
  const hasBody = row[NewsTranslationField.BODY] !== null;
  const hasTitle = row[NewsTranslationField.TITLE] !== null;

  if (hasBody && !hasTitle) {
    context.addIssue({
      code: 'custom',
      message: NewsErrorKey.TITLE_REQUIRED_WITH_BODY,
      path: [NewsTranslationField.TITLE],
    });
  }
};

const newsTranslationRowSchema = z.object(
  {
    [NewsTranslationField.TITLE]: createLimitedTextSchema(
      MAX_TITLE_LENGTH,
      NewsErrorKey.TITLE_TOO_LONG
    ),
    [NewsTranslationField.BODY]: richTextBodyFormSchema,
  },
  FORM_INVALID_ERROR
);

const defaultLocaleTranslationSchema = newsTranslationRowSchema
  .superRefine(refuseMissingTitle)
  .prefault(EMPTY_ROW);

const otherLocaleTranslationSchema = newsTranslationRowSchema
  .superRefine(refuseBodyWithoutTitle)
  .prefault(EMPTY_ROW);

const newsTranslationsShape = Object.fromEntries(
  locales.map(({ code }) => [
    code,
    code === defaultLocale
      ? defaultLocaleTranslationSchema
      : otherLocaleTranslationSchema,
  ])
);

const newsTranslationPublishSchema = z.object({
  [NewsTranslationField.TITLE]: requiredToPublishTextSchema,
  [NewsTranslationField.BODY]: richTextBodyPublishSchema,
});

const refuseTitleWithoutAddress = (translations, context) => {
  const title = translations[slugSourceLocale]?.[NewsTranslationField.TITLE];

  if (title && toSlug(title) === '') {
    context.addIssue({
      code: 'custom',
      message: NewsErrorKey.TITLE_GIVES_NO_ADDRESS,
      path: [slugSourceLocale, NewsTranslationField.TITLE],
    });
  }
};

const newsPublishSchema = z.object({
  [NewsField.TYPE_ID]: z.uuid({ error: NewsErrorKey.TYPE_REQUIRED_TO_PUBLISH }),
  [NewsField.PUBLISHED_ON]: z.iso.date({
    error: NewsErrorKey.DATE_REQUIRED_TO_PUBLISH,
  }),
  [NewsField.MEDIA]: z.array(z.unknown()).min(MIN_PUBLISHED_MEDIA, {
    error: NewsErrorKey.COVER_REQUIRED_TO_PUBLISH,
  }),
  [NewsField.TRANSLATIONS]: z
    .object(
      Object.fromEntries(
        enabledLocaleCodes.map(code => [
          code,
          newsTranslationPublishSchema.prefault(EMPTY_ROW),
        ])
      )
    )
    .superRefine(refuseTitleWithoutAddress),
});

const accessibleTextSchema = z
  .object(
    toLocaleShape(
      createLimitedTextSchema(MAX_ALT_TEXT_LENGTH, NewsErrorKey.ALT_TOO_LONG)
    ),
    IMAGE_INVALID_ERROR
  )
  .prefault(EMPTY_ROW);

const imageItemSchema = z.object(
  {
    [MediaField.TYPE]: z.literal(MediaType.IMAGE, IMAGE_INVALID_ERROR),
    ...createFolderImagePointerShape(IMAGE_FOLDERS),
    [MediaField.ACCESSIBLE_TEXT]: accessibleTextSchema,
  },
  IMAGE_INVALID_ERROR
);

const refuseDuplicates = (items, context) => {
  const seenPublicIds = new Set();

  items.forEach((item, index) => {
    const publicId = item[ImagePointerField.PUBLIC_ID];

    if (seenPublicIds.has(publicId)) {
      context.addIssue({
        code: 'custom',
        message: NewsErrorKey.IMAGE_DUPLICATE,
        path: [index, ImagePointerField.PUBLIC_ID],
      });
    }

    seenPublicIds.add(publicId);
  });
};

const newsMediaSchema = z
  .array(imageItemSchema, IMAGE_INVALID_ERROR)
  .max(MAX_NEWS_MEDIA_ITEMS, {
    error: NewsErrorKey.MEDIA_LIMIT_EXCEEDED,
  })
  .superRefine(refuseDuplicates)
  .prefault(NO_MEDIA);

const newsFormSchema = z.object(
  {
    [NewsField.TYPE_ID]: toNullable(z.uuid(FORM_INVALID_ERROR)),
    [NewsField.PUBLISHED_ON]: toNullable(z.iso.date(FORM_INVALID_ERROR)),
    [NewsField.TRANSLATIONS]: z
      .object(newsTranslationsShape, FORM_INVALID_ERROR)
      .prefault(EMPTY_ROW),
    [NewsField.MEDIA]: newsMediaSchema,
  },
  FORM_INVALID_ERROR
);

const newsUpdateSchema = newsFormSchema.extend({
  [NewsField.ID]: idSchema,
  [NewsField.VERSION]: versionSchema,
});

export {
  newsFormSchema,
  newsPublishSchema,
  newsTranslationPublishSchema,
  newsUpdateSchema,
};
