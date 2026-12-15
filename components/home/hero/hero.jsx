import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';

async function Hero() {
  const translate = await getTranslations('Landing.hero');

  return (
    <Section id="top" titleId="hero-title" spacing={SectionSpacing.NONE}>
      <Heading1 id="hero-title">
        <span className="sr-only">{translate('titlePrefix')}</span>{' '}
        <RevealLine>{translate('titleFirstLine')}</RevealLine>{' '}
        <RevealLine>{translate('titleSecondLine')}</RevealLine>
      </Heading1>
      <div className="flex flex-wrap gap-layout-8">
        <LinkButton variant={ButtonVariant.SOLID} hasArrow href="#apartments">
          {translate('chooseApartment')}
        </LinkButton>
        <Button variant={ButtonVariant.OUTLINE} disabled>
          {translate('requestCall')}
        </Button>
      </div>
      <div data-slot="hero-media" />
      <RevealBlock>{translate('address')}</RevealBlock>
      <div data-slot="hero-scenes" />
    </Section>
  );
}

export { Hero };
