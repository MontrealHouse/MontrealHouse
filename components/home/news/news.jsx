import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

async function News() {
  const translate = await getTranslations('Landing.news');

  return (
    <Section id="news" titleId="news-title">
      <h2 id="news-title">{translate('title')}</h2>
    </Section>
  );
}

export { News };
