import 'server-only';

import { createFieldFailure } from '@/lib/errors/result';
import { CatalogErrorKey } from '@/lib/validation/catalog/catalog-error-key';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';

const toOtherTypesFilter = exceptId =>
  exceptId ? { typeId: { not: exceptId } } : {};

const isNameTaken = async (transaction, { locale, name, exceptId }) =>
  (await transaction.newsTypeTranslation.count({
    where: { locale, name, ...toOtherTypesFilter(exceptId) },
  })) > 0;

const findTakenNameLocale = async (transaction, { names, exceptId }) => {
  for (const [locale, name] of Object.entries(names)) {
    if (name && (await isNameTaken(transaction, { locale, name, exceptId }))) {
      return locale;
    }
  }

  return null;
};

const refuseTakenTypeNames = async (transaction, typeNames) => {
  const takenLocale = await findTakenNameLocale(transaction, typeNames);

  return takenLocale
    ? createFieldFailure(
        `${CatalogField.NAMES}.${takenLocale}`,
        CatalogErrorKey.NAME_TAKEN
      )
    : null;
};

export { refuseTakenTypeNames };
