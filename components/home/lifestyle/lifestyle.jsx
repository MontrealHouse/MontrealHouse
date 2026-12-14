import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { LIFESTYLE_PARAGRAPH_KEYS, LIFESTYLE_TILES } from './lifestyle-data';

async function Lifestyle() {
  const translate = await getTranslations('Landing.lifestyle');

  return (
    <Section id="lifestyle" titleId="life-title">
      <p>{translate('label')}</p>
      <h2 id="life-title">{translate('title')}</h2>
      {LIFESTYLE_PARAGRAPH_KEYS.map(key => (
        <p key={key}>{translate(`paragraphs.${key}`)}</p>
      ))}
      <ul id="life-grid" role="list">
        {LIFESTYLE_TILES.map(({ key, number }) => (
          <li key={key}>
            <div data-slot="lifestyle-tile-media" />
            <p>
              {number} {translate(`tiles.${key}.label`)}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export { Lifestyle };
