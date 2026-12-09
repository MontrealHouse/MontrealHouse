import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button/button';
import { LOGIN_MESSAGES } from '@/lib/admin/messages';
import { logoutAction } from '@/lib/auth/logout-action';

async function SignOutForm() {
  const t = await getTranslations(LOGIN_MESSAGES);

  return (
    <form action={logoutAction}>
      <Button type="submit">{t('signOut')}</Button>
    </form>
  );
}

export { SignOutForm };
