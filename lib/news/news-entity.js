import 'server-only';

import { revalidatePath } from 'next/cache';

import { AuditEntity } from '@/lib/admin/audit-entity';
import { ADMIN_NEWS_PATH, getAdminNewsPath } from '@/lib/admin/routes';
import { slugSourceLocale } from '@/lib/i18n/locales';
import { refuseIncompleteType } from '@/lib/news-types/refuse-incomplete-type';
import { refuseUnavailableType } from '@/lib/news-types/refuse-unavailable-type';
import {
  toNewsContent,
  toNewsData,
  toNewsLists,
  toNewsTranslationData,
} from '@/lib/news/news-content';
import { fillMediaDefaultTexts } from '@/lib/news/news-media-default-texts';
import {
  readNewsForEdit,
  readNewsForUpdate,
} from '@/lib/news/read-news-for-edit';
import { revalidatePublicNewsPaths } from '@/lib/news/revalidate-public-news-paths';
import { writeNewsMedia } from '@/lib/news/write-news-media';
import { NewsField } from '@/lib/validation/news/news-field';
import { newsPublishSchema } from '@/lib/validation/news/news-form-schema';
import { NewsTranslationField } from '@/lib/validation/news/news-translation-field';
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

const findKeptTypeId = (current, typeId) =>
  typeId === current.liveContent[NewsField.TYPE_ID]
    ? typeId
    : current.content[NewsField.TYPE_ID];

const checkNewsUpdate = (transaction, current, content) =>
  refuseUnavailableType(transaction, {
    typeId: content[NewsField.TYPE_ID],
    keptTypeId: findKeptTypeId(current, content[NewsField.TYPE_ID]),
  });

const checkNewsPublish = (transaction, content) =>
  refuseIncompleteType(transaction, content[NewsField.TYPE_ID]);

const toNewsSlugSource = content =>
  content[NewsField.TRANSLATIONS][slugSourceLocale][NewsTranslationField.TITLE];

const toNewsAuditFields = content => ({
  typeId: content[NewsField.TYPE_ID],
  publishedOn: content[NewsField.PUBLISHED_ON],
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
  toContent: toNewsContent,
  toData: toNewsData,
  toAuditFields: toNewsAuditFields,
  toTranslations: content => content[NewsField.TRANSLATIONS],
  toLists: toNewsLists,
  writeLists: writeNewsMedia,
  fillDefaultTexts: fillMediaDefaultTexts,
  prepareCreate: prepareNewsCreate,
  checkUpdate: checkNewsUpdate,
  publishSchema: newsPublishSchema,
  checkPublish: checkNewsPublish,
  toSlugSource: toNewsSlugSource,
  readForEdit: readNewsForEdit,
  readForUpdate: readNewsForUpdate,
  deleteGuard: DELETE_GUARD,
  revalidatePaths: id => revalidatePath(getAdminNewsPath(id)),
  revalidatePublicPaths: revalidatePublicNewsPaths,
};

export { NEWS_ENTITY };
