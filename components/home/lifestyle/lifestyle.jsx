import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { Section } from '@/components/ui/section/section';

import { LIFESTYLE_PARAGRAPH_KEYS, LIFESTYLE_TILES } from './lifestyle-data';

async function Lifestyle() {
  const translate = await getTranslations('Landing.lifestyle');

  return (
    <Section id="lifestyle" titleId="life-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="life-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <Paragraphs
        paragraphKeys={LIFESTYLE_PARAGRAPH_KEYS}
        translate={translate}
      />
      <ul id="life-grid" role="list">
        {LIFESTYLE_TILES.map(({ key, number }) => (
          <RevealBlock as="li" key={key}>
            <div data-slot="lifestyle-tile-media" />
            <Paragraph>
              {number} {translate(`tiles.${key}.label`)}
            </Paragraph>
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Lifestyle };
