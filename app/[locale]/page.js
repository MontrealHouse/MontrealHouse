import { LeadEntryProvider } from '@/components/forms/lead-form/lead-entry-provider';
import { About } from '@/components/home/about/about';
import { Advantages } from '@/components/home/advantages/advantages';
import { Apartments } from '@/components/home/apartments/apartments';
import { Architecture } from '@/components/home/architecture/architecture';
import { Contacts } from '@/components/home/contacts/contacts';
import { Developer } from '@/components/home/developer/developer';
import { Hero } from '@/components/home/hero/hero';
import { Lifestyle } from '@/components/home/lifestyle/lifestyle';
import { Lobby } from '@/components/home/lobby/lobby';
import { Location } from '@/components/home/location/location';
import { News } from '@/components/home/news/news';
import { Parking } from '@/components/home/parking/parking';
import { Reveal } from '@/components/home/shared/reveal';
import { Terms } from '@/components/home/terms/terms';
import { Terraces } from '@/components/home/terraces/terraces';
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

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <Reveal>
        <LeadEntryProvider>
          <Hero />
          <About />
          <Location />
          <Lifestyle />
          <Architecture />
          <Lobby />
          <Advantages />
          <Terraces />
          <Apartments />
          <Parking />
          <Terms />
          <Developer />
          <News />
          <Contacts />
        </LeadEntryProvider>
      </Reveal>
    </main>
  );
}
