'use server';

import { createEntity } from '@/lib/admin/entity/create-entity';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_TYPE_ENTITY } from '@/lib/news-types/news-type-entity';
import { withFormAction } from '@/lib/server/with-form-action';
import { catalogCreateSchema } from '@/lib/validation/catalog/catalog-schemas';

const ACTION_NAME = 'create-type-action';

const createType = (content, session) =>
  createEntity(NEWS_TYPE_ENTITY, content, { userId: session.userId });

const createTypeAction = withFormAction(
  ACTION_NAME,
  {
    schema: catalogCreateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS_TYPES),
  },
  createType
);

export { createTypeAction };
