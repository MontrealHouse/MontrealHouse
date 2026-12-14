import { getTranslations } from 'next-intl/server';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Section } from '@/components/ui/section/section';

import {
  APARTMENTS_ACTIONS_KEY,
  APARTMENTS_BLOCK_NUMBER,
  APARTMENTS_TILES,
} from './apartments-data';

async function Apartments() {
  const translate = await getTranslations('Landing.apartments');

  return (
    <Section id="apartments" titleId="apts-title">
      <RevealBlock>
        {APARTMENTS_BLOCK_NUMBER} {translate('label')}
      </RevealBlock>
      <h2 id="apts-title">
        <RevealLine>{translate('title')}</RevealLine>
      </h2>
      <RevealBlock>{translate('intro')}</RevealBlock>
      <h3>{translate('layoutsTitle')}</h3>
      <ul id="apt-cols" role="list">
        {APARTMENTS_TILES.map(({ key, number, roomType, section }) => (
          <RevealBlock as="li" key={key}>
            {key === APARTMENTS_ACTIONS_KEY ? (
              <>
                <Button variant={ButtonVariant.OUTLINE} disabled>
                  {translate('label')}
                </Button>
                <Button variant={ButtonVariant.OUTLINE} disabled>
                  {translate('chooseParking')}
                </Button>
              </>
            ) : (
              <>
                <p>
                  {number} {translate(`roomTypes.${roomType}`)}
                </p>
                <div data-slot="apartment-layout-media" />
                <p>
                  {translate(`plans.${key}.area`)} {translate('areaUnit')}
                </p>
                <dl>
                  <dt>{translate('facts.section')}</dt>
                  <dd>{section}</dd>
                  <dt>{translate('facts.floor')}</dt>
                  <dd title={translate('facts.floorNote')}>
                    {translate('facts.unknownValue')}
                  </dd>
                  <dt>{translate('facts.status')}</dt>
                  <dd title={translate('facts.statusNote')}>
                    {translate('facts.unknownValue')}
                  </dd>
                </dl>
              </>
            )}
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Apartments };
