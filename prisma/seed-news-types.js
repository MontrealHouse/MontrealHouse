import { requireLocales } from './seed-translations.js';

const NEWS_TYPES = [
  {
    slug: 'construction-progress',
    names: { uk: 'Динаміка будівництва', en: 'Construction progress' },
  },
  { slug: 'offer', names: { uk: 'Пропозиція', en: 'Offer' } },
  { slug: 'news', names: { uk: 'Новина', en: 'News' } },
];

const toLocaleError = slug => (locale, reason) =>
  new Error(`News type ${slug}, locale ${locale}: ${reason}.`);

const toTranslationRows = names =>
  Object.entries(names).map(([locale, name]) => ({ locale, name }));

const createNewsTypeIfMissing = async (db, { slug, names }, order) => {
  const existing = await db.newsType.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (existing) {
    return false;
  }

  await db.newsType.create({
    data: {
      slug,
      order,
      translations: { create: toTranslationRows(names) },
    },
    select: { id: true },
  });

  return true;
};

const seedNewsTypes = async db => {
  for (const { slug, names } of NEWS_TYPES) {
    requireLocales(names, toLocaleError(slug));
  }

  let created = 0;

  for (const [index, newsType] of NEWS_TYPES.entries()) {
    if (await createNewsTypeIfMissing(db, newsType, index + 1)) {
      created += 1;
    }
  }

  return { created, unchanged: NEWS_TYPES.length - created };
};

export { seedNewsTypes };
