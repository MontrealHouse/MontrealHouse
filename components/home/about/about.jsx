import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { ABOUT_BLOCK_NUMBER, ABOUT_PARAGRAPH_KEYS } from './about-data';

async function About() {
  const translate = await getTranslations('Landing.about');

  return (
    <Section id="about" titleId="about-title">
      <p>
        {ABOUT_BLOCK_NUMBER} {translate('label')}
      </p>
      <h2 id="about-title">{translate('title')}</h2>
      <p>{translate('address')}</p>
      {ABOUT_PARAGRAPH_KEYS.map(key => (
        <p key={key}>{translate(`paragraphs.${key}`)}</p>
      ))}
      <div data-slot="about-media" />
    </Section>
  );
}

export { About };
