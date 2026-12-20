import { MutationField } from '@/lib/validation/mutation-field';

const NewsField = {
  ID: MutationField.ID,
  VERSION: MutationField.VERSION,
  TYPE_ID: 'typeId',
  PUBLISHED_ON: 'publishedOn',
  TRANSLATIONS: 'translations',
  MEDIA: 'media',
};

export { NewsField };
