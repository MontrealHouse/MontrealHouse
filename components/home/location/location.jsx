import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Section } from '@/components/ui/section/section';

import {
  LOCATION_MAP_LABEL_KEYS,
  LOCATION_MAP_URL,
  LOCATION_PARAGRAPH_KEYS,
} from './location-data';
import { LocationMap } from './location-map';

async function Location() {
  const translate = await getTranslations('Landing.location');
  const mapLabels = Object.fromEntries(
    LOCATION_MAP_LABEL_KEYS.map(key => [key, translate(`map.${key}`)])
  );

  return (
    <Section
      id="location"
      titleId="loc-title"
      className="grid gap-y-layout-40 lg:grid-cols-8 lg:gap-x-gutter lg:gap-y-0"
    >
      <div className="grid min-w-0 content-start gap-layout-16 lg:col-span-3 lg:gap-layout-24 xl:gap-layout-32">
        <RevealBlock className="flex items-center gap-layout-8 text-label uppercase">
          <Icon
            name={IconName.SIGN}
            size={IconSize.SIZE_14}
            className="fill-current stroke-none"
          />
          {translate('label')}
        </RevealBlock>
        <Heading2 id="loc-title" className="mb-heading-text">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <div
          className="grid gap-layout-16 text-body lg:gap-layout-24 xl:gap-layout-32"
          style={{ maxInlineSize: '46ch' }}
        >
          <Paragraphs
            paragraphKeys={LOCATION_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
        <LinkButton
          href={LOCATION_MAP_URL}
          variant={ButtonVariant.OUTLINE}
          hasArrow
          className="mt-layout-8 justify-self-start lg:mt-layout-12 xl:mt-layout-16"
        >
          {translate('openLocation')}
        </LinkButton>
      </div>
      <LocationMap labels={mapLabels} />
    </Section>
  );
}

export { Location };
