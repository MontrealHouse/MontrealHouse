import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Section } from '@/components/ui/section/section';

import { LIFESTYLE_PARAGRAPH_KEYS, LIFESTYLE_TILES } from './lifestyle-data';

async function Lifestyle() {
  const translate = await getTranslations('Landing.lifestyle');

  return (
    <Section id="lifestyle" titleId="life-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <h2 id="life-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      {LIFESTYLE_PARAGRAPH_KEYS.map(key => (
        <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
      ))}
      <ul id="life-grid" role="list">
        {LIFESTYLE_TILES.map(({ key, number }) => (
          <RevealBlock as="li" key={key}>
            <div data-slot="lifestyle-tile-media" />
            <p>
              {number} {translate(`tiles.${key}.label`)}
            </p>
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Lifestyle };
