import { RevealBlock } from '@/components/ui/reveal/reveal-block';
import { cn } from '@/lib/cn';

import { ARCHITECTURE_MOSAIC } from './architecture-data';
import { FeatureTile } from './feature-tile';
import { FigureTile } from './figure-tile';
import { ImageTile } from './image-tile';

import styles from './architecture.module.css';

const TILE_STAGGER_MS = 80;
const MOBILE_COLUMNS = 2;
const TABLET_COLUMNS = 4;

const TILE_CONTENT = {
  feature: FeatureTile,
  figure: FigureTile,
  image: ImageTile,
};

const getTileDelay = (index, columns) =>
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
        const tileElement = isImage ? 'figure' : 'div';

        return (
          <RevealBlock
            as={tileElement}
            hasClip
            key={tile.key}
            className={cn(
              styles.tile,
              isImage && styles.imageTile,
              'relative min-w-0 overflow-clip bg-background',
              tile.isWide ? 'col-span-2 aspect-2/1' : 'aspect-square'
            )}
            style={{
              '--tile-mobile-delay': getTileDelay(index, MOBILE_COLUMNS),
              '--tile-desktop-delay': getTileDelay(index, TABLET_COLUMNS),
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
