import Image from 'next/image';

import { cn } from '@/lib/cn';

import styles from './architecture.module.css';

const WIDE_IMAGE_SIZES =
  '(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw';
const SQUARE_IMAGE_SIZES =
  '(min-width: 1024px) 16vw, (min-width: 768px) 25vw, 50vw';

function ImageTile({ tile, translate }) {
  const sizes = tile.isWide ? WIDE_IMAGE_SIZES : SQUARE_IMAGE_SIZES;
  const imageStyle = tile.position
    ? { objectPosition: tile.position }
    : undefined;

  return (
    <>
      <Image
        src={tile.source}
        alt={translate(`mosaic.imageAlt.${tile.key}`)}
        fill
        sizes={sizes}
        loading="lazy"
        className="object-cover"
        style={imageStyle}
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

export { ImageTile };
