import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import { enabledLocaleCodes } from '../../lib/i18n/locales.js';
import { requireLocales } from '../../prisma/seed-translations.js';

const toFileKey = (host, name) => `${host}/${name.toLowerCase()}`;

const toSourceName = url =>
  decodeURIComponent(path.posix.basename(new URL(url).pathname));

const toSourceKey = url => toFileKey(new URL(url).host, toSourceName(url));

const toSourceUrls = item => [item.cover, ...(item.images ?? [])];

const readLocalImages = async localImageSources => {
  const files = new Map();

  for (const { host, directory } of localImageSources) {
    for (const name of await readdir(directory)) {
      const key = toFileKey(host, name);

      if (files.has(key)) {
        throw new Error(`Two local images for ${host} share the name ${name}.`);
      }

      files.set(key, path.join(directory, name));
    }
  }

  return files;
};

const requireOneUrlPerLocalImage = (items, localImages) => {
  const urlsByKey = new Map();

  for (const url of items.flatMap(toSourceUrls)) {
    const key = toSourceKey(url);

    if (localImages.has(key)) {
      urlsByKey.set(key, new Set([...(urlsByKey.get(key) ?? []), url]));
    }
  }

  for (const [key, localPath] of localImages) {
    const urls = urlsByKey.get(key);

    if (!urls) {
      throw new Error(`The local image ${localPath} replaces no source.`);
    }

    if (urls.size > 1) {
      throw new Error(
        `The local image ${localPath} matches ${urls.size} different sources.`
      );
    }
  }
};

const toSource = (url, localImages) => ({
  url,
  name: toSourceName(url),
  localPath: localImages.get(toSourceKey(url)) ?? null,
});

const toTranslations = item => {
  const translations = Object.fromEntries(
    enabledLocaleCodes
      .filter(code => item[code])
      .map(code => [code, { title: item[code].title, body: item[code].body }])
  );

  requireLocales(
    translations,
    (locale, reason) =>
      new Error(`${item.oldPath}, locale ${locale}: ${reason}.`)
  );

  return translations;
};

const toItem = (item, localImages) => ({
  oldPath: item.oldPath,
  publishedOn: item.publishedOn,
  typeSlug: item.typeSlug,
  slug: item.slug,
  translations: toTranslations(item),
  sources: toSourceUrls(item).map(url => toSource(url, localImages)),
});

const readInput = async (inputPath, localImageSources) => {
  const { items } = JSON.parse(await readFile(inputPath, 'utf8'));
  const localImages = await readLocalImages(localImageSources);

  requireOneUrlPerLocalImage(items, localImages);

  return items
    .map(item => toItem(item, localImages))
    .toSorted((first, second) =>
      first.publishedOn.localeCompare(second.publishedOn)
    );
};

export { readInput };
