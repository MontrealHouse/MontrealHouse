'use server';

import { revalidatePath } from 'next/cache';

import { ADMIN_NEWS_TYPES_PATH } from '@/lib/admin/routes';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { moveType } from '@/lib/news-types/move-type';
import { withFormAction } from '@/lib/server/with-form-action';
import { positionFormSchema } from '@/lib/validation/position-form-schema';

const ACTION_NAME = 'move-type-action';

const moveTypeAndRefresh = async (move, session) => {
  const result = await moveType(move, session);

  if (result.ok) {
    revalidatePath(ADMIN_NEWS_TYPES_PATH);
  }

  return result;
};

const moveTypeAction = withFormAction(
  ACTION_NAME,
  {
    schema: positionFormSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS_TYPES),
  },
  moveTypeAndRefresh
);

export { moveTypeAction };
