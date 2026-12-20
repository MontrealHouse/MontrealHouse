import { getLocale, getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { SectionLabel } from '@/components/home/shared/section-label';
import {
  SITE_MAP_LABEL_KEYS,
  SITE_MAP_URL,
} from '@/components/home/shared/site-map/site-map-data';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';

import { LOCATION_PARAGRAPH_KEYS } from './location-data';
import { LocationMap } from './location-map';

import styles from './location-map.module.css';

const MAP_LINK_ID = 'location-map-link';

async function Location() {
  const [translate, locale] = await Promise.all([
    getTranslations('Landing.location'),
    getLocale(),
  ]);
  const mapLabels = Object.fromEntries(
    SITE_MAP_LABEL_KEYS.map(key => [key, translate(`map.${key}`)])
  );

  return (
    <Section
      isContained
      id="location"
      titleId="loc-title"
      spacing={SectionSpacing.NONE}
      className={cn(styles.section, 'grid lg:grid-cols-8')}
    >
      <div
        className={cn(styles.copy, 'grid min-w-0 content-start lg:col-span-3')}
      >
        <SectionLabel className={styles.label}>
          {translate('label')}
        </SectionLabel>
        <Heading2 id="loc-title" className={styles.heading}>
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <div
          className={cn(styles.copy, 'grid text-body')}
          style={{ maxInlineSize: '46ch' }}
        >
          <Paragraphs
            paragraphKeys={LOCATION_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
        <LinkButton
          href={SITE_MAP_URL}
          id={MAP_LINK_ID}
          variant={ButtonVariant.OUTLINE}
          hasArrow
          className={cn(styles.action, 'justify-self-start')}
        >
          {translate('openLocation')}
        </LinkButton>
      </div>
      <LocationMap
        fallbackFocusId={MAP_LINK_ID}
        labels={mapLabels}
        locale={locale}
      />
    </Section>
  );
}

export { Location };
