import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

async function Parking() {
  const translate = await getTranslations('Landing.parking');

  return (
    <Section id="parking" titleId="parking-title">
      <p>{translate('label')}</p>
      <h2 id="parking-title">{translate('title')}</h2>
      <p>{translate('paragraphs.capacity')}</p>
      <p>{translate('paragraphs.dailyUse')}</p>
      <figure>
        <div data-slot="parking-diagram" />
        <figcaption>{translate('diagram.caption')}</figcaption>
      </figure>
      <div data-slot="parking-shelter-media" />
      <p>{translate('paragraphs.shelter')}</p>
      <p>{translate('paragraphs.conclusion')}</p>
    </Section>
  );
}

export { Parking };
