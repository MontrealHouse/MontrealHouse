import { useTranslations } from 'next-intl';

import { FormField } from '@/components/ui/form/form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { locales } from '@/lib/i18n/locales';

const IN_PREPARATION_CLASS = 'border-dashed bg-transparent';

function LocaleTextFields({
  disabled = false,
  fields,
  getLabel,
  getPlaceholder,
  getRequirementLabel,
  placeholder,
}) {
  const translate = useTranslations(AdminMessages.LOCALE_TABS.namespace);

  return locales.map(locale => {
    const isInPreparation = !locale.isEnabled;
    const requirementLabel = isInPreparation
      ? translate('inPreparation')
      : getRequirementLabel(locale);
    const inputClassName = isInPreparation ? IN_PREPARATION_CLASS : undefined;

    return (
      <FormField
        key={locale.code}
        className={inputClassName}
        disabled={disabled}
        field={fields[locale.code]}
        lang={locale.code}
        placeholder={getPlaceholder?.(locale) ?? placeholder}
        label={getLabel(locale)}
        requirementLabel={requirementLabel}
      />
    );
  });
}

export { LocaleTextFields };
