import { getTranslations } from 'next-intl/server';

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
      <p>
        {DEVELOPER_BLOCK_NUMBER} {translate('label')}
      </p>
      <h2 id="dev-title">{translate('title')}</h2>
      <p>{translate('paragraphs.experience')}</p>
      <p>{translate('paragraphs.project')}</p>
      <dl>
        {DEVELOPER_STAT_KEYS.map(key => (
          <div key={key}>
            <dt>{translate(`stats.${key}.value`)}</dt>
            <dd>{translate(`stats.${key}.label`)}</dd>
          </div>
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
