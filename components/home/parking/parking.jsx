import { getTranslations } from 'next-intl/server';
import Image, { getImageProps } from 'next/image';

import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RevealBlock } from '@/components/ui/reveal/reveal-block';
import { RevealLine } from '@/components/ui/reveal/reveal-line';
import { Section } from '@/components/ui/section/section';
import { SectionSpacing } from '@/components/ui/section/section-spacing';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import { PARKING_SHELTER } from './parking-data';
import { ParkingDiagram } from './parking-diagram';
import { ParkingModel } from './parking-model';

import styles from './parking.module.css';

async function Parking() {
  const translate = await getTranslations('Landing.parking');
  const shelterAlt = translate('shelterImageAlt');
  const {
    props: { srcSet: portraitSrcSet },
  } = getImageProps({
    ...PARKING_SHELTER.portrait,
    alt: shelterAlt,
    sizes: PARKING_SHELTER.sizes,
  });

  return (
    <Section
      isContained
      id="parking"
      titleId="parking-title"
      spacing={SectionSpacing.NONE}
      surface={SectionSurface.BLUSH}
      className={cn(styles.section, 'grid')}
    >
      <div className={cn(styles.copy, 'flex min-w-0 flex-col')}>
        <SectionLabel className={styles.eyebrow}>
          {translate('label')}
        </SectionLabel>
        <Heading2 id="parking-title">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <RevealBlock className={styles.paragraph}>
          {translate('paragraphs.capacity')}
        </RevealBlock>
        <RevealBlock className={styles.paragraph}>
          {translate('paragraphs.dailyUse')}
        </RevealBlock>
      </div>
      <ParkingModel
        labels={{
          model: translate('diagram.interactiveLabel'),
          photoAlt: translate('diagram.parkingImageAlt'),
          caption: translate('diagram.caption'),
          level: translate('diagram.level'),
          pause: translate('diagram.pause'),
          resume: translate('diagram.resume'),
          markers: {
            entrance: translate('diagram.entrance'),
            exit: translate('diagram.exit'),
            charging: translate('diagram.charging'),
          },
        }}
      >
        <ParkingDiagram
          labels={{
            title: translate('diagram.staticLabel'),
            courtyard: translate('diagram.courtyardLevel'),
            upper: translate('diagram.upperParkingLevel'),
            lower: translate('diagram.lowerParkingLevel'),
          }}
        />
      </ParkingModel>
      <RevealBlock
        as="figure"
        hasClip
        className={cn(styles.shelter, 'overflow-clip bg-brown')}
      >
        <picture className="block size-full">
          <source
            media="(width < 760px)"
            srcSet={portraitSrcSet}
            sizes={PARKING_SHELTER.sizes}
            width={PARKING_SHELTER.portrait.width}
            height={PARKING_SHELTER.portrait.height}
          />
          <Image
            {...PARKING_SHELTER.wide}
            alt={shelterAlt}
            sizes={PARKING_SHELTER.sizes}
            className="size-full object-cover"
          />
        </picture>
      </RevealBlock>
      <div className={cn(styles.shelterCopy, 'grid self-end text-body')}>
        <RevealBlock>{translate('paragraphs.shelter')}</RevealBlock>
        <RevealBlock>{translate('paragraphs.conclusion')}</RevealBlock>
      </div>
    </Section>
  );
}

export { Parking };
