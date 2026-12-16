import { getTranslations } from 'next-intl/server';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { AdminMessages } from '@/lib/admin/messages';
import { logoutAction } from '@/lib/auth/logout-action';

async function SignOutForm() {
  const translate = await getTranslations(AdminMessages.LOGIN);

  return (
    <form action={logoutAction} className="flex shrink-0">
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
