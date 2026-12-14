import { getTranslations } from 'next-intl/server';

import { RevealLine } from '@/components/home/shared/reveal-line';
import { Section } from '@/components/ui/section/section';

async function News() {
  const translate = await getTranslations('Landing.news');

  return (
    <Section id="news" titleId="news-title">
      <h2 id="news-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
    </Section>
  );
}

export { News };
