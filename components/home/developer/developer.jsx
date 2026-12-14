import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';

import {
  DEVELOPER_BLOCK_NUMBER,
  DEVELOPER_STAT_KEYS,
  DEVELOPER_WEBSITE_URL,
} from './developer-data';

async function Developer() {
  const translate = await getTranslations('Landing.developer');

  return (
    <Section id="developer" titleId="dev-title">
      <div data-slot="developer-facade" />
      <RevealBlock>
        {DEVELOPER_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <Heading2 id="dev-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('paragraphs.experience')}</RevealBlock>
      <RevealBlock>{translate('paragraphs.project')}</RevealBlock>
      <dl>
        {DEVELOPER_STAT_KEYS.map(key => (
          <RevealBlock as="div" key={key}>
            <dt>{translate(`stats.${key}.value`)}</dt>
            <dd>{translate(`stats.${key}.label`)}</dd>
          </RevealBlock>
        ))}
      </dl>
      <a
        className="text-button underline"
        href={DEVELOPER_WEBSITE_URL}
        rel="noopener"
        target="_blank"
      >
        {translate('moreAboutDeveloper')}
      </a>
    </Section>
  );
}

export { Developer };
