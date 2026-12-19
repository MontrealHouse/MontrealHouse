import { readFile } from 'node:fs/promises';

import { getLegacyRedirects } from '../lib/site/legacy-redirects.js';

const SITEMAP_SNAPSHOT = new URL('./legacy-sitemap.txt', import.meta.url);
const LEGACY_ARTICLE_PATH = /^\/(?:en\/|ru\/)?news\/info\//;
const CANONICAL_ROOTS = new Set(['/', '/en']);
const NORMALIZED_ROOTS = new Map([
  ['/en/', '/en'],
  ['/ru/', '/ru'],
]);
const SNAPSHOT_ADDRESS_COUNT = 149;
const CHECKED_ADDRESS_COUNT = 119;
const OK = 200;
const PERMANENT_REDIRECT = 308;
const REQUEST_TIMEOUT_MS = 10000;
const REQUEST_BATCH_SIZE = 8;

function getExpectedResponses(source, redirects) {
  if (CANONICAL_ROOTS.has(source.pathname)) {
    return [{ url: source, status: OK, location: null }];
  }

  const normalizedRoot = NORMALIZED_ROOTS.get(source.pathname);
  const redirectSource = new URL(normalizedRoot ?? source.pathname, source);
  redirectSource.search = source.search;
  const responses = normalizedRoot
    ? [{ url: source, status: PERMANENT_REDIRECT, location: redirectSource }]
    : [];

  if (CANONICAL_ROOTS.has(redirectSource.pathname)) {
    return responses;
  }

  const redirect = redirects.get(redirectSource.pathname);
  if (!redirect) {
    throw new Error(`No redirect rule for ${source.pathname}${source.search}`);
  }

  const location = new URL(redirect.destination, source);
  location.search = source.search;

  return [
    ...responses,
    { url: redirectSource, status: redirect.statusCode, location },
  ];
}

async function checkResponse({ url, status, location }) {
  const response = await fetch(url, {
    redirect: 'manual',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const header = response.headers.get('location');
  const actualLocation = header ? new URL(header, url).href : null;
  const expectedLocation = location?.href ?? null;

  await response.body?.cancel();

  if (response.status !== status || actualLocation !== expectedLocation) {
    throw new Error(
      `${url.pathname}${url.search}: expected ${status} ${expectedLocation ?? '(no Location)'}, got ${response.status} ${actualLocation ?? '(no Location)'}`
    );
  }
}

async function checkAddress(source, redirects) {
  for (const expected of getExpectedResponses(source, redirects)) {
    await checkResponse(expected);
  }
}

async function readSources(origin) {
  const snapshot = await readFile(SITEMAP_SNAPSHOT, 'utf8');
  const addresses = new Set(snapshot.trim().split(/\r?\n/));
  const sources = [...addresses]
    .map(address => new URL(address))
    .filter(({ pathname }) => !LEGACY_ARTICLE_PATH.test(pathname))
    .map(({ pathname, search }) => new URL(`${pathname}${search}`, origin));

  if (
    addresses.size !== SNAPSHOT_ADDRESS_COUNT ||
    sources.length !== CHECKED_ADDRESS_COUNT
  ) {
    throw new Error(
      `Expected ${CHECKED_ADDRESS_COUNT} of ${SNAPSHOT_ADDRESS_COUNT} sitemap addresses, got ${sources.length} of ${addresses.size}`
    );
  }

  return sources;
}

async function checkRedirects(baseAddress) {
  if (!baseAddress) {
    throw new Error('Usage: pnpm check:redirects http://localhost:3000');
  }

  const { origin } = new URL(baseAddress);
  const sources = await readSources(origin);
  const redirects = new Map(
    getLegacyRedirects().map(redirect => [redirect.source, redirect])
  );
  let failed = 0;

  for (let start = 0; start < sources.length; start += REQUEST_BATCH_SIZE) {
    const batch = sources.slice(start, start + REQUEST_BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map(source => checkAddress(source, redirects))
    );

    for (const [index, result] of results.entries()) {
      if (result.status === 'rejected') {
        failed += 1;
        console.error(
          `${batch[index].pathname}${batch[index].search} — ${result.reason.message}`
        );
      }
    }
  }

  console.info(
    `${sources.length - failed}/${sources.length} addresses passed. ${failed} failed.`
  );
  process.exitCode = Number(failed > 0);
}

await checkRedirects(process.argv.at(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
