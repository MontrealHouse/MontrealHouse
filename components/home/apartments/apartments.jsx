import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';

import {
  APARTMENT_CATALOGUE_URL,
  APARTMENTS_ACTIONS_KEY,
  APARTMENTS_BLOCK_NUMBER,
  APARTMENTS_TILES,
} from './apartments-data';
import { ApartmentsGallery } from './apartments-gallery';

import styles from './apartments.module.css';

const getModuleUrl = () => {
  const configuredUrl = URL.parse(
    process.env.NEXT_PUBLIC_APARTMENT_MODULE_URL ?? ''
  );
  return configuredUrl?.protocol === 'https:'
    ? configuredUrl.href
    : APARTMENT_CATALOGUE_URL;
};

async function Apartments() {
  const translate = await getTranslations('Landing.apartments');
  const tiles = APARTMENTS_TILES.map(({ key, roomType, ...tile }) => {
    if (key === APARTMENTS_ACTIONS_KEY) {
      return { key, ...tile };
    }

    return {
      key,
      ...tile,
      room: translate(`roomTypes.${roomType}`),
      area: translate(`plans.${key}.area`),
      imageAlt: translate(`plans.${key}.imageAlt`),
    };
  });
  const labels = {
    areaUnit: translate('areaUnit'),
    chooseApartment: translate('label'),
    chooseParking: translate('chooseParking'),
    close: translate('dialog.close'),
    requestCall: translate('dialog.requestCall'),
    facts: {
      floor: translate('facts.floor'),
      floorNote: translate('facts.floorNote'),
      section: translate('facts.section'),
      status: translate('facts.status'),
      statusNote: translate('facts.statusNote'),
      unknownValue: translate('facts.unknownValue'),
    },
  };

  return (
    <Section
      id="apartments"
      titleId="apts-title"
      spacing={SectionSpacing.NONE}
      className={cn(styles.section, 'overflow-clip')}
    >
      <div className={styles.heading}>
        <div className={styles.headingMain}>
          <SectionLabel className={styles.eyebrow}>
            <span>{APARTMENTS_BLOCK_NUMBER}</span>
            <span>{translate('label')}</span>
          </SectionLabel>
          <Heading2 id="apts-title">
            <RevealLine>{translate('title')}</RevealLine>
          </Heading2>
        </div>
        <RevealBlock className={cn(styles.intro, 'text-body text-muted')}>
          {translate('intro')}
        </RevealBlock>
      </div>
      <Heading3 className={styles.layoutsTitle}>
        {translate('layoutsTitle')}
      </Heading3>
      <ApartmentsGallery
        tiles={tiles}
        labels={labels}
        moduleUrl={getModuleUrl()}
      />
    </Section>
  );
}

export { Apartments };
