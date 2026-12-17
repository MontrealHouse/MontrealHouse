import { useTranslations } from 'next-intl';

import { CatalogNewEntryLink } from '@/components/admin/ui/catalog/catalog-new-entry-link';
import { FormSection } from '@/components/admin/ui/form-section';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { FormField } from '@/components/ui/form/form-field';
import { SelectFormField } from '@/components/ui/form/select-form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_NEW_NEWS_TYPE_PATH } from '@/lib/admin/routes';
import { NewsField } from '@/lib/validation/news/news-field';

function NewsDetailsFields({ canManageTypes, fields, typeOptions }) {
  const translate = useTranslations(AdminMessages.NEWS_FORM.namespace);
  const translateNews = useTranslations(AdminMessages.NEWS.namespace);
  const translateForm = useTranslations(AdminMessages.FORM.namespace);
  const requirementLabel = translateForm('requiredToPublish');

  return (
    <FormSection
      title={translate('details.title')}
      scope={translate('details.scope')}
      scopeVariant={BadgeVariant.NEUTRAL}
      description={translate('details.description')}
    >
      <div className="grid gap-x-layout-24 gap-y-layout-8 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-layout-8">
          <SelectFormField
            field={fields[NewsField.TYPE_ID]}
            label={translate('fields.type')}
            placeholder={translate('fields.typePlaceholder')}
            requirementLabel={requirementLabel}
          >
            {typeOptions.map(({ isActive, label, value }) => (
              <option key={value} value={value}>
                {isActive
                  ? label
                  : translateNews('typeArchived', { name: label })}
              </option>
            ))}
          </SelectFormField>
          {canManageTypes ? (
            <CatalogNewEntryLink
              href={ADMIN_NEW_NEWS_TYPE_PATH}
              label={translate('fields.newType')}
              hint={translate('fields.newTypeHint')}
            />
          ) : null}
        </div>
        <FormField
          field={fields[NewsField.PUBLISHED_ON]}
          type="date"
          label={translate('fields.publishedOn')}
          helperText={translate('fields.publishedOnHelper')}
          requirementLabel={requirementLabel}
        />
      </div>
    </FormSection>
  );
}

export { NewsDetailsFields };
