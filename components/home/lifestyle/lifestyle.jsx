import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import {
  LIFESTYLE_PARAGRAPH_KEYS,
  LIFESTYLE_PHOTO,
  LIFESTYLE_TILES,
} from './lifestyle-data';

import styles from './lifestyle.module.css';

async function Lifestyle() {
  const translate = await getTranslations('Landing.lifestyle');

  return (
    <Section id="lifestyle" titleId="life-title" surface={SectionSurface.DARK}>
      <div className="mb-section-heading grid gap-y-layout-24 lg:grid-cols-2 lg:gap-x-gutter">
        <div>
          <RevealBlock className="mb-eyebrow-heading flex items-center gap-layout-8 text-label uppercase">
            <Icon
              name={IconName.SIGN}
              size={IconSize.SIZE_14}
              className="fill-current stroke-none"
            />
            {translate('label')}
          </RevealBlock>
          <Heading2 id="life-title">
            <RevealLine>{translate('title')}</RevealLine>
          </Heading2>
        </div>
        <div
          className="grid gap-layout-12 text-body lg:gap-layout-18 xl:gap-layout-24"
          style={{ maxInlineSize: '60ch' }}
        >
          <Paragraphs
            paragraphKeys={LIFESTYLE_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
      </div>
      <ul
        id="life-grid"
        role="list"
        className="grid grid-cols-2 gap-px border border-line bg-line bg-clip-padding md:grid-cols-3 lg:grid-cols-6"
      >
        {LIFESTYLE_TILES.map(({ key, number, photo, position }) => (
          <RevealBlock
            as="li"
            key={key}
            className={cn(styles.tile, 'min-w-0 bg-background')}
          >
            <Image
              src={`${LIFESTYLE_PHOTO.root}${photo}.webp`}
              alt={translate(`tiles.${key}.alt`)}
              width={LIFESTYLE_PHOTO.width}
              height={LIFESTYLE_PHOTO.height}
              sizes={LIFESTYLE_PHOTO.sizes}
              loading="lazy"
              className="aspect-3/4 h-auto w-full bg-line object-cover"
              style={position ? { objectPosition: position } : undefined}
            />
            <Paragraph className="flex items-baseline gap-layout-8 px-layout-8 pt-layout-8 pb-layout-12 text-body lg:gap-layout-12 lg:px-layout-12 lg:pt-layout-12 lg:pb-layout-18 xl:gap-layout-16 xl:px-layout-16 xl:pt-layout-16 xl:pb-layout-24">
              <span className="text-label text-muted tabular-nums">
                {number}
              </span>
              <span>{translate(`tiles.${key}.label`)}</span>
            </Paragraph>
          </RevealBlock>
        ))}
      </ul>
    </Section>
  );
}

export { Lifestyle };
