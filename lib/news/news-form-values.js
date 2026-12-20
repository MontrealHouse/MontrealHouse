import 'server-only';

import { locales } from '@/lib/i18n/locales';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const NO_BODY = '';
const EMPTY_TRANSLATION = {
  [NewsTranslationField.TITLE]: null,
  [NewsTranslationField.BODY]: null,
};

const toBodyFormValue = body => (body ? JSON.stringify(body) : NO_BODY);

const toTranslationFormValue = (translation = EMPTY_TRANSLATION) => ({
  ...translation,
  [NewsTranslationField.BODY]: toBodyFormValue(
    translation[NewsTranslationField.BODY]
  ),
});

const toNewsFormValues = content => ({
  ...content,
  [NewsField.TRANSLATIONS]: Object.fromEntries(
    locales.map(({ code }) => [
      code,
      toTranslationFormValue(content[NewsField.TRANSLATIONS][code]),
    ])
  ),
});

export { toNewsFormValues };
