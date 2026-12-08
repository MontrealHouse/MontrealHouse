import { getTranslations } from 'next-intl/server';

import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';

const DEFAULT_SITE_URL = 'https://montreal.ua';
const siteOrigin = new URL(process.env.SITE_URL || DEFAULT_SITE_URL).origin;
const languages = Object.fromEntries(
  routing.locales.map(locale => [
    locale,
    new URL(getPathname({ href: '/', locale }), siteOrigin).href,
  ])
);

export const metadata = {
  alternates: {
    languages: { ...languages, 'x-default': languages[routing.defaultLocale] },
  },
};

export default async function Home() {
  const translate = await getTranslations('Common');

  return (
    <main>
      <h1>{translate('siteName')}</h1>
    </main>
  );
}
