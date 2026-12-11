import 'server-only';

import { locales } from '@/lib/i18n/locales';
import { resolveTitleText } from '@/lib/media/default-text';
import { MediaField } from '@/lib/validation/media/media-field';
import { NewsField } from '@/lib/validation/news/news-field';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';

const toItemTexts = (item, content, savedContent) =>
  Object.fromEntries(
    locales.map(({ code }) => [
      code,
      resolveTitleText({
        text: item[MediaField.ACCESSIBLE_TEXT][code] ?? null,
        content,
        savedContent,
        code,
        titleField: NewsTranslationField.TITLE,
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
