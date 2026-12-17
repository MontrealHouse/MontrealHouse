'use server';

import { publishEntity } from '@/lib/admin/publication-mutations';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { mutationSchema } from '@/lib/validation/mutation-schemas';

const ACTION_NAME = 'publish-news-action';

const publishNews = (mutation, session) =>
  publishEntity(NEWS_ENTITY, mutation, session);

const publishNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: mutationSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  publishNews
);

export { publishNewsAction };
