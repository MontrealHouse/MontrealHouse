import 'server-only';

import { ImagePointerField } from '@/lib/validation/media/image-pointer-field';
import { MediaField } from '@/lib/validation/media/media-field';
import { NewsField } from '@/lib/validation/news/news-field';

const toMediaRow = (newsId, item, order) => ({
  newsId,
  order,
  publicId: item[ImagePointerField.PUBLIC_ID],
  width: item[ImagePointerField.WIDTH],
  height: item[ImagePointerField.HEIGHT],
});

const toMediaTranslationRows = (mediaId, accessibleTexts) =>
  Object.entries(accessibleTexts)
    .filter(([, accessibleText]) => accessibleText !== null)
    .map(([locale, accessibleText]) => ({ mediaId, locale, accessibleText }));

const writeNewsMedia = async (transaction, newsId, lists) => {
  const media = lists[NewsField.MEDIA];

  await transaction.newsMedia.deleteMany({ where: { newsId } });

  const rows = await transaction.newsMedia.createManyAndReturn({
    data: media.map((item, order) => toMediaRow(newsId, item, order)),
    select: { id: true, order: true },
  });

  await transaction.newsMediaTranslation.createMany({
    data: rows.flatMap(({ id, order }) =>
      toMediaTranslationRows(id, media[order][MediaField.ACCESSIBLE_TEXT])
    ),
  });
};

export { writeNewsMedia };
