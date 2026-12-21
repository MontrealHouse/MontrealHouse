import { getTranslations } from 'next-intl/server';

import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';

import { ADVANTAGES_BLOCK_NUMBER, ADVANTAGES_CARDS } from './advantages-data';
import { AdvantagesStage } from './advantages-stage';

async function Advantages() {
  const translate = await getTranslations('Landing.advantages');
  const cards = ADVANTAGES_CARDS.map(({ key, ...card }) => ({
    ...card,
    alt: translate(`cards.${key}.alt`),
    label: translate(`cards.${key}.label`),
    note: translate(`cards.${key}.note`),
  }));

  return (
    <Section
      isContained
      id="advantages"
      titleId="adv-title"
      spacing={SectionSpacing.MEDIA}
    >
      <AdvantagesStage
        cards={cards}
        intro={translate('intro')}
        listLabel={translate('listLabel')}
        nextLabel={translate('next')}
        pauseLabel={translate('pause')}
        previousLabel={translate('previous')}
        resumeLabel={translate('resume')}
      >
        <SectionLabel>
          <span>{ADVANTAGES_BLOCK_NUMBER}</span>
          <span>{translate('label')}</span>
        </SectionLabel>
        <Heading2 id="adv-title">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
      </AdvantagesStage>
    </Section>
  );
}

export { Advantages };
