import 'server-only';

import { revalidatePath } from 'next/cache';

import { AuditEntity } from '@/lib/admin/audit-entity';
import { ADMIN_NEWS_PATH, getAdminNewsPath } from '@/lib/admin/routes';
import { refuseUnavailableType } from '@/lib/news-types/refuse-unavailable-type';
import {
  toNewsData,
  toNewsLists,
  toNewsTranslationData,
} from '@/lib/news/news-content';
import { readNewsForEdit } from '@/lib/news/read-news-for-edit';
import { writeNewsMedia } from '@/lib/news/write-news-media';
import { NewsField } from '@/lib/validation/news/news-field';
import { PublishStatus } from '@/prisma/generated/enums';

const NO_KEPT_TYPE = null;

const DELETE_GUARD = {
  select: { status: true, version: true },
  isDeletable: (current, { version }) =>
    current.version === version && current.status !== PublishStatus.PUBLISHED,
  toWhere: ({ id, version }) => ({ id, version }),
};

const prepareNewsCreate = (transaction, content) =>
  refuseUnavailableType(transaction, {
    typeId: content[NewsField.TYPE_ID],
    keptTypeId: NO_KEPT_TYPE,
  });

const NEWS_ENTITY = {
  model: 'news',
  auditEntity: AuditEntity.NEWS,
  adminPath: ADMIN_NEWS_PATH,
  translationRows: {
    model: 'newsTranslation',
    parentKey: 'newsId',
    uniqueKey: 'newsId_locale',
    toData: toNewsTranslationData,
  },
  getPathAfterCreate: getAdminNewsPath,
  toData: toNewsData,
  toTranslations: content => content[NewsField.TRANSLATIONS],
  toLists: toNewsLists,
  writeLists: writeNewsMedia,
  prepareCreate: prepareNewsCreate,
  readForEdit: readNewsForEdit,
  deleteGuard: DELETE_GUARD,
  revalidatePaths: id => revalidatePath(getAdminNewsPath(id)),
};

export { NEWS_ENTITY };
