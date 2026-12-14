import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

import { LOCATION_PARAGRAPH_KEYS } from './location-data';

async function Location() {
  const translate = await getTranslations('Landing.location');

  return (
    <Section id="location" titleId="loc-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <h2 id="loc-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      {LOCATION_PARAGRAPH_KEYS.map(key => (
        <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
      ))}
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('openLocation')}
      </Button>
      <div data-slot="location-map" />
    </Section>
  );
}

export { Location };
