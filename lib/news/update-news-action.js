'use server';

import { hasChanges, toUpdateDiff } from '@/lib/admin/entity/content-diff';
import { runMutation } from '@/lib/admin/entity/run-mutation';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { refuseUnavailableType } from '@/lib/news-types/refuse-unavailable-type';
import {
  toNewsContent,
  toNewsData,
  toNewsLists,
} from '@/lib/news/news-content';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { fillMediaDefaultTexts } from '@/lib/news/news-media-default-texts';
import { withFormAction } from '@/lib/server/with-form-action';
import { NewsField } from '@/lib/validation/news/news-field';
import { newsUpdateSchema } from '@/lib/validation/news/news-form-schema';

const ACTION_NAME = 'update-news-action';

const decideNewsChange = content => async (current, transaction) => {
  const refusal = await refuseUnavailableType(transaction, {
    typeId: content[NewsField.TYPE_ID],
    keptTypeId: current.content[NewsField.TYPE_ID],
  });

  if (refusal) {
    return refusal;
  }

  const after = toNewsContent(fillMediaDefaultTexts(content, current.content));
  const diff = toUpdateDiff(current.content, after);

  return hasChanges(diff)
    ? {
        data: toNewsData(after),
        translations: after[NewsField.TRANSLATIONS],
        lists: toNewsLists(after),
        diff,
      }
    : null;
};

const updateNews = (content, session) =>
  runMutation(
    NEWS_ENTITY,
    {
      id: content[NewsField.ID],
      version: content[NewsField.VERSION],
      userId: session.userId,
    },
    decideNewsChange(content)
  );

const updateNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: newsUpdateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  updateNews
);

export { updateNewsAction };
