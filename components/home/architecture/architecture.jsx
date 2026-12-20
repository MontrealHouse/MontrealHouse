import { getTranslations } from 'next-intl/server';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { Paragraphs } from '@/components/home/shared/paragraphs';
import { SectionLabel } from '@/components/home/shared/section-label';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import { ArchitectureAwards } from './architecture-awards';
import { ARCHITECTURE_PARAGRAPH_KEYS } from './architecture-data';
import { ArchitectureMosaic } from './architecture-mosaic';

import styles from './architecture.module.css';

async function Architecture() {
  const translate = await getTranslations('Landing.architecture');

  return (
    <Section
      isContained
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
        <SectionLabel>{translate('label')}</SectionLabel>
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
        <LeadFormLink
          entry={LeadEntry.CONSULTATION}
          variant={ButtonVariant.LIGHT}
          hasArrow
          className="mt-layout-8 justify-self-start lg:mt-layout-12 xl:mt-layout-16"
        >
          {translate('requestConsultation')}
        </LeadFormLink>
      </div>
      <div className="grid min-w-0 gap-y-layout-40 lg:col-span-5 lg:gap-y-layout-60 xl:gap-y-layout-80">
        <ArchitectureMosaic translate={translate} />
        <ArchitectureAwards translate={translate} />
      </div>
    </Section>
  );
}

export { Architecture };
