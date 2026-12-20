import 'server-only';

import { createFieldFailure } from '@/lib/errors/result';
import { hasAllTypeNames } from '@/lib/news-types/type-name';
import { NewsErrorKey } from '@/lib/validation/news/news-error-key';
import { NewsField } from '@/lib/validation/news/news-field';

const refuseIncompleteType = async (transaction, typeId) => {
  const type = await transaction.newsType.findUnique({
    where: { id: typeId },
    select: { translations: { select: { locale: true, name: true } } },
  });

  return type && hasAllTypeNames(type.translations)
    ? null
    : createFieldFailure(NewsField.TYPE_ID, NewsErrorKey.TYPE_NAME_INCOMPLETE);
};

export { refuseIncompleteType };
