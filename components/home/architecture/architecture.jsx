import { getTranslations } from 'next-intl/server';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { Section } from '@/components/ui/section/section';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import {
  ARCHITECTURE_AWARD_KEYS,
  ARCHITECTURE_PARAGRAPH_KEYS,
} from './architecture-data';

async function Architecture() {
  const translate = await getTranslations('Landing.architecture');

  return (
    <Section id="architecture" titleId="arch-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="arch-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <Paragraphs
        paragraphKeys={ARCHITECTURE_PARAGRAPH_KEYS}
        translate={translate}
      />
      <LeadFormLink
        entry={LeadEntry.CONSULTATION}
        variant={ButtonVariant.LIGHT}
      >
        {translate('requestConsultation')}
      </LeadFormLink>
      <div id="mosaic" data-slot="architecture-mosaic" />
      <Heading3>{translate('recognition.title')}</Heading3>
      <ul role="list">
        {ARCHITECTURE_AWARD_KEYS.map(key => (
          <RevealBlock as="li" key={key}>
            <div data-slot="award-mark" />
            <Paragraph>
              {translate(`recognition.awards.${key}.label`)}
            </Paragraph>
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Architecture };
