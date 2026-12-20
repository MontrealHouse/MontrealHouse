import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import { interTight } from '@/lib/fonts';
import { defaultLocale, getEnabledLocale } from '@/lib/i18n/locales';

import '../globals.css';

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }) {
  const language = getEnabledLocale(defaultLocale);
  const { Admin, Errors } = await getMessages({ locale: defaultLocale });

  return (
    <html
      lang={language.code}
      dir={language.dir}
      className={interTight.variable}
    >
      <body>
        <NextIntlClientProvider
          locale={language.code}
          messages={{ Admin, Errors }}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
