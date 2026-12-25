import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { LoginForm } from '@/components/admin/auth/login-form';
import {
  SITE_BAR_LOGO_CLASS,
  SiteLogo,
} from '@/components/layout/shared/site-logo';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { getSafeNextPath } from '@/lib/auth/next-path';
import { getSession } from '@/lib/auth/session';
import { SITE_HOME_PATH } from '@/lib/site/navigation';
import { LoginField } from '@/lib/validation/auth/login-field';

const toNextValue = value => (typeof value === 'string' ? value : '');

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.LOGIN, 'title');
}

export default async function AdminLoginPage({ searchParams }) {
  const session = await getSession();
  const nextPath = toNextValue((await searchParams)[LoginField.NEXT]);

  if (session) {
    redirect(getSafeNextPath(nextPath));
  }

  const [translate, translateShell] = await Promise.all([
    getTranslations(AdminMessages.LOGIN),
    getTranslations(AdminMessages.SHELL),
  ]);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-brown px-layout-16 py-layout-96 [--focus-ring-color:var(--color-blush)]">
      <div className="flex w-full max-w-admin-sign-in flex-col gap-layout-32">
        <Link
          href={SITE_HOME_PATH}
          aria-label={translateShell('siteLink')}
          className="flex self-start text-blush"
        >
          <SiteLogo className={SITE_BAR_LOGO_CLASS} />
        </Link>
        <section className="flex flex-col gap-layout-32 bg-background p-layout-24 text-foreground [--focus-ring-color:var(--color-primary)] md:p-layout-40">
          <Heading1 className="text-card-title-large text-foreground uppercase">
            {translate('title')}
          </Heading1>
          <LoginForm next={nextPath} />
        </section>
      </div>
    </main>
  );
}
