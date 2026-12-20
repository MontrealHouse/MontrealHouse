import { getRequestConfig } from 'next-intl/server';
import { locale as getRootLocale } from 'next/root-params';

import { DATE_TIME_FORMATS } from './date-time-format';
import { defaultLocale, getEnabledLocale } from './locales';
import { TIME_ZONE } from './time-zone';

const throwIntlError = error => {
  throw error;
};

export default getRequestConfig(async ({ locale: requestedLocale }) => {
  const routeLocale = requestedLocale ?? (await getRootLocale());
  const locale = getEnabledLocale(routeLocale)?.code ?? defaultLocale;
  const { default: messages } = await import(`../../messages/${locale}.json`);

  return {
    locale,
    messages,
    timeZone: TIME_ZONE,
    formats: { dateTime: DATE_TIME_FORMATS },
    onError:
      process.env.NODE_ENV === 'development' ? throwIntlError : undefined,
  };
});
