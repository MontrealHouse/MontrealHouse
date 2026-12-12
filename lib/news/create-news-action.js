'use server';

import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { createSuccess } from '@/lib/errors/result';
import { toNewsFormValues } from '@/lib/news/news-form-values';
import { fillMediaDefaultTexts } from '@/lib/news/news-media-default-texts';
import { withFormAction } from '@/lib/server/with-form-action';
import { newsFormSchema } from '@/lib/validation/news/news-form-schema';

const ACTION_NAME = 'create-news-action';
const NO_SAVED_CONTENT = null;

const checkNews = content =>
  createSuccess(
    toNewsFormValues(fillMediaDefaultTexts(content, NO_SAVED_CONTENT))
  );

const createNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: newsFormSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  checkNews
);

export { createNewsAction };
