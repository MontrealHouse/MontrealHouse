import { getTranslations } from 'next-intl/server';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { SectionLabel } from '@/components/home/shared/section-label';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealBlock } from '@/components/ui/reveal/reveal-block';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { cn } from '@/lib/cn';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import { TerracesPanorama } from './terraces-panorama';

import styles from './terraces.module.css';

async function Terraces() {
  const translate = await getTranslations('Landing.terraces');

  return (
    <Section
      isContained
      id="terraces"
      titleId="pano-title"
      spacing={SectionSpacing.MEDIA}
    >
      <div
        className={cn(
          styles.stage,
          'relative isolate grid overflow-clip bg-brown text-blush md:items-end'
        )}
      >
        <TerracesPanorama alt={translate('imageAlt')} />
        <div className="relative z-1 grid justify-items-start gap-layout-16 px-(--page-padding) pt-layout-24 pb-layout-36 md:ms-layout-24 md:mb-layout-24 md:max-w-(--terraces-copy-width) md:p-0 lg:ms-layout-32 lg:mb-layout-32 lg:gap-layout-24 xl:ms-layout-44 xl:mb-layout-44 xl:gap-layout-30">
          <SectionLabel className="md:mb-layout-4 xl:mb-layout-8">
            {translate('label')}
          </SectionLabel>
          <Heading2 id="pano-title">
            <RevealLine>{translate('title')}</RevealLine>
          </Heading2>
          <RevealBlock className="max-w-(--terraces-description-width) text-body">
            {translate('description')}
          </RevealBlock>
          <LeadFormLink
            entry={LeadEntry.OFFER}
            variant={ButtonVariant.LIGHT}
            className="focus-visible:outline-blush"
            hasArrow
          >
            {translate('requestOffer')}
          </LeadFormLink>
        </div>
      </div>
    </Section>
  );
}

export { Terraces };
