'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useId, useRef, useState } from 'react';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { ConfirmDialogTone } from '@/components/admin/ui/confirm-dialog-tone';
import { FormSection } from '@/components/admin/ui/form-section';
import { RecordForm } from '@/components/admin/ui/record-form';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { useRecordForm } from '@/components/admin/ui/use-record-form';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { FormField } from '@/components/ui/form/form-field';
import { HiddenFormField } from '@/components/ui/form/hidden-form-field';
import { AdminMessages } from '@/lib/admin/messages';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';
import { AccountField } from '@/lib/validation/accounts/account-field';
import {
  accountCreateSchema,
  accountUpdateSchema,
} from '@/lib/validation/accounts/account-form-schema';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

const NEW_ACCOUNT_DEFAULTS = { [AccountField.IS_ACTIVE]: true };
const READ_ONLY_FIELD_CLASS = 'pb-layout-20';

const NEW_FORM_KEYS = {
  description: 'card.newDescription',
  password: 'fields.firstPassword',
  passwordHint: 'fields.firstPasswordHint',
  passwordRequirement: 'fields.required',
};

const EDIT_FORM_KEYS = {
  description: 'card.editDescription',
  password: 'fields.resetPassword',
  passwordHint: 'fields.resetPasswordHint',
  passwordRequirement: 'fields.optional',
};

const resetPasswordSchema = accountUpdateSchema.shape[AccountField.PASSWORD];

const toDefaultValue = record =>
  record
    ? {
        [AccountField.ID]: record.id,
        [AccountField.IS_ACTIVE]: record.isActive,
        [AccountField.IS_ACTIVE_ON_LOAD]: String(record.isActive),
      }
    : NEW_ACCOUNT_DEFAULTS;

function AccountForm({ action, record = null }) {
  const translate = useTranslations(AdminMessages.ACCOUNTS.namespace);
  const format = useFormatter();
  const emailId = useId();
  const roleId = useId();
  const formRef = useRef(null);
  const isResetConfirmedRef = useRef(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const {
    currentRecord,
    fields,
    form,
    formAction,
    formErrorCode,
    formProps,
    isEditing,
    isPending,
    state,
  } = useRecordForm({
    action,
    createSchema: accountCreateSchema,
    record,
    toDefaultValue,
    updateSchema: accountUpdateSchema,
  });
  const keys = isEditing ? EDIT_FORM_KEYS : NEW_FORM_KEYS;
  const isSaved = isEditing && Boolean(state?.ok);
  const newNote = isEditing ? null : translate('panel.newNote');
  const savedResult = isSaved ? (
    <>
      <p>{translate('panel.saved')}</p>
      <p>{translate('panel.savedNote')}</p>
    </>
  ) : null;
  const roleHint = isEditing ? undefined : translate('fields.roleHint');
  const activeDescription = isEditing
    ? translate('fields.isActiveHint')
    : undefined;
  const lastLogin = currentRecord?.lastLoginAt
    ? format.dateTime(currentRecord.lastLoginAt, DateTimeFormat.DATE)
    : translate('neverSignedIn');
  const dates = isEditing
    ? [
        {
          key: 'created',
          label: translate('panel.created'),
          value: format.dateTime(currentRecord.createdAt, DateTimeFormat.DATE),
        },
        {
          key: 'lastLogin',
          label: translate('panel.lastLogin'),
          value: lastLogin,
        },
      ]
    : undefined;

  const handleSubmit = event => {
    const password = new FormData(event.currentTarget).get(
      AccountField.PASSWORD
    );
    const isConfirmationRequired =
      isEditing &&
      Boolean(password) &&
      resetPasswordSchema.safeParse(password).success &&
      !isResetConfirmedRef.current;

    if (isConfirmationRequired) {
      event.preventDefault();
      setIsResetDialogOpen(true);
      return;
    }

    isResetConfirmedRef.current = false;
    formProps.onSubmit(event);
  };

  const handleResetClose = () => setIsResetDialogOpen(false);

  const handleResetConfirm = () => {
    isResetConfirmedRef.current = true;
    setIsResetDialogOpen(false);
    formRef.current.requestSubmit();
  };

  return (
    <>
      <RecordForm
        ref={formRef}
        errorCode={formErrorCode}
        formAction={formAction}
        formProps={formProps}
        onSubmit={handleSubmit}
        panel={
          <SavePanel
            title={translate('panel.title')}
            formId={form.id}
            isPending={isPending}
            dates={dates}
            note={newNote}
            result={savedResult}
          />
        }
      >
        {isEditing ? (
          <>
            <HiddenFormField field={fields[AccountField.ID]} />
            <HiddenFormField field={fields[AccountField.IS_ACTIVE_ON_LOAD]} />
          </>
        ) : null}
        <FormSection
          title={translate('card.title')}
          description={translate(keys.description)}
        >
          <div className="flex flex-col gap-layout-8">
            {isEditing ? (
              <FieldFrame
                id={emailId}
                isFormField={false}
                label={translate('fields.email')}
                className={READ_ONLY_FIELD_CLASS}
              >
                <p className="text-functional text-foreground">
                  {currentRecord.email}
                </p>
              </FieldFrame>
            ) : (
              <FormField
                field={fields[AccountField.EMAIL]}
                type="email"
                autoComplete="off"
                label={translate('fields.email')}
                requirementLabel={translate('fields.required')}
              />
            )}
            <FieldFrame
              id={roleId}
              isFormField={false}
              label={translate('fields.role')}
              helperText={roleHint}
              className={READ_ONLY_FIELD_CLASS}
            >
              <p className="text-functional text-foreground">
                {translate('roles.marketing')}
              </p>
            </FieldFrame>
            <FormField
              field={fields[AccountField.PASSWORD]}
              type="password"
              autoComplete="new-password"
              label={translate(keys.password)}
              requirementLabel={translate(keys.passwordRequirement)}
              helperText={translate(keys.passwordHint, ERROR_MESSAGE_VALUES)}
            />
            <CheckboxFormField
              field={fields[AccountField.IS_ACTIVE]}
              label={translate('fields.isActive')}
              description={activeDescription}
            />
          </div>
        </FormSection>
      </RecordForm>
      {isEditing ? (
        <ConfirmDialog
          isOpen={isResetDialogOpen}
          onClose={handleResetClose}
          onConfirm={handleResetConfirm}
          title={translate('resetDialog.title')}
          entityLabel={translate('resetDialog.entity', {
            email: currentRecord.email,
          })}
          confirmLabel={translate('resetDialog.confirm')}
          tone={ConfirmDialogTone.WARNING}
        >
          <p>{translate('resetDialog.text')}</p>
        </ConfirmDialog>
      ) : null}
    </>
  );
}

export { AccountForm };
