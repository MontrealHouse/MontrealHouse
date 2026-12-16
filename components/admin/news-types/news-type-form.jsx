'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useActionState, useState } from 'react';

import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { FormSection } from '@/components/admin/ui/form-section';
import { LocaleTextFields } from '@/components/admin/ui/locale-text-fields';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';
import {
  catalogCreateSchema,
  catalogUpdateSchema,
} from '@/lib/validation/catalog/catalog-schemas';

const toDefaultValue = record =>
  record
    ? {
        [CatalogField.ID]: record.id,
        [CatalogField.NAMES]: record.names,
        [CatalogField.IS_ACTIVE]: record.isActive,
      }
    : undefined;

const toTrimmed = value => (value ?? '').trim();

const isSameAsRecord = (value, record) =>
  Boolean(value?.[CatalogField.IS_ACTIVE]) === record.isActive &&
  Object.entries(record.names).every(
    ([locale, name]) =>
      toTrimmed(value?.[CatalogField.NAMES]?.[locale]) === name
  );

function NewsTypeForm({ action, record = null }) {
  const translate = useTranslations(AdminMessages.NEWS_TYPES.namespace);
  const translateForm = useTranslations(AdminMessages.FORM.namespace);
  const format = useFormatter();
  const isEditing = record !== null;
  const [state, formAction, isPending] = useActionState(action, null);
  const currentRecord = state?.ok ? state.data.record : record;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: isEditing ? catalogUpdateSchema : catalogCreateSchema,
    defaultValue: toDefaultValue(currentRecord),
    lastResult: state?.submission ?? null,
  });
  const nameFields = fields[CatalogField.NAMES].getFieldset();
  const [dismissedResult, setDismissedResult] = useState(null);
  const isUnchanged = isEditing && isSameAsRecord(form.value, currentRecord);
  const hasUnsavedChanges = isEditing ? !isUnchanged : form.dirty;
  const resultKey = state?.data?.hasChanges ? 'panel.saved' : 'panel.noChanges';
  const hasResult =
    isEditing && Boolean(state?.ok) && dismissedResult !== state;
  const dates = isEditing
    ? [
        {
          key: 'created',
          label: translate('panel.created'),
          value: format.dateTime(currentRecord.createdAt, DateTimeFormat.DATE),
          by: currentRecord.createdByEmail,
        },
        {
          key: 'lastSaved',
          label: translate('panel.lastSaved'),
          value: format.dateTime(currentRecord.updatedAt, DateTimeFormat.DATE),
          by: currentRecord.updatedByEmail,
        },
      ]
    : undefined;

  useUnsavedChangesWarning(hasUnsavedChanges);

  const handleChange = () => {
    setDismissedResult(state);
  };

  const getNameLabel = ({ shortLabel }) =>
    translate('nameLabel', { locale: shortLabel });
  const getNamePlaceholder = ({ code }) => translate(`namePlaceholder.${code}`);
  const getNameRequirementLabel = () => translateForm('required');

  return (
    <div className="flex flex-col gap-layout-48 lg:flex-row lg:items-start">
      <form
        {...formProps}
        className="flex min-w-0 flex-1 flex-col gap-layout-32"
        onChange={handleChange}
      >
        <FormErrorAlert errorCode={form.errors?.[0]} />
        {isEditing ? (
          <input
            type="hidden"
            name={fields[CatalogField.ID].name}
            value={currentRecord.id}
          />
        ) : null}
        <fieldset
          disabled={isPending}
          inert={isPending}
          className="flex min-w-0 flex-col gap-layout-32"
        >
          <FormSection
            title={translate('names.title')}
            scope={translate('names.scope')}
            scopeVariant={BadgeVariant.BRAND}
            description={translate('names.description')}
          >
            <div className="grid gap-layout-24 md:grid-cols-2">
              <LocaleTextFields
                fields={nameFields}
                getLabel={getNameLabel}
                getPlaceholder={getNamePlaceholder}
                getRequirementLabel={getNameRequirementLabel}
              />
            </div>
          </FormSection>
          {isEditing ? (
            <FormSection
              title={translate('availability.title')}
              description={translate('availability.description')}
            >
              <CheckboxFormField
                field={fields[CatalogField.IS_ACTIVE]}
                label={translate('active')}
              />
            </FormSection>
          ) : null}
        </fieldset>
      </form>
      <SavePanel
        title={translate('panel.title')}
        formId={form.id}
        isPending={isPending}
        isSaveDisabled={isUnchanged}
        dates={dates}
      >
        {isEditing ? (
          <div role="status">
            {hasResult ? (
              <p className="bg-blush px-layout-16 py-layout-12 text-functional text-foreground">
                {translate(resultKey)}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="text-functional text-foreground">
            {translate('panel.newNote')}
          </p>
        )}
      </SavePanel>
    </div>
  );
}

export { NewsTypeForm };
