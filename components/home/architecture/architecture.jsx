import { getTranslations } from 'next-intl/server';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Button } from '@/components/ui/button/button';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import { ArchitectureAwards } from './architecture-awards';
import { ARCHITECTURE_PARAGRAPH_KEYS } from './architecture-data';
import { ArchitectureMosaic } from './architecture-mosaic';

import styles from './architecture.module.css';

async function Architecture() {
  const translate = await getTranslations('Landing.architecture');

  return (
    <Section
      id="architecture"
      titleId="arch-title"
      surface={SectionSurface.PRIMARY}
      className="grid gap-y-layout-40 lg:grid-cols-8 lg:gap-x-gutter lg:gap-y-0"
    >
      <div
        className={cn(
          styles.copy,
          'grid min-w-0 gap-layout-16 self-start lg:sticky lg:col-span-3 lg:gap-layout-24 xl:gap-layout-32'
        )}
      >
        <RevealBlock className="flex items-center gap-layout-8 text-label uppercase">
          <Icon
            name={IconName.SIGN}
            size={IconSize.SIZE_14}
            className="fill-current stroke-none"
          />
          {translate('label')}
        </RevealBlock>
        <Heading2 id="arch-title" className="mb-heading-text">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <div
          className="grid gap-layout-16 text-body lg:gap-layout-24 xl:gap-layout-32"
          style={{ maxInlineSize: '44ch' }}
        >
          <Paragraphs
            paragraphKeys={ARCHITECTURE_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
        <Button
          variant={ButtonVariant.LIGHT}
          hasArrow
          disabled
          className="mt-layout-8 justify-self-start lg:mt-layout-12 xl:mt-layout-16"
        >
          {translate('requestConsultation')}
        </Button>
      </div>
      <div className="grid min-w-0 gap-y-layout-40 lg:col-span-5 lg:gap-y-layout-60 xl:gap-y-layout-80">
        <ArchitectureMosaic translate={translate} />
        <ArchitectureAwards translate={translate} />
      </div>
    </Section>
  );
}

export { Architecture };
