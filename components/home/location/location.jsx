import { getLocale, getTranslations } from 'next-intl/server';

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
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';

import {
  LOCATION_MAP_LABEL_KEYS,
  LOCATION_MAP_URL,
  LOCATION_PARAGRAPH_KEYS,
} from './location-data';
import { LocationMap } from './location-map';

import styles from './location-map.module.css';

async function Location() {
  const [translate, locale] = await Promise.all([
    getTranslations('Landing.location'),
    getLocale(),
  ]);
  const mapLabels = Object.fromEntries(
    LOCATION_MAP_LABEL_KEYS.map(key => [key, translate(`map.${key}`)])
  );

  return (
    <Section
      id="location"
      titleId="loc-title"
      spacing={SectionSpacing.NONE}
      className={cn(styles.section, 'grid lg:grid-cols-8')}
    >
      <div
        className={cn(styles.copy, 'grid min-w-0 content-start lg:col-span-3')}
      >
        <RevealBlock
          className={cn(styles.label, 'flex items-center text-label uppercase')}
        >
          <Icon
            name={IconName.SIGN}
            size={IconSize.SIZE_14}
            className="fill-current stroke-none"
          />
          {translate('label')}
        </RevealBlock>
        <Heading2 id="loc-title" className={styles.heading}>
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <div
          className={cn(styles.copy, 'grid text-body')}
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
          className={cn(styles.action, 'justify-self-start')}
        >
          {translate('openLocation')}
        </LinkButton>
      </div>
      <LocationMap labels={mapLabels} locale={locale} />
    </Section>
  );
}

export { Location };
