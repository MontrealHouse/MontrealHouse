import Image from 'next/image';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { cn } from '@/lib/cn';

import { ARCHITECTURE_AWARDS } from './architecture-data';

import styles from './architecture.module.css';

function ArchitectureAwards({ translate }) {
  return (
    <div className="grid gap-layout-20 border-bs border-line pt-layout-24 lg:gap-layout-30 lg:pt-layout-36 xl:gap-layout-40 xl:pt-layout-48">
      <Heading3>{translate('recognition.title')}</Heading3>
      <ul role="list" className="grid grid-cols-2 gap-gutter">
        {ARCHITECTURE_AWARDS.map(({ key, source, width, height, isRibbon }) => (
          <RevealBlock
            as="li"
            key={key}
            className="grid min-w-0 content-start gap-layout-8 lg:gap-layout-12 xl:gap-layout-16"
          >
            <div
              className={cn(
                'grid aspect-3/5 justify-items-center border border-line md:aspect-square',
                isRibbon ? 'items-start' : 'items-center'
              )}
            >
              <Image
                src={source}
                alt={translate(`recognition.awards.${key}.alt`)}
                width={width}
                height={height}
                loading="lazy"
                unoptimized
                className={cn(
                  'h-auto w-(--award-mark-width)',
                  isRibbon ? styles.ribbon : styles.seal
                )}
              />
            </div>
            <Paragraph className="text-body">
              {translate(`recognition.awards.${key}.label`)}
            </Paragraph>
          </RevealBlock>
        ))}
      </ul>
    </div>
  );
}

export { ArchitectureAwards };
