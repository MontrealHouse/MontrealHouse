import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

import { LOCATION_PARAGRAPH_KEYS } from './location-data';

async function Location() {
  const translate = await getTranslations('Landing.location');

  return (
    <Section id="location" titleId="loc-title">
      <p>{translate('label')}</p>
      <h2 id="loc-title">{translate('title')}</h2>
      {LOCATION_PARAGRAPH_KEYS.map(key => (
        <p key={key}>{translate(`paragraphs.${key}`)}</p>
      ))}
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('openLocation')}
      </Button>
      <div data-slot="location-map" />
    </Section>
  );
}

export { Location };
