'use server';

import { deleteEntity } from '@/lib/admin/entity/delete-entity';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { mutationSchema } from '@/lib/validation/mutation-schemas';

const ACTION_NAME = 'delete-news-action';

const deleteNews = (mutation, session) =>
  deleteEntity(NEWS_ENTITY, mutation, session);

const deleteNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: mutationSchema,
    authorize: () => requireAdmin(Permission.DELETE_NEWS),
  },
  deleteNews
);

export { deleteNewsAction };
