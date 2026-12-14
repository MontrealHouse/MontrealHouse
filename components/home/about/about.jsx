import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

import { ABOUT_BLOCK_NUMBER, ABOUT_PARAGRAPH_KEYS } from './about-data';

async function About() {
  const translate = await getTranslations('Landing.about');

  return (
    <Section id="about" titleId="about-title">
      <RevealBlock>
        {ABOUT_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <Heading2 id="about-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('address')}</RevealBlock>
      <Paragraphs paragraphKeys={ABOUT_PARAGRAPH_KEYS} translate={translate} />
      <div data-slot="about-media" />
    </Section>
  );
}

export { About };
