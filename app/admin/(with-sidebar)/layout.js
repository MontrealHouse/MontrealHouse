import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { Sidebar } from '@/components/admin/layout/sidebar/sidebar';
import { SignedInUser } from '@/components/admin/layout/signed-in-user';
import { SHELL_MESSAGES } from '@/lib/admin/messages';

export default async function AdminWithSidebarLayout({ children }) {
  const t = await getTranslations(SHELL_MESSAGES);

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="flex flex-col gap-8 border-b p-4 md:w-64 md:shrink-0 md:border-e md:border-b-0">
        <p>{t('brand')}</p>
        <Sidebar />
        <Suspense fallback={null}>
          <SignedInUser />
        </Suspense>
      </aside>
      <main className="min-w-0 flex-1 p-4">{children}</main>
    </div>
  );
}
