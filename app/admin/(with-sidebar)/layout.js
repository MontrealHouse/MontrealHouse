import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import { Sidebar } from '@/components/admin/layout/sidebar/sidebar';
import { SignedInUser } from '@/components/admin/layout/signed-in-user';
import { LeaveGuardLink } from '@/components/admin/ui/unsaved-changes/leave-guard-link';
import { UnsavedChangesProvider } from '@/components/admin/ui/unsaved-changes/unsaved-changes-provider';
import {
  SITE_BAR_LOGO_CLASS,
  SiteLogo,
} from '@/components/layout/shared/site-logo';
import { MediaConfigProvider } from '@/components/ui/media-image/media-config-provider';
import { AdminMessages } from '@/lib/admin/messages';
import { getMediaConfig } from '@/lib/media/media-delivery';
import { SITE_HOME_PATH } from '@/lib/site/navigation';

export default async function AdminWithSidebarLayout({ children }) {
  const translate = await getTranslations(AdminMessages.SHELL);

  return (
    <UnsavedChangesProvider>
      <div className="flex min-h-dvh flex-col md:flex-row">
        <aside className="flex flex-col gap-layout-32 bg-background px-layout-16 py-layout-24 text-foreground surface-dark md:sticky md:top-0 md:h-dvh md:w-64 md:shrink-0">
          <LeaveGuardLink
            href={SITE_HOME_PATH}
            aria-label={translate('siteLink')}
            className="flex self-start px-layout-12"
          >
            <SiteLogo className={SITE_BAR_LOGO_CLASS} />
          </LeaveGuardLink>
          <Sidebar />
          <Suspense fallback={null}>
            <SignedInUser />
          </Suspense>
        </aside>
        <main className="min-w-0 flex-1 bg-background p-layout-16 text-foreground [--focus-ring-color:var(--color-primary)] md:px-layout-46 md:py-layout-40">
          <MediaConfigProvider config={getMediaConfig()}>
            {children}
          </MediaConfigProvider>
        </main>
      </div>
    </UnsavedChangesProvider>
  );
}
