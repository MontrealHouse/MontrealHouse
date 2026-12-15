import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import {
  ABOUT_BLOCK_NUMBER,
  ABOUT_IMAGE,
  ABOUT_PARAGRAPH_KEYS,
} from './about-data';

import styles from './about.module.css';

async function About() {
  const translate = await getTranslations('Landing.about');

  return (
    <Section
      id="about"
      titleId="about-title"
      surface={SectionSurface.PRIMARY}
      className="grid gap-y-layout-32 md:gap-y-layout-40 lg:grid-cols-8 lg:gap-x-gutter lg:gap-y-0"
    >
      <div className="grid min-w-0 gap-layout-16 self-start lg:sticky lg:[inset-block-start:calc(var(--spacing-header)+var(--spacing-layout-36))] lg:col-span-3 lg:gap-layout-24 xl:[inset-block-start:calc(var(--spacing-header)+var(--spacing-layout-48))] xl:gap-layout-32">
        <RevealBlock className="mb-eyebrow-heading flex items-center gap-layout-8 text-label uppercase">
          <Icon
            name={IconName.SIGN}
            size={IconSize.SIZE_14}
            className="fill-current stroke-none"
          />
          <span className="inline-flex items-center gap-layout-8 tabular-nums after:h-px after:w-layout-18 after:bg-line-strong after:content-['']">
            {ABOUT_BLOCK_NUMBER}
          </span>{' '}
          <span>{translate('label')}</span>
        </RevealBlock>
        <Heading2
          id="about-title"
          className="mb-layout-4 lg:mb-layout-6 xl:mb-layout-8"
        >
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <RevealBlock className="text-label uppercase">
          {translate('address')}
        </RevealBlock>
        <div className="grid max-w-[44ch] gap-layout-16 text-body lg:gap-layout-24 xl:gap-layout-32">
          <Paragraphs
            paragraphKeys={ABOUT_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
      </div>
      <RevealBlock
        as="figure"
        hasClip
        className={cn(
          styles.photo,
          'relative aspect-4/5 self-start overflow-clip bg-brown lg:col-span-4 lg:col-start-5'
        )}
      >
        <Image
          src={ABOUT_IMAGE.src}
          alt={translate('imageAlt')}
          fill
          sizes={ABOUT_IMAGE.sizes}
          className="object-cover object-[50%_78%]"
        />
      </RevealBlock>
    </Section>
  );
}

export { About };
