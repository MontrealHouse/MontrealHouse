'use server';

import { revalidatePath } from 'next/cache';

import { ADMIN_NEWS_TYPES_PATH } from '@/lib/admin/routes';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { deleteType } from '@/lib/news-types/delete-type';
import { withFormAction } from '@/lib/server/with-form-action';
import { catalogDeleteSchema } from '@/lib/validation/catalog/catalog-schemas';

const ACTION_NAME = 'delete-type-action';

const deleteTypeAndRefresh = async (target, session) => {
  const result = await deleteType(target, session);

  if (result.ok) {
    revalidatePath(ADMIN_NEWS_TYPES_PATH);
  }

  return result;
};

const deleteTypeAction = withFormAction(
  ACTION_NAME,
  {
    schema: catalogDeleteSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS_TYPES),
  },
  deleteTypeAndRefresh
);

export { deleteTypeAction };
