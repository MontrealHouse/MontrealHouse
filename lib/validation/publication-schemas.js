import { z } from 'zod';

import { enabledLocaleCodes } from '../i18n/locales.js';

const PublicationErrorKey = {
  REQUIRED_TO_PUBLISH: 'fields.requiredToPublish',
};

const PATH_SEPARATOR = '.';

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

const toPublicationError = ({ path, message }) => ({
  path: path.join(PATH_SEPARATOR),
  messageKey: message,
});

const findPublicationErrors = (content, publishSchema) => {
  const result = publishSchema.safeParse(content);

  return result.success ? [] : result.error.issues.map(toPublicationError);
};

export {
  findIncompleteLocales,
  findPublicationErrors,
  requiredToPublishTextSchema,
};
