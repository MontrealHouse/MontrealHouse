import { getTranslations } from 'next-intl/server';

import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { SiteLogo } from '@/components/layout/shared/site-logo';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

import { HERO_SCENES } from './hero-data';
import { HeroStage } from './hero-stage';

import styles from './hero.module.css';

async function Hero() {
  const translate = await getTranslations('Landing.hero');
  const address = translate('address');
  const scenes = HERO_SCENES.map(({ key, ...scene }) => ({
    ...scene,
    alt: translate(`scenes.${key}.alt`),
    title: key === 'building' ? address : translate(`scenes.${key}.title`),
  }));

  return (
    <Section
      isContained
      id="top"
      titleId="hero-title"
      spacing={SectionSpacing.NONE}
    >
      <HeroStage
        scenes={scenes}
        controlsLabel={translate('scenes.label')}
        previousLabel={translate('scenes.previous')}
        nextLabel={translate('scenes.next')}
        notch={
          <>
            <span role="img" aria-label={translate('logoLabel')}>
              <SiteLogo className="h-auto w-full max-w-[168px] md:max-w-[270px]" />
            </span>
            <a
              className="self-start text-label text-muted uppercase hover:text-foreground focus-visible:text-foreground"
              href="#location"
            >
              {address}
            </a>
          </>
        }
      >
        <Heading1
          id="hero-title"
          className="grid min-w-0 gap-layout-6 uppercase md:col-span-full md:row-span-2 md:row-start-1 md:grid-cols-subgrid md:grid-rows-subgrid md:gap-x-gutter md:gap-y-0"
        >
          <span className="sr-only">{translate('titlePrefix')}</span>{' '}
          <span className="overflow-clip md:col-span-5 md:row-start-1 md:self-end">
            <span className={`${styles.introLine} block text-kicker`}>
              {translate('titleFirstLine')}
            </span>
          </span>{' '}
          <span className="min-w-0 overflow-clip md:col-start-3 md:col-end-9 md:row-start-2">
            <span
              data-hero-display
              className={`${styles.introLine} block text-display-title md:whitespace-nowrap`}
            >
              {translate('titleSecondLine')}
            </span>
          </span>
        </Heading1>
        <div className="grid grid-cols-2 gap-layout-8 md:col-start-6 md:col-end-9 md:row-start-1 md:flex md:flex-wrap md:justify-end">
          <LinkButton
            className="min-w-0 text-start max-md:gap-layout-8 max-md:text-button-small max-md:whitespace-normal"
            variant={ButtonVariant.SOLID}
            hasArrow
            href="#apartments"
          >
            {translate('chooseApartment')}
          </LinkButton>
          <LeadFormLink
            className="min-w-0 text-start max-md:gap-layout-8 max-md:text-button-small max-md:whitespace-normal"
            entry={LeadEntry.CALLBACK}
            variant={ButtonVariant.OUTLINE}
          >
            {translate('requestCall')}
          </LeadFormLink>
        </div>
      </HeroStage>
    </Section>
  );
}

export { Hero };
