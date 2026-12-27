'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

import { mountSiteMap } from './site-map-engine';

import styles from './site-map.module.css';

import 'maplibre-gl/dist/maplibre-gl.css';

const LOAD_ROOT_MARGIN = '600px 0px';

function SiteMap({
  children,
  className,
  fallbackFocusId,
  isFlat = false,
  labels,
  locale,
}) {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isRemoved = false;
    let dispose;
    const frame = frameRef.current;
    const container = canvasRef.current;
    const handleReady = isMapReady => {
      if (!isMapReady && container.contains(document.activeElement)) {
        document.querySelector(`#${fallbackFocusId}`)?.focus();
      }
      setIsReady(isMapReady);
    };
    const loadMap = async () => {
      try {
        const library = await import('maplibre-gl');
        if (!isRemoved) {
          dispose = mountSiteMap({
            library,
            frame,
            container,
            isFlat,
            locale,
            labels,
            onReady: handleReady,
          });
        }
      } catch {
        if (!isRemoved) {
          handleReady(false);
        }
      }
    };

    if (
      typeof IntersectionObserver !== 'function' ||
      typeof ResizeObserver !== 'function'
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void loadMap();
        }
      },
      { rootMargin: LOAD_ROOT_MARGIN }
    );
    observer.observe(frame);

    return () => {
      isRemoved = true;
      observer.disconnect();
      dispose?.();
    };
  }, [fallbackFocusId, isFlat, labels, locale]);

  return (
    <div
      ref={frameRef}
      className={cn(styles.map, className, isReady && styles.ready)}
    >
      <div
        ref={canvasRef}
        className={styles.canvas}
        role="region"
        aria-label={labels.interactiveLabel}
        inert={!isReady}
      />
      <div className={styles.fallback} aria-hidden={isReady}>
        {children}
      </div>
    </div>
  );
}

export { SiteMap };
