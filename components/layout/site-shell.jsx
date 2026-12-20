import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';

import { SiteFooter } from '@/components/layout/site-footer/site-footer';
import { SiteHeader } from '@/components/layout/site-header/site-header';
import { VisitEntryRecorder } from '@/components/layout/visit-entry-recorder';
import { MediaConfigProvider } from '@/components/ui/media-image/media-config-provider';
import { interTight } from '@/lib/fonts';
import { getMediaConfig } from '@/lib/media/media-delivery';

async function SiteShell({ children, language }) {
  const { Common, Errors, Landing } = await getMessages({
    locale: language.code,
  });
  const { address, hours } = Landing.contacts;
  const translate = await getTranslations({
    locale: language.code,
    namespace: 'Landing',
  });

  return (
    <html
      lang={language.code}
      dir={language.dir}
      className={interTight.variable}
    >
      <body className="bg-background text-body text-foreground antialiased">
        <NextIntlClientProvider
          locale={language.code}
          messages={{
            Common,
            Errors,
            Landing: {
              skipToContent: Landing.skipToContent,
              contacts: { address, hours },
            },
          }}
        >
          <div className="contents" data-public-site-chrome="">
            <a
              className="sr-only bg-grey text-foreground focus:not-sr-only focus:fixed focus:inset-s-layout-8 focus:inset-bs-layout-8 focus:z-100 focus:px-layout-16 focus:py-layout-12 focus:underline"
              href="#main"
            >
              {translate('skipToContent')}
            </a>
            <SiteHeader />
          </div>
          <MediaConfigProvider config={getMediaConfig()}>
            {children}
          </MediaConfigProvider>
          <div className="contents" data-public-site-chrome="">
            <SiteFooter />
          </div>
          <VisitEntryRecorder />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export { SiteShell };
