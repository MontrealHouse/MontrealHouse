import 'server-only';

const TRANSLATIONS_KEY = 'translations';

const toKeys = (...records) => [
  ...new Set(records.flatMap(record => Object.keys(record ?? {}))),
];

const isSameValue = (first, second) =>
  JSON.stringify(first) === JSON.stringify(second);

const hasChanges = changes => Object.keys(changes).length > 0;

const toFieldDiffs = fields =>
  Object.fromEntries(
    Object.entries(fields).map(([field, to]) => [field, { to }])
  );

const toFieldChanges = (before = {}, after = {}) =>
  Object.fromEntries(
    toKeys(before, after)
      .map(field => [field, before[field] ?? null, after[field] ?? null])
      .filter(([, from, to]) => !isSameValue(from, to))
      .map(([field, from, to]) => [field, { from, to }])
  );

const toTranslationChanges = (before, after) =>
  Object.fromEntries(
    toKeys(before[TRANSLATIONS_KEY], after[TRANSLATIONS_KEY])
      .map(locale => [
        locale,
        toFieldChanges(
          before[TRANSLATIONS_KEY][locale],
          after[TRANSLATIONS_KEY][locale]
        ),
      ])
      .filter(([, changes]) => hasChanges(changes))
  );

const toSharedChanges = (before, after) =>
  Object.fromEntries(
    toKeys(before, after)
      .filter(
        field =>
          field !== TRANSLATIONS_KEY &&
          !isSameValue(before[field], after[field])
      )
      .map(field => [field, { from: before[field], to: after[field] }])
  );

const toUpdateDiff = (before, after) => {
  const translations = toTranslationChanges(before, after);
  const translationsChange = hasChanges(translations) ? { translations } : {};

  return { ...toSharedChanges(before, after), ...translationsChange };
};

const toCreateDiff = ({ translations, ...fields }) => ({
  ...toFieldDiffs(fields),
  translations: Object.fromEntries(
    Object.entries(translations).map(([locale, row]) => [
      locale,
      toFieldDiffs(row),
    ])
  ),
});

export { hasChanges, toCreateDiff, toUpdateDiff };
