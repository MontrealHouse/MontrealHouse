import { useId, useState } from 'react';

import { useNewFailedSubmit } from '@/components/admin/ui/use-new-failed-submit';
import { defaultLocale, locales } from '@/lib/i18n/locales';
import { findIncompleteLocales } from '@/lib/validation/publication-schemas';

const findErrorLocales = (errors, fieldName) => {
  const errorNames = Object.keys(errors ?? {});

  return locales
    .map(({ code }) => code)
    .filter(code =>
      errorNames.some(name => name.startsWith(`${fieldName}.${code}.`))
    );
};

const pickLocale = (errorLocales, selectedLocale) =>
  errorLocales.length === 0 || errorLocales.includes(selectedLocale)
    ? selectedLocale
    : errorLocales[0];

function useLocaleTabs({
  failedSubmit,
  field,
  form,
  translationPublishSchema,
}) {
  const baseId = useId();
  const [selectedLocale, setSelectedLocale] = useState(() =>
    pickLocale(findErrorLocales(failedSubmit.errors, field.name), defaultLocale)
  );

  const handleNewFailedSubmit = errors => {
    setSelectedLocale(
      pickLocale(findErrorLocales(errors, field.name), selectedLocale)
    );
  };

  useNewFailedSubmit(failedSubmit, handleNewFailedSubmit);

  const getTabId = code => `${baseId}-tab-${code}`;
  const getPanelId = code => `${baseId}-panel-${code}`;

  const getPanelProps = code => ({
    'aria-labelledby': getTabId(code),
    hidden: code !== selectedLocale,
    id: getPanelId(code),
    role: 'tabpanel',
  });

  return {
    getPanelProps,
    tabListProps: {
      errorLocales: findErrorLocales(form.allErrors, field.name),
      getPanelId,
      getTabId,
      incompleteLocales: findIncompleteLocales(
        field.value ?? {},
        translationPublishSchema
      ),
      onSelect: setSelectedLocale,
      selectedLocale,
    },
  };
}

export { useLocaleTabs };
