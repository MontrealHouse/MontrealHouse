'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';
import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import { PARKING_PHOTO } from './parking-data';

import styles from './parking.module.css';

const MOTION_QUERY = `(min-width: 64rem) and ${MOTION_ALLOWED_QUERY}`;
const LOAD_ROOT_MARGIN = '500px 0px';

function ParkingModel({ children, labels }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animatorRef = useRef(null);
  const isPausedRef = useRef(false);
  const syncRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      typeof IntersectionObserver !== 'function' ||
      typeof ResizeObserver !== 'function'
    ) {
      return undefined;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const motion = window.matchMedia(MOTION_QUERY);
    let isVisible = false;
    let isDisposed = false;

    const sync = () =>
      animatorRef.current?.setPlayback({
        isPlaying: isVisible && !isPausedRef.current && !document.hidden,
        hasMotion: motion.matches,
      });

    const load = async () => {
      try {
        const { createParkingRenderer } = await import('./parking-renderer');
        if (isDisposed) {
          return;
        }

        animatorRef.current = createParkingRenderer({
          canvas,
          container,
          onAvailability: setIsReady,
        });
        setIsReady(Boolean(animatorRef.current));
        sync();
      } catch {
        if (!isDisposed) {
          setIsReady(false);
        }
      }
    };

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadObserver.disconnect();
          void load();
        }
      },
      { rootMargin: LOAD_ROOT_MARGIN }
    );

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      sync();
    });

    syncRef.current = sync;
    loadObserver.observe(container);
    visibilityObserver.observe(container);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);

    return () => {
      isDisposed = true;
      syncRef.current = null;
      animatorRef.current?.dispose();
      animatorRef.current = null;
      loadObserver.disconnect();
      visibilityObserver.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const handleToggleMotion = () => {
    isPausedRef.current = !isPausedRef.current;
    setIsPaused(isPausedRef.current);
    syncRef.current?.();
  };
  const photoAlt = isReady ? '' : labels.photoAlt;
  const readyAttribute = isReady || undefined;

  return (
    <figure
      className={cn(
        styles.viewer,
        'relative overflow-clip border border-line bg-background'
      )}
      data-parking-ready={readyAttribute}
    >
      <div ref={containerRef} className="absolute inset-0">
        <Image
          {...PARKING_PHOTO}
          alt={photoAlt}
          fill
          loading="lazy"
          className={cn('object-cover', isReady && 'invisible')}
        />
        {!isReady ? (
          <div
            className={cn(
              styles.fallback,
              'absolute grid place-items-center bg-grey/85'
            )}
          >
            {children}
          </div>
        ) : null}
        <div
          role="img"
          aria-label={labels.model}
          aria-hidden={!isReady}
          className={cn('absolute inset-0', !isReady && 'invisible')}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 size-full"
          />
          <div
            className="pointer-events-none absolute inset-0 overflow-clip"
            aria-hidden="true"
          >
            <span
              className={cn(
                styles.upperLabel,
                'absolute inset-s-0 inset-bs-0 text-fine'
              )}
              data-parking-label="upper"
            >
              <span
                className={cn(
                  styles.labelText,
                  'flex items-baseline gap-layout-4'
                )}
              >
                <span className="text-number-small">−1</span> {labels.level}
              </span>
            </span>
            <span
              className={cn(
                styles.lowerLabel,
                'absolute inset-s-0 inset-bs-0 text-fine'
              )}
              data-parking-label="lower"
            >
              <span
                className={cn(
                  styles.labelText,
                  'flex items-baseline gap-layout-4'
                )}
              >
                <span className="text-number-small">−2</span> {labels.level}
              </span>
            </span>
            {Object.entries(labels.markers).map(([key, name]) => (
              <span
                key={key}
                data-parking-label={key}
                className="absolute inset-s-0 inset-bs-0 text-fine"
              >
                <span
                  className={cn(
                    styles.labelText,
                    'inline-block bg-grey px-layout-8 py-layout-4'
                  )}
                >
                  {name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="absolute inset-e-layout-12 inset-be-layout-12 bg-grey px-layout-8 py-layout-4 text-fine text-brown lg:inset-s-layout-24 lg:inset-e-auto lg:inset-be-layout-24">
        {labels.caption}
      </figcaption>
      {isReady ? (
        <Button
          size={ButtonSize.SMALL}
          variant={ButtonVariant.OUTLINE}
          className="absolute inset-e-layout-24 inset-be-layout-24 bg-grey motion-reduce:hidden max-lg:hidden"
          onClick={handleToggleMotion}
        >
          {isPaused ? labels.resume : labels.pause}
        </Button>
      ) : null}
    </figure>
  );
}

export { ParkingModel };
