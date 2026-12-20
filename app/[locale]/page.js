import { getLocale, getTranslations } from 'next-intl/server';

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
import { BUILDING_PIN } from '@/components/home/shared/site-map/site-map-geometry';
import { Terms } from '@/components/home/terms/terms';
import { Terraces } from '@/components/home/terraces/terraces';
import { Contacts } from '@/components/ui/contacts/contacts';
import { Reveal } from '@/components/ui/reveal/reveal';
import { StructuredData } from '@/components/ui/structured-data/structured-data';
import { HOME_PATH } from '@/lib/seo/indexable-routes';
import { getPublicMetadata } from '@/lib/seo/public-metadata';
import { getHomeStructuredData } from '@/lib/seo/site-structured-data';

export async function generateMetadata() {
  const [locale, translate] = await Promise.all([
    getLocale(),
    getTranslations('Seo'),
  ]);

  return getPublicMetadata({
    locale,
    href: HOME_PATH,
    title: translate('homeTitle'),
    description: translate('homeDescription'),
  });
}

export default async function Home() {
  const locale = await getLocale();
  const structuredData = await getHomeStructuredData(locale, BUILDING_PIN);

  return (
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <StructuredData nodes={structuredData} />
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
          <Contacts href={HOME_PATH} />
        </LeadEntryProvider>
      </Reveal>
    </main>
  );
}
