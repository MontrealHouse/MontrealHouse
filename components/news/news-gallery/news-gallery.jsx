'use client';

import { useId, useState } from 'react';

import { MediaImage } from '@/components/ui/media-image/media-image';
import { cn } from '@/lib/cn';

import { getTileClassName } from './news-gallery-layout';
import { NewsLightbox } from './news-lightbox';

const TILE_IMAGE_SIZES = '(min-width: 768px) 50vw, 100vw';

function NewsGallery({ className, labels, photos }) {
  const titleId = useId();
  const [openIndex, setOpenIndex] = useState(null);
  const [opener, setOpener] = useState(null);

  if (photos.length === 0) {
    return null;
  }

  const handleOpen = (index, event) => {
    setOpener(event.currentTarget);
    setOpenIndex(index);
  };

  const handleClose = () => {
    setOpenIndex(null);
  };

  return (
    <section aria-labelledby={titleId} className={className}>
      <h2 id={titleId} className="text-h3">
        {labels.title}{' '}
        <span className="ms-layout-4 text-muted tabular-nums">
          {photos.length}
        </span>
      </h2>
      <div className="mt-layout-16 grid grid-cols-2 gap-layout-8 md:grid-cols-8 lg:gap-layout-12 xl:gap-layout-16">
        {photos.map((photo, index) => (
          <button
            key={photo.image.publicId}
            type="button"
            aria-label={photo.openLabel}
            className={cn(
              'group relative col-span-1 aspect-3/2 cursor-zoom-in overflow-hidden bg-brown',
              getTileClassName(index, photos.length)
            )}
            onClick={event => handleOpen(index, event)}
          >
            <MediaImage
              image={photo.image}
              alt=""
              fill
              sizes={TILE_IMAGE_SIZES}
              className="object-cover transition-opacity duration-spatial ease-smooth group-hover:opacity-85"
            />
          </button>
        ))}
      </div>
      <NewsLightbox
        index={openIndex}
        labels={labels.lightbox}
        opener={opener}
        photos={photos}
        onClose={handleClose}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
}

export { NewsGallery };
