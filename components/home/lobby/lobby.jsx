import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Section } from '@/components/ui/section/section';

import { LOBBY_PARAGRAPH_KEYS } from './lobby-data';

async function Lobby() {
  const translate = await getTranslations('Landing.lobby');

  return (
    <Section id="lobby" titleId="lobby-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <h2 id="lobby-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      {LOBBY_PARAGRAPH_KEYS.map(key => (
        <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
      ))}
      <div data-slot="lobby-media" />
    </Section>
  );
}

export { Lobby };
