'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useActionState, useId, useRef, useState } from 'react';

import { ConfirmDialog } from '@/components/admin/ui/confirm-dialog';
import { FormErrorAlert } from '@/components/admin/ui/form-error-alert';
import { FormSection } from '@/components/admin/ui/form-section';
import { SavePanel } from '@/components/admin/ui/save-panel';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { CheckboxFormField } from '@/components/ui/form/checkbox-form-field';
import { FormField } from '@/components/ui/form/form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { Input } from '@/components/ui/input/input';
import { AdminMessages } from '@/lib/admin/messages';
import { ADMIN_ACCOUNTS_PATH } from '@/lib/admin/routes';
import { DateTimeFormat } from '@/lib/i18n/date-time-format';
import { AccountField } from '@/lib/validation/accounts/account-field';
import {
  accountCreateSchema,
  accountUpdateSchema,
} from '@/lib/validation/accounts/account-form-schema';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

const NEW_ACCOUNT_DEFAULTS = { [AccountField.IS_ACTIVE]: true };

const resetPasswordSchema = accountUpdateSchema.shape[AccountField.PASSWORD];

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

const toDefaultValue = record =>
  record
    ? {
        [AccountField.ID]: record.id,
        [AccountField.IS_ACTIVE]: record.isActive,
      }
    : NEW_ACCOUNT_DEFAULTS;

function AccountForm({ action, record = null }) {
  const translate = useTranslations(AdminMessages.ACCOUNTS.namespace);
  const format = useFormatter();
  const roleId = useId();
  const formRef = useRef(null);
  const isResetConfirmedRef = useRef(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const isEditing = record !== null;
  const [state, formAction, isPending] = useActionState(action, null);
  const currentRecord = state?.ok ? state.data.record : record;
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: isEditing ? accountUpdateSchema : accountCreateSchema,
    defaultValue: toDefaultValue(currentRecord),
    lastResult: state?.submission ?? null,
  });
  const keys = isEditing ? EDIT_FORM_KEYS : NEW_FORM_KEYS;
  const isSaved = isEditing && Boolean(state?.ok);
  const activeDescription = isEditing
    ? translate('fields.isActiveHint')
    : undefined;
  const lastLogin = currentRecord?.lastLoginAt
    ? format.dateTime(currentRecord.lastLoginAt, DateTimeFormat.DATE_TIME)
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
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <form
        {...formProps}
        ref={formRef}
        action={formAction}
        onSubmit={handleSubmit}
        className="flex min-w-0 flex-1 flex-col gap-4"
      >
        <FormErrorAlert errorCode={form.errors?.[0]} />
        {isEditing ? (
          <>
            <input
              type="hidden"
              name={fields[AccountField.ID].name}
              value={currentRecord.id}
            />
            <input
              type="hidden"
              name={fields[AccountField.IS_ACTIVE_ON_LOAD].name}
              value={String(currentRecord.isActive)}
            />
          </>
        ) : null}
        <FormSection
          title={translate('card.title')}
          description={translate(keys.description)}
        >
          {isEditing ? (
            <Input
              type="email"
              label={translate('fields.email')}
              defaultValue={currentRecord.email}
              helperText={translate('fields.emailReadOnly')}
              disabled
            />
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
            helperText={translate('fields.roleHint')}
          >
            <p>{translate('roles.marketing')}</p>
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
        </FormSection>
      </form>
      <SavePanel
        title={translate('panel.title')}
        formId={form.id}
        isPending={isPending}
        cancelHref={ADMIN_ACCOUNTS_PATH}
        dates={dates}
      >
        {isEditing ? (
          <div role="status">
            {isSaved ? (
              <>
                <p>{translate('panel.saved')}</p>
                <p>{translate('panel.savedNote')}</p>
              </>
            ) : null}
          </div>
        ) : (
          <p>{translate('panel.newNote')}</p>
        )}
      </SavePanel>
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
        >
          <p>{translate('resetDialog.text')}</p>
        </ConfirmDialog>
      ) : null}
    </div>
  );
}

export { AccountForm };
