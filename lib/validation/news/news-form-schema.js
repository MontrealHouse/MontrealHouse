import { z } from 'zod';

import { locales } from '@/lib/i18n/locales';
import { MAX_TITLE_LENGTH } from '@/lib/validation/character-limits';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';
import { requiredToPublishTextSchema } from '@/lib/validation/publication';

const NewsErrorMessageKey = {
  TITLE_TOO_LONG: 'fields.titleTooLong',
};

const EMPTY_ROW = {};

const optionalTextSchema = z
  .string()
  .trim()
  .nullish()
  .transform(value => value || null);

const isWithinTitleLimit = title =>
  title === null || title.length <= MAX_TITLE_LENGTH;

const titleSchema = optionalTextSchema.refine(isWithinTitleLimit, {
  error: NewsErrorMessageKey.TITLE_TOO_LONG,
});

const newsTranslationSchema = z
  .object({ [NewsTranslationField.TITLE]: titleSchema })
  .prefault(EMPTY_ROW);

const newsTranslationPublishSchema = z.object({
  [NewsTranslationField.TITLE]: requiredToPublishTextSchema,
});

const newsTranslationsSchema = z
  .object(
    Object.fromEntries(locales.map(({ code }) => [code, newsTranslationSchema]))
  )
  .prefault(EMPTY_ROW);

const newsFormSchema = z.object({
  [NewsField.TRANSLATIONS]: newsTranslationsSchema,
});

export { newsFormSchema, newsTranslationPublishSchema };
