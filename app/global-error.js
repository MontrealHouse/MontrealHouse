'use client';

import { NextIntlClientProvider } from 'next-intl';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { interTight } from '@/lib/fonts';
import { defaultLocale, getEnabledLocale } from '@/lib/i18n/locales';
import ukrainian from '@/messages/uk.json';

import './globals.css';

const { address, hours } = ukrainian.Landing.contacts;
const messages = {
  Common: ukrainian.Common,
  Errors: { serverErrorPage: ukrainian.Errors.serverErrorPage },
  Landing: {
    skipToContent: ukrainian.Landing.skipToContent,
    contacts: { address, hours },
  },
};

export default function GlobalError({ retry }) {
  return (
    <html
      lang={defaultLocale}
      dir={getEnabledLocale(defaultLocale).dir}
      className={interTight.variable}
    >
      <body className="bg-background text-body text-foreground antialiased">
        <NextIntlClientProvider locale={defaultLocale} messages={messages}>
          <ErrorScreen onRetry={retry} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
