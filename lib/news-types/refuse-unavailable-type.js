import 'server-only';

import { createFieldFailure } from '@/lib/errors/result';
import { NewsErrorKey } from '@/lib/validation/news/news-error-key';
import { NewsField } from '@/lib/validation/news/news-field';

const refuseUnavailableType = async (transaction, { typeId, keptTypeId }) => {
  if (typeId === null || typeId === keptTypeId) {
    return null;
  }

  const activeType = await transaction.newsType.findFirst({
    where: { id: typeId, isActive: true },
    select: { id: true },
  });

  return activeType
    ? null
    : createFieldFailure(NewsField.TYPE_ID, NewsErrorKey.TYPE_UNAVAILABLE);
};

export { refuseUnavailableType };
