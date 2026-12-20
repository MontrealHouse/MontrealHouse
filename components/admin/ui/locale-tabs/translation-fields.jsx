import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { FormSection } from '@/components/admin/ui/form-section';
import { LocaleTabList } from '@/components/admin/ui/locale-tabs/locale-tab-list';
import { useLocaleTabs } from '@/components/admin/ui/locale-tabs/use-locale-tabs';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { FormField } from '@/components/ui/form/form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { defaultLocale, locales } from '@/lib/i18n/locales';

function TranslationFields({
  failedSubmit,
  field,
  form,
  messagesNamespace,
  translationFields,
  translationPublishSchema,
}) {
  const translate = useTranslations(messagesNamespace);
  const translateForm = useTranslations(AdminMessages.FORM.namespace);
  const translations = field.getFieldset();
  const { getPanelProps, tabListProps } = useLocaleTabs({
    failedSubmit,
    field,
    form,
    translationPublishSchema,
  });

  function renderPanel({ code }) {
    const localeField = translations[code];
    const localeFields = localeField.getFieldset();

    function renderField({
      defaultLocaleRequirementKey,
      hasHelper,
      name,
      render,
      requirementKey,
    }) {
      const helperText = hasHelper
        ? translate(`fields.${name}Helper`)
        : undefined;
      const isDefaultLocaleRequired =
        code === defaultLocale && Boolean(defaultLocaleRequirementKey);
      const fieldRequirementKey = isDefaultLocaleRequired
        ? defaultLocaleRequirementKey
        : requirementKey;
      const fieldProps = {
        field: localeFields[name],
        helperText,
        label: translate(`fields.${name}`),
        lang: code,
        requirementLabel: translateForm(fieldRequirementKey),
      };

      if (render) {
        return (
          <Fragment key={name}>
            {render({ ...fieldProps, form, resetKey: localeField.key })}
          </Fragment>
        );
      }

      return <FormField key={name} {...fieldProps} />;
    }

    return (
      <div
        key={code}
        {...getPanelProps(code)}
        className="flex flex-col gap-layout-8"
      >
        {translationFields.map(renderField)}
      </div>
    );
  }

  return (
    <FormSection
      title={translate('content.title')}
      scope={translate('content.scope')}
      scopeVariant={BadgeVariant.BRAND}
      description={translate('content.description')}
    >
      <LocaleTabList {...tabListProps} />
      {locales.map(renderPanel)}
    </FormSection>
  );
}

export { TranslationFields };
