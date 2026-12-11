import 'server-only';

import { locales } from '@/lib/i18n/locales';
import { resolveDefaultText } from '@/lib/media/default-text';
import { MediaField } from '@/lib/validation/media/media-field';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const readTitle = (content, code) =>
  content?.[NewsField.TRANSLATIONS][code]?.[NewsTranslationField.TITLE] ?? null;

const toItemTexts = (item, content, savedContent) =>
  Object.fromEntries(
    locales.map(({ code }) => [
      code,
      resolveDefaultText({
        text: item[MediaField.ACCESSIBLE_TEXT][code] ?? null,
        defaultText: readTitle(content, code),
        savedDefaultText: readTitle(savedContent, code),
      }),
    ])
  );

const fillMediaDefaultTexts = (content, savedContent) => ({
  ...content,
  [NewsField.MEDIA]: content[NewsField.MEDIA].map(item => ({
    ...item,
    [MediaField.ACCESSIBLE_TEXT]: toItemTexts(item, content, savedContent),
  })),
});

export { fillMediaDefaultTexts };
