import { getTranslations } from 'next-intl/server';

import { SignOutForm } from '@/components/admin/auth/sign-out-form';
import { AdminMessages } from '@/lib/admin/messages';
import { ROLE_LABEL_KEYS } from '@/lib/admin/role-label-keys';
import { getSession } from '@/lib/auth/session';

const toInitial = email => email.charAt(0).toUpperCase();

async function SignedInUser() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const translate = await getTranslations(AdminMessages.ACCOUNTS);
  const { email, role } = session.user;

  return (
    <div className="flex items-center gap-layout-12 border-t border-line pt-layout-16">
      <span
        aria-hidden="true"
        className="flex size-layout-40 shrink-0 items-center justify-center bg-foreground text-functional text-background"
      >
        {toInitial(email)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-functional text-foreground">
          {translate(ROLE_LABEL_KEYS[role])}
        </p>
        <p className="truncate text-fine text-muted" title={email}>
          {email}
        </p>
      </div>
      <SignOutForm />
    </div>
  );
}

export { SignedInUser };
