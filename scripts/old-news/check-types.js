import { catalogTranslationPublishSchema } from '../../lib/validation/catalog/catalog-name-schemas.js';
import { findIncompleteLocales } from '../../lib/validation/publication-schemas.js';

const toTranslationsByLocale = translations =>
  Object.fromEntries(translations.map(({ locale, ...row }) => [locale, row]));

const findTypeProblem = (slug, type) => {
  if (!type) {
    return `${slug}: no news type with this address`;
  }

  if (!type.isActive) {
    return `${slug}: the news type is archived`;
  }

  const incompleteLocales = findIncompleteLocales(
    toTranslationsByLocale(type.translations),
    catalogTranslationPublishSchema
  );

  return incompleteLocales.length > 0
    ? `${slug}: no name in ${incompleteLocales.join(', ')}`
    : null;
};

const readTypeIds = async (db, slugs) => {
  const types = await db.newsType.findMany({
    where: { slug: { in: slugs } },
    select: {
      id: true,
      slug: true,
      isActive: true,
      translations: { select: { locale: true, name: true } },
    },
  });
  const typesBySlug = new Map(types.map(type => [type.slug, type]));
  const problems = slugs
    .map(slug => findTypeProblem(slug, typesBySlug.get(slug)))
    .filter(Boolean);

  if (problems.length > 0) {
    throw new Error(`News types are not ready: ${problems.join('; ')}.`);
  }

  return new Map(types.map(({ slug, id }) => [slug, id]));
};

export { readTypeIds };
