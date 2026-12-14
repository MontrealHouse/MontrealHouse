import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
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
      <RevealBlock>{translate('label')}</RevealBlock>
      <h2 id="arch-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      {ARCHITECTURE_PARAGRAPH_KEYS.map(key => (
        <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
      ))}
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('requestConsultation')}
      </Button>
      <div id="mosaic" data-slot="architecture-mosaic" />
      <h3>{translate('recognition.title')}</h3>
      <ul role="list">
        {ARCHITECTURE_AWARD_KEYS.map(key => (
          <RevealBlock as="li" key={key}>
            <div data-slot="award-mark" />
            <p>{translate(`recognition.awards.${key}.label`)}</p>
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Architecture };
