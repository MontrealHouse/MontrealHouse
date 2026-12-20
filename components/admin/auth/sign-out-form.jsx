'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';

import { useUnsavedChangesContext } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-context';
import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { logoutAction } from '@/lib/auth/logout-action';

function SignOutForm() {
  const translate = useTranslations(AdminMessages.LOGIN.namespace);
  const formRef = useRef(null);
  const { hasUnsavedChanges, requestLeave } = useUnsavedChangesContext();

  const handleSubmit = event => {
    if (hasUnsavedChanges()) {
      event.preventDefault();
      requestLeave(() => formRef.current?.requestSubmit());
    }
  };

  return (
    <form
      ref={formRef}
      action={logoutAction}
      className="flex shrink-0"
      onSubmit={handleSubmit}
    >
      <Button
        variant={ButtonVariant.ICON}
        type="submit"
        aria-label={translate('signOut')}
        className="border-foreground"
      >
        <AdminIcon name={AdminIconName.LOG_OUT} size={IconSize.SIZE_18} />
      </Button>
    </form>
  );
}

export { SignOutForm };
