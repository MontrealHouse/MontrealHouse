'use client';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';
import { defaultLocale, getEnabledLocale } from '@/lib/i18n/locales';

import './globals.css';

const COPY = {
  title: 'Щось пішло не так',
  retry: 'Спробувати ще раз',
  home: 'На головну',
};

export default function GlobalError({ error, retry }) {
  return (
    <html lang={defaultLocale} dir={getEnabledLocale(defaultLocale).dir}>
      <body>
        <ErrorScreen copy={COPY} digest={error?.digest} onRetry={retry} />
      </body>
    </html>
  );
}
