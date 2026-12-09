import { getTranslations } from 'next-intl/server';

import { SignOutForm } from '@/components/admin/auth/sign-out-form';
import { SHELL_MESSAGES } from '@/lib/admin/messages';
import { getSession } from '@/lib/auth/session';

async function SignedInUser() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const t = await getTranslations(SHELL_MESSAGES);
  const { email } = session.user;

  return (
    <div className="flex flex-col gap-2 border-t pt-4">
      <p>{t('signedInAs')}</p>
      <p className="truncate" title={email}>
        {email}
      </p>
      <SignOutForm />
    </div>
  );
}

export { SignedInUser };
