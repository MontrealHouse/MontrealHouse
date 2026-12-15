import { getTranslations } from 'next-intl/server';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { Section } from '@/components/ui/section/section';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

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
      <Heading2 id="apts-title">
        <RevealLine>{translate('title')}</RevealLine>
      </Heading2>
      <RevealBlock>{translate('intro')}</RevealBlock>
      <Heading3>{translate('layoutsTitle')}</Heading3>
      <ul id="apt-cols" role="list">
        {APARTMENTS_TILES.map(({ key, number, roomType, section }) => (
          <RevealBlock as="li" key={key}>
            {key === APARTMENTS_ACTIONS_KEY ? (
              <>
                <Button variant={ButtonVariant.LIGHT} disabled>
                  {translate('label')}
                </Button>
                <LeadFormLink
                  entry={LeadEntry.PARKING}
                  variant={ButtonVariant.OUTLINE}
                >
                  {translate('chooseParking')}
                </LeadFormLink>
              </>
            ) : (
              <>
                <Paragraph>
                  {number} {translate(`roomTypes.${roomType}`)}
                </Paragraph>
                <div data-slot="apartment-layout-media" />
                <Paragraph>
                  {translate(`plans.${key}.area`)} {translate('areaUnit')}
                </Paragraph>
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
