import { z } from 'zod';

import { enabledLocaleCodes } from '@/lib/i18n/locales';

const PublicationErrorKey = {
  REQUIRED_TO_PUBLISH: 'fields.requiredToPublish',
};

const requiredToPublishTextSchema = z
  .string({ error: PublicationErrorKey.REQUIRED_TO_PUBLISH })
  .trim()
  .nonempty({ error: PublicationErrorKey.REQUIRED_TO_PUBLISH });

const isRowPublishable = (row, translationPublishSchema) =>
  translationPublishSchema.safeParse(row ?? {}).success;

const findIncompleteLocales = (translations, translationPublishSchema) =>
  enabledLocaleCodes.filter(
    code => !isRowPublishable(translations[code], translationPublishSchema)
  );

export { findIncompleteLocales, requiredToPublishTextSchema };
