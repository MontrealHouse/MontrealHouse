import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

import { LOCATION_PARAGRAPH_KEYS } from './location-data';

async function Location() {
  const translate = await getTranslations('Landing.location');

  return (
    <Section id="location" titleId="loc-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="loc-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <Paragraphs
        paragraphKeys={LOCATION_PARAGRAPH_KEYS}
        translate={translate}
      />
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('openLocation')}
      </Button>
      <div data-slot="location-map" />
    </Section>
  );
}

export { Location };
