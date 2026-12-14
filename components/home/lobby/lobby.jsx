import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { LOBBY_PARAGRAPH_KEYS } from './lobby-data';

async function Lobby() {
  const translate = await getTranslations('Landing.lobby');

  return (
    <Section id="lobby" titleId="lobby-title">
      <p>{translate('label')}</p>
      <h2 id="lobby-title">{translate('title')}</h2>
      {LOBBY_PARAGRAPH_KEYS.map(key => (
        <p key={key}>{translate(`paragraphs.${key}`)}</p>
      ))}
      <div data-slot="lobby-media" />
    </Section>
  );
}

export { Lobby };
