import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Section } from '@/components/ui/section/section';

import { ABOUT_BLOCK_NUMBER, ABOUT_PARAGRAPH_KEYS } from './about-data';

async function About() {
  const translate = await getTranslations('Landing.about');

  return (
    <Section id="about" titleId="about-title">
      <RevealBlock>
        {ABOUT_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <h2 id="about-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      <RevealBlock>{translate('address')}</RevealBlock>
      {ABOUT_PARAGRAPH_KEYS.map(key => (
        <RevealBlock key={key}>{translate(`paragraphs.${key}`)}</RevealBlock>
      ))}
      <div data-slot="about-media" />
    </Section>
  );
}

export { About };
