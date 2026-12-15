import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { LocaleSwitcher } from '@/components/layout/locale-switcher';
import { VisitEntryRecorder } from '@/components/layout/visit-entry-recorder';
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
          <Suspense>
            <LocaleSwitcher />
          </Suspense>
          {children}
          <VisitEntryRecorder />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
