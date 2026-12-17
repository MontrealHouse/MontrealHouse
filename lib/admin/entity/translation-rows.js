import 'server-only';

const keepRow = row => row;

const toTranslationRows = (translations, toRowData = keepRow) =>
  Object.entries(translations).map(([locale, row]) => ({
    locale,
    ...toRowData(row),
  }));

const toTranslationsByLocale = translations =>
  Object.fromEntries(translations.map(({ locale, ...row }) => [locale, row]));

const writeTranslationRows = async (
  transaction,
  { model, parentKey, uniqueKey, toData },
  { id, translations }
) => {
  const rows = toTranslationRows(translations, toData);

  await transaction[model].deleteMany({
    where: {
      [parentKey]: id,
      locale: { notIn: rows.map(({ locale }) => locale) },
    },
  });

  for (const { locale, ...fields } of rows) {
    await transaction[model].upsert({
      where: { [uniqueKey]: { [parentKey]: id, locale } },
      create: { [parentKey]: id, locale, ...fields },
      update: fields,
    });
  }
};

export { toTranslationRows, toTranslationsByLocale, writeTranslationRows };
