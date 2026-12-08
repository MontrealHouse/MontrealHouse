import { getRequestConfig } from 'next-intl/server';
import { locale as getRootLocale } from 'next/root-params';

import { defaultLocale, getEnabledLocale } from './locales';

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
    onError:
      process.env.NODE_ENV === 'development' ? throwIntlError : undefined,
  };
});
