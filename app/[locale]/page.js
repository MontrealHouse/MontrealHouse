import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';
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
  const translateCommon = await getTranslations('Common');
  const translateLanding = await getTranslations('Landing');

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:underline" href="#main">
        {translateLanding('skipToContent')}
      </a>
      <main id="main" tabIndex={-1}>
        <Section id="top" titleId="hero-title">
          <h1 id="hero-title">{translateCommon('siteName')}</h1>
        </Section>
      </main>
    </>
  );
}
