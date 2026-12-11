import { useTranslations } from 'next-intl';

import { FormSection } from '@/components/admin/ui/form-section';
import { LocaleTabList } from '@/components/admin/ui/locale-tabs/locale-tab-list';
import { useLocaleTabs } from '@/components/admin/ui/locale-tabs/use-locale-tabs';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { FormField } from '@/components/ui/form/form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { locales } from '@/lib/i18n/locales';

function TranslationFields({
  failedSubmit,
  field,
  form,
  messagesNamespace,
  translationFields,
  translationPublishSchema,
}) {
  const t = useTranslations(messagesNamespace);
  const formT = useTranslations(AdminMessages.FORM.namespace);
  const translations = field.getFieldset();
  const { getPanelProps, tabListProps } = useLocaleTabs({
    failedSubmit,
    field,
    form,
    translationPublishSchema,
  });

  function renderPanel({ code, dir }) {
    const localeFields = translations[code].getFieldset();

    return (
      <div
        key={code}
        {...getPanelProps(code)}
        className="flex flex-col gap-brand-8"
      >
        {translationFields.map(({ name, requirementKey }) => (
          <FormField
            key={name}
            field={localeFields[name]}
            lang={code}
            dir={dir}
            label={t(`fields.${name}`)}
            requirementLabel={formT(requirementKey)}
          />
        ))}
      </div>
    );
  }

  return (
    <FormSection
      title={t('content.title')}
      scope={t('content.scope')}
      scopeVariant={BadgeVariant.BRAND}
      description={t('content.description')}
    >
      <LocaleTabList {...tabListProps} />
      {locales.map(renderPanel)}
    </FormSection>
  );
}

export { TranslationFields };
