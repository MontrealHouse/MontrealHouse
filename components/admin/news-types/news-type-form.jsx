'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { FormSection } from '@/components/admin/ui/form-section';
import { getSavedDates } from '@/components/admin/ui/get-saved-dates';
import { LocaleTextFields } from '@/components/admin/ui/locale-text-fields';
import { SaveConflict } from '@/components/admin/ui/save-conflict';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { getSaveResultKey } from '@/components/admin/ui/save-result-key';
import { useUnsavedChangesWarning } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-warning';
import { BadgeVariant } from '@/components/ui/badge/badge-variant';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { getAdminNewsTypePath } from '@/lib/admin/routes';
import { ErrorCode } from '@/lib/errors/error-code';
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
  const isConflict = state?.code === ErrorCode.CONFLICT;
  const formErrorCode = isConflict ? null : form.errors?.[0];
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

  useUnsavedChangesWarning(form.dirty);

  const getNameLabel = ({ shortLabel }) =>
    translate('nameLabel', { locale: shortLabel });
  const getNamePlaceholder = ({ code }) => translate(`namePlaceholder.${code}`);
  const getNameRequirementLabel = () => translateForm('required');

  return (
    <div className="flex flex-col gap-layout-48 lg:flex-row lg:items-start">
      <form
        {...formProps}
        action={formAction}
        className="flex min-w-0 flex-1 flex-col gap-layout-32"
      >
        <FormErrorAlert errorCode={formErrorCode} />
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
      </form>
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
    </div>
  );
}

export { NewsTypeForm };
