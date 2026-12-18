import { LeadEntryProvider } from '@/components/forms/lead-form/lead-entry-provider';
import { About } from '@/components/home/about/about';
import { Advantages } from '@/components/home/advantages/advantages';
import { Apartments } from '@/components/home/apartments/apartments';
import { Architecture } from '@/components/home/architecture/architecture';
import { Developer } from '@/components/home/developer/developer';
import { Hero } from '@/components/home/hero/hero';
import { Lifestyle } from '@/components/home/lifestyle/lifestyle';
import { Lobby } from '@/components/home/lobby/lobby';
import { Location } from '@/components/home/location/location';
import { News } from '@/components/home/news/news';
import { Parking } from '@/components/home/parking/parking';
import { Terms } from '@/components/home/terms/terms';
import { Terraces } from '@/components/home/terraces/terraces';
import { Contacts } from '@/components/ui/contacts/contacts';
import { Reveal } from '@/components/ui/reveal/reveal';
import { toLanguageAlternates } from '@/lib/i18n/site-url';

const HOME_PATH = '/';

export const metadata = {
  alternates: { languages: toLanguageAlternates(HOME_PATH) },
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
