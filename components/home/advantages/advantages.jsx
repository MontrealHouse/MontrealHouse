import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';

import { ADVANTAGES_BLOCK_NUMBER, ADVANTAGES_CARDS } from './advantages-data';

async function Advantages() {
  const translate = await getTranslations('Landing.advantages');

  return (
    <Section id="advantages" titleId="adv-title" spacing={SectionSpacing.MEDIA}>
      <RevealBlock>
        {ADVANTAGES_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <Heading2 id="adv-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('intro')}</RevealBlock>
      <div data-slot="advantages-media" />
      <ul id="adv-rail" role="list" aria-label={translate('listLabel')}>
        {ADVANTAGES_CARDS.map(({ key, number }) => (
          <RevealBlock as="li" key={key}>
            {number} {translate(`cards.${key}.label`)}
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Advantages };
