import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { AdminMessages } from '@/lib/admin/messages';
import { logoutAction } from '@/lib/auth/logout-action';

async function SignOutForm() {
  const translate = await getTranslations(AdminMessages.LOGIN);

  return (
    <form action={logoutAction}>
      <Button variant={ButtonVariant.OUTLINE} type="submit">
        {translate('signOut')}
      </Button>
    </form>
  );
}

export { SignOutForm };
