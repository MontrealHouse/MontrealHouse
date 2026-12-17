'use server';

import {
  createEntity,
  redirectAfterCreate,
} from '@/lib/admin/entity/create-entity';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { NEWS_TYPE_ENTITY } from '@/lib/news-types/news-type-entity';
import { writeUnlessUniqueConflict } from '@/lib/news-types/write-unless-unique-conflict';
import { withFormAction } from '@/lib/server/with-form-action';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';
import { catalogCreateSchema } from '@/lib/validation/catalog/catalog-schemas';

const ACTION_NAME = 'create-type-action';

const createType = async (content, session) => {
  const result = await writeUnlessUniqueConflict(
    () => createEntity(NEWS_TYPE_ENTITY, content, { userId: session.userId }),
    { names: content[CatalogField.NAMES] }
  );

  return redirectAfterCreate(NEWS_TYPE_ENTITY, result);
};

const createTypeAction = withFormAction(
  ACTION_NAME,
  {
    schema: catalogCreateSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS_TYPES),
  },
  createType
);

export { createTypeAction };
