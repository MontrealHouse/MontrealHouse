import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

async function Parking() {
  const translate = await getTranslations('Landing.parking');

  return (
    <Section id="parking" titleId="parking-title">
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="parking-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('paragraphs.capacity')}</RevealBlock>
      <RevealBlock>{translate('paragraphs.dailyUse')}</RevealBlock>
      <RevealBlock as="figure">
        <div data-slot="parking-diagram" />
        <figcaption>{translate('diagram.caption')}</figcaption>
      </RevealBlock>
      <div data-slot="parking-shelter-media" />
      <RevealBlock>{translate('paragraphs.shelter')}</RevealBlock>
      <RevealBlock>{translate('paragraphs.conclusion')}</RevealBlock>
    </Section>
  );
}

export { Parking };
