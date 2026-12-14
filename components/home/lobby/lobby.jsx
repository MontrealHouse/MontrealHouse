import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

import { LOBBY_PARAGRAPH_KEYS } from './lobby-data';

async function Lobby() {
  const translate = await getTranslations('Landing.lobby');

  return (
    <Section id="lobby" titleId="lobby-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="lobby-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <Paragraphs paragraphKeys={LOBBY_PARAGRAPH_KEYS} translate={translate} />
      <div data-slot="lobby-media" />
    </Section>
  );
}

export { Lobby };
