import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { SiteHeader } from '@/components/layout/site-header/site-header';
import { interTight } from '@/lib/fonts';
import { getEnabledLocale } from '@/lib/i18n/locales';
import { routing } from '@/lib/i18n/routing';

import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetadata() {
  const translate = await getTranslations('Common');

  return { title: translate('siteName') };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const language = getEnabledLocale(locale);

  if (!language) {
    notFound();
  }

  const { Common, Errors } = await getMessages();
  const translate = await getTranslations('Landing');

  return (
    <html
      lang={language.code}
      dir={language.dir}
      className={interTight.variable}
    >
      <body className="bg-background text-body text-foreground antialiased">
        <NextIntlClientProvider
          locale={language.code}
          messages={{ Common, Errors }}
        >
          <a
            className="sr-only bg-grey text-foreground focus:not-sr-only focus:fixed focus:inset-s-layout-8 focus:inset-bs-layout-8 focus:z-100 focus:px-layout-16 focus:py-layout-12 focus:underline"
            href="#main"
          >
            {translate('skipToContent')}
          </a>
          <SiteHeader />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
