'use server';

import {
  createEntity,
  redirectAfterCreate,
} from '@/lib/admin/entity/create-entity';
import { requireAdmin } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';
import { toNewsContent } from '@/lib/news/news-content';
import { NEWS_ENTITY } from '@/lib/news/news-entity';
import { fillMediaDefaultTexts } from '@/lib/news/news-media-default-texts';
import { withFormAction } from '@/lib/server/with-form-action';
import { newsFormSchema } from '@/lib/validation/news/news-form-schema';

const ACTION_NAME = 'create-news-action';
const NO_SAVED_CONTENT = null;

const createNews = async (content, session) => {
  const result = await createEntity(
    NEWS_ENTITY,
    toNewsContent(fillMediaDefaultTexts(content, NO_SAVED_CONTENT)),
    { userId: session.userId }
  );

  return redirectAfterCreate(NEWS_ENTITY, result);
};

const createNewsAction = withFormAction(
  ACTION_NAME,
  {
    schema: newsFormSchema,
    authorize: () => requireAdmin(Permission.MANAGE_NEWS),
  },
  createNews
);

export { createNewsAction };
