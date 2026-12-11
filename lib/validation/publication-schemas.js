import { z } from 'zod';

import { locales } from '@/lib/i18n/locales';

const PublicationErrorKey = {
  REQUIRED_TO_PUBLISH: 'fields.requiredToPublish',
};

const ENABLED_LOCALE_CODES = locales
  .filter(({ isEnabled }) => isEnabled)
  .map(({ code }) => code);

const requiredToPublishTextSchema = z
  .string({ error: PublicationErrorKey.REQUIRED_TO_PUBLISH })
  .trim()
  .nonempty({ error: PublicationErrorKey.REQUIRED_TO_PUBLISH });

const isRowPublishable = (row, translationPublishSchema) =>
  translationPublishSchema.safeParse(row ?? {}).success;

const findIncompleteLocales = (translations, translationPublishSchema) =>
  ENABLED_LOCALE_CODES.filter(
    code => !isRowPublishable(translations[code], translationPublishSchema)
  );

export { findIncompleteLocales, requiredToPublishTextSchema };
