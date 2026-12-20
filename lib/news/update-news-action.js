'use server';

import { updateEntity } from '@/lib/admin/publication-mutations';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { newsUpdateSchema } from '@/lib/validation/news/news-form-schema';

const ACTION_NAME = 'update-news-action';

const updateNews = (content, session) =>
  updateEntity(NEWS_ENTITY, content, session);

const updateNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: newsUpdateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  updateNews
);

export { updateNewsAction };
