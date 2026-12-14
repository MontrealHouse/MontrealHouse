import { getTranslations } from 'next-intl/server';

import { Section } from '@/components/ui/section/section';

import { ADVANTAGES_BLOCK_NUMBER, ADVANTAGES_CARDS } from './advantages-data';

async function Advantages() {
  const translate = await getTranslations('Landing.advantages');

  return (
    <Section id="advantages" titleId="adv-title">
      <p>
        {ADVANTAGES_BLOCK_NUMBER} {translate('label')}
      </p>
      <h2 id="adv-title">{translate('title')}</h2>
      <p>{translate('intro')}</p>
      <div data-slot="advantages-media" />
      <ul id="adv-rail" role="list" aria-label={translate('listLabel')}>
        {ADVANTAGES_CARDS.map(({ key, number }) => (
          <li key={key}>
            {number} {translate(`cards.${key}.label`)}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export { Advantages };
