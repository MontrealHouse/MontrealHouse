import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { AuditEntity } from '../lib/admin/audit-entity.js';
import { toCreateDiff } from '../lib/admin/entity/content-diff.js';
import { uploadImage } from '../lib/cloudinary/upload-image.js';
import { BYTES_PER_MEBIBYTE } from '../lib/helpers/byte-units.js';
import { fromIsoDate } from '../lib/helpers/iso-date.js';
import { locales } from '../lib/i18n/locales.js';
import { UploadFolder } from '../lib/media/upload-folder.js';
import { ImagePointerField } from '../lib/validation/media/image-pointer-field.js';
import { MediaField } from '../lib/validation/media/media-field.js';
import { IMAGE_FILE_POLICY } from '../lib/validation/media/media-file-policy.js';
import { MAX_NEWS_MEDIA_ITEMS } from '../lib/validation/media/media-limits.js';
import { MediaType } from '../lib/validation/media/media-type.js';
import { NewsField } from '../lib/validation/news/news-field.js';
import {
  newsFormSchema,
  newsPublishSchema,
} from '../lib/validation/news/news-form-schema.js';
import { NewsTranslationField } from '../lib/validation/news/news-translation-field.js';
import {
  createCliClient,
  readConnectionString,
  requireLocalDatabase,
} from '../prisma/cli-client.js';
import { AuditAction, PublishStatus } from '../prisma/generated/enums.ts';
import { readTypeIds } from './old-news/check-types.js';
import { classifyItems, ImportState } from './old-news/find-imported.js';
import { readInput } from './old-news/read-input.js';

const MAX_IMAGE_BYTES = IMAGE_FILE_POLICY.maxMebibytes * BYTES_PER_MEBIBYTE;
const REQUEST_TIMEOUT_MS = 60_000;
const LOCAL_IMAGE_SEPARATOR = '=';
const JPEG_EXTENSION = 'jpeg';
const JPG_EXTENSION = 'jpg';
const MIN_MEDIA_ITEMS = 1;

const OPTIONS = {
  input: { type: 'string' },
  'local-images': { type: 'string', multiple: true, default: [] },
  'admin-email': { type: 'string' },
  'dry-run': { type: 'boolean', default: false },
  'allow-remote': { type: 'boolean', default: false },
};

const write = text => process.stdout.write(`${text}\n`);

const toLocalImageSource = value => {
  const [host, directory] = value.split(LOCAL_IMAGE_SEPARATOR);

  if (!host || !directory) {
    throw new Error(
      `--local-images expects <host>${LOCAL_IMAGE_SEPARATOR}<folder>, got ${value}.`
    );
  }

  return { host, directory };
};

const readOptions = () => {
  const { values } = parseArgs({ options: OPTIONS, strict: true });

  if (!values.input || !values['admin-email']) {
    throw new Error('Pass --input <file> and --admin-email <e-mail>.');
  }

  return {
    input: values.input,
    adminEmail: values['admin-email'],
    isDryRun: values['dry-run'],
    localImageSources: values['local-images'].map(toLocalImageSource),
  };
};

const readAdminId = async (db, email) => {
  const admin = await db.adminUser.findUnique({
    where: { email },
    select: { id: true, isActive: true },
  });

  if (!admin?.isActive) {
    throw new Error(`No active administrator with the e-mail ${email}.`);
  }

  return admin.id;
};

const toFormContent = (item, typeId) => ({
  [NewsField.TYPE_ID]: typeId,
  [NewsField.PUBLISHED_ON]: item.publishedOn,
  [NewsField.TRANSLATIONS]: Object.fromEntries(
    Object.entries(item.translations).map(([code, { title, body }]) => [
      code,
      {
        [NewsTranslationField.TITLE]: title,
        [NewsTranslationField.BODY]: JSON.stringify(body),
      },
    ])
  ),
  [NewsField.MEDIA]: [],
});

const toIssueTexts = (result, isSkipped = () => false) =>
  result.success
    ? []
    : result.error.issues
        .filter(issue => !isSkipped(issue))
        .map(issue => `${issue.path.join('.')}: ${issue.message}`);

const isMediaIssue = issue => issue.path[0] === NewsField.MEDIA;

const toExtensionFormat = name => {
  const extension = path.extname(name).slice(1).toLowerCase();

  return extension === JPEG_EXTENSION ? JPG_EXTENSION : extension;
};

const describeLocalSource = async source => {
  const { size } = await stat(source.localPath);
  const format = toExtensionFormat(source.localPath);

  return {
    isAllowed: IMAGE_FILE_POLICY.formats.includes(format),
    size,
    detail: format,
  };
};

const describeRemoteSource = async source => {
  const response = await fetch(source.url, {
    method: 'HEAD',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const fileType = response.headers.get('content-type') ?? '';

  if (!response.ok) {
    return { isAllowed: false, size: 0, detail: `status ${response.status}` };
  }

  return {
    isAllowed: IMAGE_FILE_POLICY.fileTypes.includes(fileType),
    size: Number(response.headers.get('content-length') ?? 0),
    detail: fileType,
  };
};

const findSourceProblem = async source => {
  const { isAllowed, size, detail } = source.localPath
    ? await describeLocalSource(source)
    : await describeRemoteSource(source);

  if (!isAllowed) {
    return `${source.url}: not an allowed image (${detail})`;
  }

  return size > MAX_IMAGE_BYTES ? `${source.url}: over 10 MiB` : null;
};

const findMediaProblems = async sources => {
  const urls = sources.map(({ url }) => url);
  const problems = [];

  if (urls.length < MIN_MEDIA_ITEMS || urls.length > MAX_NEWS_MEDIA_ITEMS) {
    problems.push(`media: ${urls.length} photos`);
  }

  if (new Set(urls).size !== urls.length) {
    problems.push('media: a photo repeats');
  }

  for (const source of sources) {
    problems.push(await findSourceProblem(source));
  }

  return problems.filter(Boolean);
};

const precheckItem = async (item, typeIds) => {
  const form = newsFormSchema.safeParse(
    toFormContent(item, typeIds.get(item.typeSlug))
  );
  const publish = form.success
    ? newsPublishSchema.safeParse(form.data)
    : { success: true };

  return [
    ...toIssueTexts(form),
    ...toIssueTexts(publish, isMediaIssue),
    ...(await findMediaProblems(item.sources)),
  ];
};

const precheckItems = async (items, typeIds) => {
  const problems = [];

  for (const item of items) {
    const itemProblems = await precheckItem(item, typeIds);

    problems.push(...itemProblems.map(text => `${item.slug}: ${text}`));
  }

  return problems;
};

const readSourceBytes = async source => {
  if (source.localPath) {
    return new Uint8Array(await readFile(source.localPath));
  }

  const response = await fetch(source.url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`${source.url}: status ${response.status}.`);
  }

  return new Uint8Array(await response.arrayBuffer());
};

const toAccessibleTexts = translations =>
  Object.fromEntries(
    locales.map(({ code }) => [
      code,
      translations[code]?.[NewsTranslationField.TITLE] ?? null,
    ])
  );

const uploadSources = async (item, translations) => {
  const media = [];

  for (const source of item.sources) {
    const pointer = await uploadImage(await readSourceBytes(source), {
      folder: UploadFolder.NEWS,
      fileName: source.name,
    });

    media.push({
      [MediaField.TYPE]: MediaType.IMAGE,
      [ImagePointerField.PUBLIC_ID]: pointer.publicId,
      [ImagePointerField.WIDTH]: pointer.width,
      [ImagePointerField.HEIGHT]: pointer.height,
      [MediaField.ACCESSIBLE_TEXT]: toAccessibleTexts(translations),
    });
  }

  return media;
};

const requireFullContent = (item, content) => {
  const form = newsFormSchema.safeParse(content);
  const problems = [
    ...toIssueTexts(form),
    ...(form.success
      ? toIssueTexts(newsPublishSchema.safeParse(form.data))
      : []),
  ];

  if (problems.length > 0) {
    throw new Error(`${item.slug}: ${problems.join('; ')}.`);
  }

  return form.data;
};

const toMediaRows = (newsId, media) =>
  media.map((item, order) => ({
    newsId,
    order,
    publicId: item[ImagePointerField.PUBLIC_ID],
    width: item[ImagePointerField.WIDTH],
    height: item[ImagePointerField.HEIGHT],
  }));

const toMediaTranslationRows = (rows, media) =>
  rows.flatMap(({ id, order }) =>
    Object.entries(media[order][MediaField.ACCESSIBLE_TEXT])
      .filter(([, accessibleText]) => accessibleText !== null)
      .map(([locale, accessibleText]) => ({
        mediaId: id,
        locale,
        accessibleText,
      }))
  );

const toCreateFields = (item, content) => ({
  [NewsField.TYPE_ID]: content[NewsField.TYPE_ID],
  [NewsField.PUBLISHED_ON]: content[NewsField.PUBLISHED_ON],
  [NewsField.MEDIA]: content[NewsField.MEDIA],
  [NewsField.TRANSLATIONS]: content[NewsField.TRANSLATIONS],
  importedFrom: {
    oldPath: item.oldPath,
    sources: item.sources.map(({ url }) => url),
  },
});

const toPublishDiff = (slug, publishedAt) => ({
  status: { from: PublishStatus.DRAFT, to: PublishStatus.PUBLISHED },
  slug: { from: null, to: slug },
  firstPublishedAt: { from: null, to: publishedAt.toISOString() },
  publishedAt: { from: null, to: publishedAt.toISOString() },
});

const createNews = async (transaction, content, adminId) => {
  const news = await transaction.news.create({
    data: {
      typeId: content[NewsField.TYPE_ID],
      publishedOn: fromIsoDate(content[NewsField.PUBLISHED_ON]),
      createdById: adminId,
      updatedById: adminId,
      translations: {
        create: Object.entries(content[NewsField.TRANSLATIONS]).map(
          ([locale, row]) => ({ locale, ...row })
        ),
      },
    },
    select: { id: true },
  });
  const rows = await transaction.newsMedia.createManyAndReturn({
    data: toMediaRows(news.id, content[NewsField.MEDIA]),
    select: { id: true, order: true },
  });

  await transaction.newsMediaTranslation.createMany({
    data: toMediaTranslationRows(rows, content[NewsField.MEDIA]),
  });

  return news.id;
};

const writeNews = (db, { item, content, adminId }) =>
  db.$transaction(async transaction => {
    const newsId = await createNews(transaction, content, adminId);
    const publishedAt = new Date();

    await transaction.auditLog.create({
      data: {
        userId: adminId,
        entity: AuditEntity.NEWS,
        entityId: newsId,
        action: AuditAction.CREATE,
        diff: toCreateDiff(toCreateFields(item, content)),
      },
    });
    await transaction.news.update({
      where: { id: newsId },
      data: {
        status: PublishStatus.PUBLISHED,
        slug: item.slug,
        firstPublishedAt: publishedAt,
        publishedAt,
        updatedById: adminId,
        version: { increment: 1 },
      },
    });
    await transaction.auditLog.create({
      data: {
        userId: adminId,
        entity: AuditEntity.NEWS,
        entityId: newsId,
        action: AuditAction.UPDATE,
        diff: toPublishDiff(item.slug, publishedAt),
      },
    });
  });

const importItem = async (db, item, { typeIds, adminId }) => {
  const formContent = toFormContent(item, typeIds.get(item.typeSlug));
  const parsed = newsFormSchema.parse(formContent);
  const media = await uploadSources(item, parsed[NewsField.TRANSLATIONS]);
  const content = requireFullContent(item, {
    ...formContent,
    [NewsField.MEDIA]: media,
  });

  await writeNews(db, { item, content, adminId });
};

const reportClassification = classified => {
  const counts = Object.groupBy(classified, ({ state }) => state);

  write(
    `New: ${counts[ImportState.NEW]?.length ?? 0}, already imported: ${counts[ImportState.IMPORTED]?.length ?? 0}, conflicts: ${counts[ImportState.CONFLICT]?.length ?? 0}.`
  );

  return counts;
};

const requireNoProblems = (label, problems) => {
  if (problems.length > 0) {
    throw new Error(`${label}:\n${problems.join('\n')}`);
  }
};

const prepareRun = async (db, options) => {
  const items = await readInput(options.input, options.localImageSources);
  const adminId = await readAdminId(db, options.adminEmail);
  const typeIds = await readTypeIds(db, [
    ...new Set(items.map(({ typeSlug }) => typeSlug)),
  ]);
  const counts = reportClassification(await classifyItems(db, items));

  requireNoProblems(
    'Conflicts',
    (counts[ImportState.CONFLICT] ?? []).map(
      ({ item, reason }) => `${item.slug}: ${reason}`
    )
  );

  const pending = (counts[ImportState.NEW] ?? []).map(({ item }) => item);

  requireNoProblems('Check failed', await precheckItems(pending, typeIds));

  return { pending, typeIds, adminId };
};

const runImport = async (db, { pending, typeIds, adminId }) => {
  for (const [index, item] of pending.entries()) {
    await importItem(db, item, { typeIds, adminId });
    write(`[${index + 1}/${pending.length}] ${item.slug}`);
  }
};

const main = async () => {
  const options = readOptions();
  const connectionString = readConnectionString();

  requireLocalDatabase(connectionString, 'import the news into');

  const db = createCliClient(connectionString);

  try {
    const run = await prepareRun(db, options);

    if (options.isDryRun) {
      write(`Dry run: ${run.pending.length} news items are ready to import.`);

      return;
    }

    await runImport(db, run);
    write(`Imported ${run.pending.length} news items.`);
  } finally {
    await db.$disconnect();
  }
};

try {
  await main();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}
