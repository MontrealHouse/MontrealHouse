'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { Alert } from '@/components/ui/alert/alert';
import { Button } from '@/components/ui/button/button';
import { FormField } from '@/components/ui/form/form-field';
import { useAppForm } from '@/components/ui/form/use-app-form';
import { AdminMessages } from '@/lib/admin/messages';
import { loginAction } from '@/lib/auth/login-action';
import { LoginField } from '@/lib/validation/auth/login-field';
import { loginFormSchema } from '@/lib/validation/auth/login-form-schema';
import { ERROR_MESSAGE_VALUES } from '@/lib/validation/error-message-values';

function LoginForm({ next }) {
  const translate = useTranslations(AdminMessages.LOGIN.namespace);
  const translateErrors = useTranslations('Errors');
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [form, fields, formProps] = useAppForm({
    action: formAction,
    schema: loginFormSchema,
    lastResult: state?.submission ?? null,
  });
  const formErrorCode = form.errors?.[0];
  const pendingText = isPending ? translate('submitting') : null;

  return (
    <form {...formProps} action={formAction} className="flex flex-col gap-4">
      <FormField
        field={fields[LoginField.EMAIL]}
        label={translate('email')}
        type="email"
        autoComplete="username"
      />
      <FormField
        field={fields[LoginField.PASSWORD]}
        label={translate('password')}
        type="password"
        autoComplete="current-password"
      />
      <input type="hidden" name={fields[LoginField.NEXT].name} value={next} />
      {formErrorCode ? (
        <Alert>{translateErrors(formErrorCode, ERROR_MESSAGE_VALUES)}</Alert>
      ) : null}
      <Button type="submit" isPending={isPending}>
        {translate('submit')}
      </Button>
      <p role="status" className="sr-only">
        {pendingText}
      </p>
    </form>
  );
}

export { LoginForm };
