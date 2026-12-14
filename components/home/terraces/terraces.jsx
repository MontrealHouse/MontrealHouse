import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

async function Terraces() {
  const translate = await getTranslations('Landing.terraces');

  return (
    <Section id="terraces" titleId="pano-title">
      <div data-slot="terraces-panorama" />
      <RevealBlock>{translate('label')}</RevealBlock>
      <h2 id="pano-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      <RevealBlock>{translate('description')}</RevealBlock>
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('requestOffer')}
      </Button>
    </Section>
  );
}

export { Terraces };
