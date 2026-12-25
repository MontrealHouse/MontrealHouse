'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { PRIMARY_ACTION_CLASS } from '@/components/admin/ui/action-classes';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { FieldMessages } from '@/components/ui/field/field-messages';
import { FormField } from '@/components/ui/form/form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { loginAction } from '@/lib/auth/login-action';
import { cn } from '@/lib/cn';
import { ERROR_MESSAGES_NAMESPACE } from '@/lib/i18n/error-messages';
import { LoginField } from '@/lib/validation/auth/login-field';
import { loginFormSchema } from '@/lib/validation/auth/login-form-schema';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

const SUBMIT_CLASS = cn(PRIMARY_ACTION_CLASS, 'justify-center');

function LoginForm({ next }) {
  const translate = useTranslations(AdminMessages.LOGIN.namespace);
  const translateErrors = useTranslations(ERROR_MESSAGES_NAMESPACE);
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: loginFormSchema,
    lastResult: state?.submission ?? null,
  });
  const formErrorCode = form.errors?.[0];
  const formErrorText = formErrorCode
    ? translateErrors(formErrorCode, ERROR_MESSAGE_VALUES)
    : null;
  const pendingText = isPending ? translate('submitting') : null;

  return (
    <form
      {...formProps}
      action={formAction}
      className="flex flex-col gap-layout-8"
    >
      <FormField
        field={fields[LoginField.EMAIL]}
        label={translate('email')}
        type="email"
        autoComplete="username"
      />
      <div className="relative pb-layout-20">
        <FormField
          field={fields[LoginField.PASSWORD]}
          label={translate('password')}
          type="password"
          autoComplete="current-password"
        />
        <div className="absolute inset-x-0 bottom-layout-8">
          <FieldMessages
            id={form.id}
            errorText={formErrorText}
            isErrorSpaceReserved
          />
        </div>
      </div>
      <input type="hidden" name={fields[LoginField.NEXT].name} value={next} />
      <Button
        variant={ButtonVariant.SOLID}
        size={ButtonSize.SMALL}
        className={SUBMIT_CLASS}
        type="submit"
        isPending={isPending}
      >
        {translate('submit')}
      </Button>
      <p role="status" className="sr-only">
        {pendingText}
      </p>
    </form>
  );
}

export { LoginForm };
