import { getTranslations } from 'next-intl/server';

import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

async function Terraces() {
  const translate = await getTranslations('Landing.terraces');

  return (
    <Section id="terraces" titleId="pano-title">
      <div data-slot="terraces-panorama" />
      <p>{translate('label')}</p>
      <h2 id="pano-title">{translate('title')}</h2>
      <p>{translate('description')}</p>
      <Button variant={ButtonVariant.OUTLINE} disabled>
        {translate('requestOffer')}
      </Button>
    </Section>
  );
}

export { Terraces };
