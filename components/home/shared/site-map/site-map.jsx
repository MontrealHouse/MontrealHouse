'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

import { mountSiteMap } from './site-map-engine';

import styles from './site-map.module.css';

import 'maplibre-gl/dist/maplibre-gl.css';

function SiteMap({ children, className, flat = false, labels, locale }) {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let removed = false;
    let dispose;
    const frame = frameRef.current;
    const container = canvasRef.current;
    const loadMap = async () => {
      try {
        const library = await import('maplibre-gl');
        if (!removed) {
          dispose = mountSiteMap({
            library,
            frame,
            container,
            flat,
            locale,
            labels,
            onReady: setReady,
          });
        }
      } catch {
        if (!removed) {
          setReady(false);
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
      { rootMargin: '600px 0px' }
    );
    observer.observe(frame);

    return () => {
      removed = true;
      observer.disconnect();
      dispose?.();
    };
  }, [flat, labels, locale]);

  return (
    <div
      ref={frameRef}
      className={cn(styles.map, className, ready && styles.ready)}
    >
      <div
        ref={canvasRef}
        className={styles.canvas}
        role="region"
        aria-label={labels.interactiveLabel}
        inert={!ready}
      />
      <div className={styles.fallback} aria-hidden={ready}>
        {children}
      </div>
    </div>
  );
}

export { SiteMap };
