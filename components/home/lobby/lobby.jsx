import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import { Paragraphs } from '@/components/home/shared/paragraphs';
import { RevealBlock } from '@/components/home/shared/reveal-block';
import { RevealLine } from '@/components/home/shared/reveal-line';
import { SectionLabel } from '@/components/home/shared/section-label';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { cn } from '@/lib/cn';

import { LOBBY_IMAGE, LOBBY_PARAGRAPH_KEYS } from './lobby-data';

import styles from './lobby.module.css';

async function Lobby() {
  const translate = await getTranslations('Landing.lobby');

  return (
    <Section
      id="lobby"
      titleId="lobby-title"
      surface={SectionSurface.BLUSH}
      className="grid gap-y-layout-40 lg:grid-cols-8 lg:items-center lg:gap-x-gutter lg:gap-y-0"
    >
      <div className="grid min-w-0 gap-layout-16 lg:col-span-3 lg:gap-layout-24 xl:gap-layout-32">
        <SectionLabel>{translate('label')}</SectionLabel>
        <Heading2 id="lobby-title" className="mb-heading-text">
          <RevealLine>{translate('title')}</RevealLine>
        </Heading2>
        <div
          className="grid gap-layout-16 text-body lg:gap-layout-24 xl:gap-layout-32"
          style={{ maxInlineSize: '46ch' }}
        >
          <Paragraphs
            paragraphKeys={LOBBY_PARAGRAPH_KEYS}
            translate={translate}
          />
        </div>
      </div>
      <RevealBlock
        as="figure"
        hasClip
        className={cn(
          styles.photo,
          'relative aspect-4/5 overflow-clip bg-brown lg:col-span-4 lg:col-start-5'
        )}
      >
        <Image
          src={LOBBY_IMAGE.src}
          alt={translate('imageAlt')}
          fill
          sizes={LOBBY_IMAGE.sizes}
          loading="lazy"
          className="object-cover"
          style={{ objectPosition: LOBBY_IMAGE.position }}
        />
      </RevealBlock>
    </Section>
  );
}

export { Lobby };
