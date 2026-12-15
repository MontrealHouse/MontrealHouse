import Image from 'next/image';

import { RevealBlock } from '@/components/home/shared/reveal-block';
import { Icon } from '@/components/ui/icon/icon';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';

import { ArchitectureCountUp } from './architecture-count-up';
import { ARCHITECTURE_MOSAIC } from './architecture-data';

import styles from './architecture.module.css';

const TILE_STAGGER_MS = 80;
const MOBILE_COLUMNS = 2;
const TABLET_COLUMNS = 4;
const WIDE_IMAGE_SIZES =
  '(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw';
const SQUARE_IMAGE_SIZES =
  '(min-width: 1024px) 16vw, (min-width: 768px) 25vw, 50vw';

function FeatureTile({ tile, translate }) {
  return (
    <div className="flex h-full flex-col justify-between p-layout-12 lg:p-layout-18 xl:p-layout-24">
      <span className="text-label tabular-nums">{tile.number}</span>
      <h3
        className={tile.wide ? 'text-card-title-large' : 'text-card-title'}
        style={{ maxInlineSize: '14ch' }}
      >
        {translate(`mosaic.features.${tile.key}`)}
      </h3>
    </div>
  );
}

function FigureTile({ tile, translate }) {
  return (
    <div className="flex h-full flex-col justify-between p-layout-12 lg:p-layout-18 xl:p-layout-24">
      <Icon name={tile.icon} size={IconSize.SIZE_22} />
      <div className="grid gap-layout-8">
        <p className="text-number whitespace-nowrap tabular-nums">
          {typeof tile.value === 'number' ? (
            <ArchitectureCountUp value={tile.value} />
          ) : (
            tile.value
          )}
        </p>
        <p className="text-functional">
          {translate(`mosaic.figures.${tile.key}`)}
        </p>
      </div>
    </div>
  );
}

function ImageTile({ tile, translate }) {
  return (
    <>
      <Image
        src={tile.source}
        alt={translate(`mosaic.imageAlt.${tile.key}`)}
        fill
        sizes={tile.wide ? WIDE_IMAGE_SIZES : SQUARE_IMAGE_SIZES}
        loading="lazy"
        className="object-cover"
        style={tile.position ? { objectPosition: tile.position } : undefined}
      />
      <figcaption
        className={cn(
          styles.caption,
          'absolute inset-x-0 bottom-0 bg-linear-to-t from-overlay-strong to-transparent px-layout-8 pt-layout-24 pb-layout-8 text-label text-blush uppercase lg:px-layout-12 lg:pb-layout-12 xl:px-layout-16 xl:pb-layout-16'
        )}
      >
        {translate(`mosaic.features.${tile.caption}`)}
      </figcaption>
    </>
  );
}

const TILE_CONTENT = {
  feature: FeatureTile,
  figure: FigureTile,
  image: ImageTile,
};

const tileDelay = (index, columns) =>
  `${(Math.floor(index / columns) + (index % columns)) * TILE_STAGGER_MS}ms`;

function ArchitectureMosaic({ translate }) {
  return (
    <div
      id="mosaic"
      className="grid grid-cols-2 gap-px border border-line bg-line bg-clip-padding md:grid-cols-4"
    >
      {ARCHITECTURE_MOSAIC.map((tile, index) => {
        const Content = TILE_CONTENT[tile.kind];
        const isImage = tile.kind === 'image';

        return (
          <RevealBlock
            as={isImage ? 'figure' : 'div'}
            hasClip
            key={tile.key}
            className={cn(
              styles.tile,
              isImage && styles.imageTile,
              'relative min-w-0 overflow-clip bg-background',
              tile.wide ? 'col-span-2 aspect-2/1' : 'aspect-square'
            )}
            style={{
              '--tile-mobile-delay': tileDelay(index, MOBILE_COLUMNS),
              '--tile-desktop-delay': tileDelay(index, TABLET_COLUMNS),
            }}
          >
            <Content tile={tile} translate={translate} />
          </RevealBlock>
        );
      })}
    </div>
  );
}

export { ArchitectureMosaic };
