import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { Sidebar } from '@/components/admin/layout/sidebar/sidebar';
import { SignedInUser } from '@/components/admin/layout/signed-in-user';
import { MediaConfigProvider } from '@/components/ui/media-image/media-config-provider';
import { AdminMessages } from '@/lib/admin/messages';
import { getMediaConfig } from '@/lib/media/media-delivery';

export default async function AdminWithSidebarLayout({ children }) {
  const translate = await getTranslations(AdminMessages.SHELL);

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="flex flex-col gap-8 border-b p-4 md:w-64 md:shrink-0 md:border-e md:border-b-0">
        <p>{translate('brand')}</p>
        <Sidebar />
        <Suspense fallback={null}>
          <SignedInUser />
        </Suspense>
      </aside>
      <main className="min-w-0 flex-1 p-4">
        <MediaConfigProvider config={getMediaConfig()}>
          {children}
        </MediaConfigProvider>
      </main>
    </div>
  );
}
