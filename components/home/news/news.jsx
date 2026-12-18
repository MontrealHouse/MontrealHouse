import { getTranslations } from 'next-intl/server';

import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';

async function News() {
  const translate = await getTranslations('Landing.news');

  return (
    <Section id="news" titleId="news-title">
      <Heading2 id="news-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
    </Section>
  );
}

export { News };
