import 'server-only';

import { toTranslationsByLocale } from '@/lib/admin/entity/translation-rows';
import { defaultLocale } from '@/lib/i18n/locales';
import { catalogTranslationPublishSchema } from '@/lib/validation/catalog/catalog-name-schemas';
import { findIncompleteLocales } from '@/lib/validation/publication-schemas';

const TYPE_NAME_SELECT = {
  translations: {
    where: { locale: defaultLocale },
    select: { locale: true, name: true },
  },
};

const toTypeName = ({ translations }) =>
  translations.find(({ locale }) => locale === defaultLocale)?.name ?? null;

const hasAllTypeNames = translations =>
  findIncompleteLocales(
    toTranslationsByLocale(translations),
    catalogTranslationPublishSchema
  ).length === 0;

export { hasAllTypeNames, toTypeName, TYPE_NAME_SELECT };
