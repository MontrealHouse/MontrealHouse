'use client';

import { useFormatter, useTranslations } from 'next-intl';

import { FormSection } from '@/components/admin/ui/form-section';
import { getSaveResultKey } from '@/components/admin/ui/get-save-result-key';
import { getSavedDates } from '@/components/admin/ui/get-saved-dates';
import { LocaleTextFields } from '@/components/admin/ui/locale-text-fields';
import { RecordForm } from '@/components/admin/ui/record-form';
import { SaveConflict } from '@/components/admin/ui/save-conflict';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useRecordForm } from '@/components/admin/ui/use-record-form';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { getAdminNewsTypePath } from '@/lib/admin/routes';
import { CatalogField } from '@/lib/validation/catalog/catalog-field';
import {
  catalogCreateSchema,
  catalogUpdateSchema,
} from '@/lib/validation/catalog/catalog-schemas';

const toDefaultValue = record =>
  record
    ? {
        [CatalogField.ID]: record.id,
        [CatalogField.SIGNATURE]: record.signature,
        [CatalogField.NAMES]: record.names,
        [CatalogField.IS_ACTIVE]: record.isActive,
      }
    : undefined;

function NewsTypeForm({ action, record = null }) {
  const translate = useTranslations(AdminMessages.NEWS_TYPES.namespace);
  const translateForm = useTranslations(AdminMessages.FORM.namespace);
  const format = useFormatter();
  const {
    currentRecord,
    fields,
    form,
    formAction,
    formErrorCode,
    formProps,
    isConflict,
    isEditing,
    isPending,
    state,
  } = useRecordForm({
    action,
    createSchema: catalogCreateSchema,
    record,
    toDefaultValue,
    updateSchema: catalogUpdateSchema,
  });
  const nameFields = fields[CatalogField.NAMES].getFieldset();
  const conflict = isConflict ? (
    <SaveConflict
      currentHref={getAdminNewsTypePath(currentRecord.id)}
      hasUnsavedChanges={form.dirty}
    />
  ) : null;
  const resultKey = getSaveResultKey({
    isDirty: form.dirty,
    isEditing,
    state,
  });
  const newNote = isEditing ? null : translate('panel.newNote');
  const resultText = resultKey ? translate(resultKey) : null;
  const dates = isEditing
    ? getSavedDates({ format, record: currentRecord, translate })
    : undefined;

  const getNameLabel = ({ shortLabel }) =>
    translate('nameLabel', { locale: shortLabel });
  const getNamePlaceholder = ({ code }) => translate(`namePlaceholder.${code}`);
  const getNameRequirementLabel = () => translateForm('required');

  return (
    <RecordForm
      errorCode={formErrorCode}
      formAction={formAction}
      formProps={formProps}
      panel={
        <SavePanel
          title={translate('panel.title')}
          formId={form.id}
          isPending={isPending}
          dates={dates}
          isSaveDisabled={isConflict}
          conflict={conflict}
          note={newNote}
          result={resultText}
        />
      }
    >
      {isEditing ? (
        <>
          <HiddenFormField field={fields[CatalogField.ID]} />
          <HiddenFormField field={fields[CatalogField.SIGNATURE]} />
        </>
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
          <div className="grid gap-x-layout-24 gap-y-layout-8 md:grid-cols-2">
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
    </RecordForm>
  );
}

export { NewsTypeForm };
