'use server';

import { unpublishEntity } from '@/lib/admin/publication-mutations';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { unpublishFormSchema } from '@/lib/validation/unpublish-form-schema';

const ACTION_NAME = 'unpublish-news-action';

const unpublishNews = (mutation, session) =>
  unpublishEntity(NEWS_ENTITY, mutation, session);

const unpublishNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: unpublishFormSchema,
    authorize: () => requireAdmin(Permission.UNPUBLISH_NEWS),
  },
  unpublishNews
);

export { unpublishNewsAction };
