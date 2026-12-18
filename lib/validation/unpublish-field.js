import { MutationField } from '@/lib/validation/mutation-field';

const UnpublishField = {
  ID: MutationField.ID,
  VERSION: MutationField.VERSION,
  KEPT_VERSION: 'keptVersion',
};

const UnpublishErrorKey = {
  KEPT_VERSION_REQUIRED: 'fields.keptVersionRequired',
};

export { UnpublishErrorKey, UnpublishField };
