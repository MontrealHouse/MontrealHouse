import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

import {
  ARCHITECTURE_AWARD_KEYS,
  ARCHITECTURE_PARAGRAPH_KEYS,
} from './architecture-data';

async function Architecture() {
  const translate = await getTranslations('Landing.architecture');

  return (
    <Section id="architecture" titleId="arch-title">
      <p>{translate('label')}</p>
      <h2 id="arch-title">{translate('title')}</h2>
      {ARCHITECTURE_PARAGRAPH_KEYS.map(key => (
        <p key={key}>{translate(`paragraphs.${key}`)}</p>
      ))}
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('requestConsultation')}
      </Button>
      <div id="mosaic" data-slot="architecture-mosaic" />
      <h3>{translate('recognition.title')}</h3>
      <ul role="list">
        {ARCHITECTURE_AWARD_KEYS.map(key => (
          <li key={key}>
            <div data-slot="award-mark" />
            <p>{translate(`recognition.awards.${key}.label`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export { Architecture };
