import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';

import { LoginForm } from '@/components/admin/auth/login-form';
import { LOGIN_MESSAGES } from '@/lib/admin/messages';
import { getSafeNextPath } from '@/lib/auth/next-path';
import { getSession } from '@/lib/auth/session';
import { LoginField } from '@/lib/validation/auth/login-field';

const toNextValue = value => (typeof value === 'string' ? value : '');

export async function generateMetadata() {
  const t = await getTranslations(LOGIN_MESSAGES);

  return { title: t('title') };
}

export default async function AdminLoginPage({ searchParams }) {
  const session = await getSession();
  const next = toNextValue((await searchParams)[LoginField.NEXT]);

  if (session) {
    redirect(getSafeNextPath(next));
  }

  const t = await getTranslations(LOGIN_MESSAGES);

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 py-24">
      <h1>{t('title')}</h1>
      <LoginForm next={next} />
    </main>
  );
}
