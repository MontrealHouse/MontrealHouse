'use client';

import Image from 'next/image';
import { useEffect, useId, useRef } from 'react';

import { cn } from '@/lib/cn';
import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import { TERRACES_FINS, TERRACES_IMAGE } from './terraces-data';

import styles from './terraces.module.css';

const REVEAL_THRESHOLD = 0.3;

function TerracesPanorama({ alt }) {
  const panoramaRef = useRef(null);
  const clipId = useId();

  useEffect(() => {
    const panorama = panoramaRef.current;
    const motion = window.matchMedia(MOTION_ALLOWED_QUERY);

    if (
      !motion.matches ||
      typeof IntersectionObserver !== 'function' ||
      panorama.getBoundingClientRect().top < window.innerHeight
    ) {
      return undefined;
    }

    panorama.classList.add(styles.awaiting);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= REVEAL_THRESHOLD) {
          observer.disconnect();
          panorama.classList.replace(styles.awaiting, styles.opening);
        }
      },
      { threshold: REVEAL_THRESHOLD }
    );
    const stop = () => {
      observer.disconnect();
      panorama.classList.remove(styles.awaiting, styles.opening);
    };

    observer.observe(panorama);
    motion.addEventListener('change', stop, { once: true });

    return () => {
      motion.removeEventListener('change', stop);
      stop();
    };
  }, []);

  const handleAnimationEnd = ({ target, currentTarget }) => {
    if (target.hasAttribute('data-louvre-last')) {
      currentTarget.classList.remove(styles.opening);
    }
  };

  return (
    <div
      ref={panoramaRef}
      className={cn(
        styles.panorama,
        'relative aspect-4/5 overflow-clip md:absolute md:inset-0 md:aspect-auto'
      )}
      style={{ '--terraces-clip': `url("#${clipId}")` }}
      onAnimationEnd={handleAnimationEnd}
    >
      <svg
        className="pointer-events-none absolute size-0"
        aria-hidden="true"
        width="0"
        height="0"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {TERRACES_FINS.map(({ start, width, delay, isLast }) => {
              const lastFin = isLast ? '' : undefined;

              return (
                <rect
                  key={start}
                  className={styles.fin}
                  x={start}
                  width={width}
                  height="1"
                  style={{ '--louvre-delay': delay }}
                  data-louvre-last={lastFin}
                />
              );
            })}
          </clipPath>
        </defs>
      </svg>
      <Image
        src={TERRACES_IMAGE.src}
        alt={alt}
        fill
        sizes={TERRACES_IMAGE.sizes}
        loading="lazy"
        className={cn(styles.photo, 'object-cover')}
      />
    </div>
  );
}

export { TerracesPanorama };
