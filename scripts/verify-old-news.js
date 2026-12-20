import { parseArgs } from 'node:util';

import { AuditEntity } from '../lib/admin/audit-entity.js';
import { Origin } from '../lib/cloudinary/origin.js';
import { requireEnv } from '../lib/env.js';
import { toIsoDate } from '../lib/helpers/iso-date.js';
import { defaultLocale, enabledLocaleCodes } from '../lib/i18n/locales.js';
import { toNewsHref } from '../lib/news/news-href.js';
import { richTextBodySchema } from '../lib/validation/rich-text/rich-text-body-schemas.js';
import {
  createCliClient,
  readConnectionString,
  requireLocalDatabase,
} from '../prisma/cli-client.js';
import { AuditAction, PublishStatus } from '../prisma/generated/enums.ts';
import { readInput } from './old-news/read-input.js';

const PUBLISHED_VERSION = 1;
const OK = 200;
const LAST_SUCCESS_STATUS = 399;
const REQUEST_TIMEOUT_MS = 30_000;
const REQUEST_BATCH_SIZE = 8;
const REQUEST_ATTEMPTS = 2;
const NO_LOCAL_IMAGES = [];

const OPTIONS = {
  input: { type: 'string' },
  site: { type: 'string' },
  'allow-remote': { type: 'boolean', default: false },
};

const NEWS_SELECT = {
  id: true,
  slug: true,
  status: true,
  version: true,
  draft: true,
  publishedOn: true,
  type: { select: { slug: true } },
  translations: { select: { locale: true, title: true, body: true } },
  media: {
    orderBy: { order: 'asc' },
    select: {
      publicId: true,
      width: true,
      height: true,
      translations: { select: { locale: true, accessibleText: true } },
    },
  },
};

const write = text => process.stdout.write(`${text}\n`);

const toSortedKeys = value => {
  if (Array.isArray(value)) {
    return value.map(toSortedKeys);
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .toSorted()
        .map(key => [key, toSortedKeys(value[key])])
    );
  }

  return value;
};

const isSame = (first, second) =>
  JSON.stringify(toSortedKeys(first)) === JSON.stringify(toSortedKeys(second));

const readOptions = () => {
  const { values } = parseArgs({ options: OPTIONS, strict: true });

  if (!values.input) {
    throw new Error('Pass --input <file>, and --site <origin> to check pages.');
  }

  return { input: values.input, site: values.site ?? null };
};

const toByLocale = (rows, field) =>
  Object.fromEntries(rows.map(row => [row.locale, row[field]]));

const findAuditProblems = (item, news, auditRows) => {
  const created = auditRows.find(
    row => row.action === AuditAction.CREATE && row.entityId === news.id
  );
  const published = auditRows.find(
    row =>
      row.action === AuditAction.UPDATE &&
      row.entityId === news.id &&
      row.diff?.status?.to === PublishStatus.PUBLISHED
  );
  const marker = created?.diff?.importedFrom?.to;
  const auditMedia = created?.diff?.media?.to ?? [];
  const problems = [];

  if (!created || marker?.oldPath !== item.oldPath) {
    problems.push('no creation audit row with the import marker');
  }

  if (!published) {
    problems.push('no publication audit row');
  }

  if (
    !isSame(
      marker?.sources,
      item.sources.map(({ url }) => url)
    )
  ) {
    problems.push('the recorded photo sources differ from the data');
  }

  if (
    !isSame(
      auditMedia.map(({ publicId, width, height }) => ({
        publicId,
        width,
        height,
      })),
      news.media.map(({ publicId, width, height }) => ({
        publicId,
        width,
        height,
      }))
    )
  ) {
    problems.push('the photos differ from the ones recorded at creation');
  }

  return problems;
};

const findTranslationProblems = (item, news) => {
  const titles = toByLocale(news.translations, 'title');
  const bodies = toByLocale(news.translations, 'body');

  return enabledLocaleCodes.flatMap(code => {
    const expected = item.translations[code];
    const problems = [];

    if (titles[code] !== expected.title) {
      problems.push(`${code} title differs`);
    }

    if (!isSame(bodies[code], richTextBodySchema.parse(expected.body))) {
      problems.push(`${code} text differs`);
    }

    return problems;
  });
};

const findMediaProblems = (item, news) => {
  const titles = toByLocale(news.translations, 'title');
  const problems = [];

  if (news.media.length !== item.sources.length) {
    problems.push(
      `${news.media.length} photos instead of ${item.sources.length}`
    );
  }

  for (const [order, photo] of news.media.entries()) {
    const texts = toByLocale(photo.translations, 'accessibleText');

    if (enabledLocaleCodes.some(code => texts[code] !== titles[code])) {
      problems.push(`photo ${order + 1}: alt text is not the title`);
    }
  }

  return problems;
};

const findNewsProblems = (item, news, auditRows) => {
  if (!news) {
    return ['not in the database'];
  }

  const problems = [
    ...findAuditProblems(item, news, auditRows),
    ...findTranslationProblems(item, news),
    ...findMediaProblems(item, news),
  ];

  if (news.status !== PublishStatus.PUBLISHED || news.draft !== null) {
    problems.push(
      `status ${news.status}, saved changes: ${news.draft !== null}`
    );
  }

  if (news.version !== PUBLISHED_VERSION) {
    problems.push(`version ${news.version}, edited after the import?`);
  }

  if (news.type?.slug !== item.typeSlug) {
    problems.push(`type ${news.type?.slug} instead of ${item.typeSlug}`);
  }

  if (toIsoDate(news.publishedOn) !== item.publishedOn) {
    problems.push(
      `date ${toIsoDate(news.publishedOn)} instead of ${item.publishedOn}`
    );
  }

  return problems;
};

const readDatabase = async (db, items) => {
  const newsRows = await db.news.findMany({
    where: { slug: { in: items.map(({ slug }) => slug) } },
    select: NEWS_SELECT,
  });
  const auditRows = await db.auditLog.findMany({
    where: {
      entity: AuditEntity.NEWS,
      entityId: { in: newsRows.map(({ id }) => id) },
    },
    select: { entityId: true, action: true, diff: true },
  });

  return {
    newsBySlug: new Map(newsRows.map(row => [row.slug, row])),
    auditRows,
  };
};

const collectHrefs = value => {
  if (Array.isArray(value)) {
    return value.flatMap(collectHrefs);
  }

  if (value && typeof value === 'object') {
    const own = typeof value.href === 'string' ? [value.href] : [];

    return [...own, ...Object.values(value).flatMap(collectHrefs)];
  }

  return [];
};

const toPagePath = (code, slug) =>
  code === defaultLocale ? toNewsHref(slug) : `/${code}${toNewsHref(slug)}`;

const toDeliveryUrl = (cloudName, publicId) =>
  `${Origin.DELIVERY}/${cloudName}/image/upload/${encodeURI(publicId)}`;

const requestStatus = async (url, attemptsLeft = REQUEST_ATTEMPTS) => {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    await response.body?.cancel();

    return response.status;
  } catch (error) {
    return attemptsLeft > 1 ? requestStatus(url, attemptsLeft - 1) : error.name;
  }
};

const toHttpChecks = ({ items, newsBySlug, site, cloudName }) => {
  const photos = [...newsBySlug.values()].flatMap(news =>
    news.media.map(({ publicId }) => ({
      url: toDeliveryUrl(cloudName, publicId),
      isRequired: true,
    }))
  );

  if (!site) {
    return photos;
  }

  const pages = items.flatMap(item =>
    enabledLocaleCodes.map(code => ({
      url: new URL(toPagePath(code, item.slug), site).href,
      isRequired: true,
    }))
  );
  const hrefs = new Set(
    items.flatMap(item =>
      Object.values(item.translations).flatMap(({ body }) => collectHrefs(body))
    )
  );
  const links = [...hrefs].map(href => {
    const url = new URL(href, site);

    url.hash = '';

    return { url: url.href, isRequired: url.origin === new URL(site).origin };
  });

  return [...photos, ...pages, ...links];
};

const isSuccess = (status, isRequired) =>
  isRequired
    ? status === OK
    : Number.isInteger(status) && status <= LAST_SUCCESS_STATUS;

const runHttpChecks = async checks => {
  const failures = [];
  const manual = [];

  for (let start = 0; start < checks.length; start += REQUEST_BATCH_SIZE) {
    const batch = checks.slice(start, start + REQUEST_BATCH_SIZE);
    const statuses = await Promise.all(
      batch.map(({ url }) => requestStatus(url))
    );

    for (const [index, status] of statuses.entries()) {
      const { url, isRequired } = batch[index];

      if (!isSuccess(status, isRequired)) {
        (isRequired ? failures : manual).push(`${url}: ${status}`);
      }
    }
  }

  return { failures, manual };
};

const verify = async (db, options) => {
  const items = await readInput(options.input, NO_LOCAL_IMAGES);
  const { newsBySlug, auditRows } = await readDatabase(db, items);
  const dataProblems = items.flatMap(item =>
    findNewsProblems(item, newsBySlug.get(item.slug), auditRows).map(
      text => `${item.slug}: ${text}`
    )
  );
  const checks = toHttpChecks({
    items,
    newsBySlug,
    site: options.site,
    cloudName: requireEnv('CLOUDINARY_CLOUD_NAME'),
  });
  const { failures, manual } = await runHttpChecks(checks);

  return { items, dataProblems, checks, failures, manual };
};

const report = ({ items, dataProblems, checks, failures, manual }) => {
  for (const line of [...dataProblems, ...failures]) {
    write(`FAIL ${line}`);
  }

  for (const line of manual) {
    write(`CHECK BY HAND ${line}`);
  }

  write(
    `${items.length} news items against the data: ${dataProblems.length} problems. ${checks.length} addresses opened: ${failures.length} failed, ${manual.length} external links to check by hand.`
  );
  write(
    'Run this right after the import, before anyone edits the imported news in the admin: an edit shows up here as a difference.'
  );

  return dataProblems.length + failures.length === 0;
};

const main = async () => {
  const options = readOptions();
  const connectionString = readConnectionString();

  requireLocalDatabase(connectionString, 'verify the news in');

  const db = createCliClient(connectionString);

  try {
    const isClean = report(await verify(db, options));

    process.exitCode = Number(!isClean);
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
