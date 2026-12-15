import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';

async function Terraces() {
  const translate = await getTranslations('Landing.terraces');

  return (
    <Section id="terraces" titleId="pano-title" spacing={SectionSpacing.MEDIA}>
      <div data-slot="terraces-panorama" />
      <RevealBlock>{translate('label')}</RevealBlock>
      <Heading2 id="pano-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('description')}</RevealBlock>
      <Button variant={ButtonVariant.LIGHT} disabled>
        {translate('requestOffer')}
      </Button>
    </Section>
  );
}

export { Terraces };
