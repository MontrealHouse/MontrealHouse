'use server';

import { discardEntityChanges } from '@/lib/admin/publication-mutations';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { mutationSchema } from '@/lib/validation/mutation-schemas';

const ACTION_NAME = 'discard-news-changes-action';

const discardNewsChanges = (mutation, session) =>
  discardEntityChanges(NEWS_ENTITY, mutation, session);

const discardNewsChangesAction = withFormAction(
  ACTION_NAME,
  {
    schema: mutationSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  discardNewsChanges
);

export { discardNewsChangesAction };
