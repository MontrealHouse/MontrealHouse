'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

import { mountLocationMap } from './location-map-engine';

import styles from './location-map.module.css';

import 'maplibre-gl/dist/maplibre-gl.css';

function LocationDiagram({ labels, hidden }) {
  const mapRef = useRef(null);

  useEffect(() => {
    const map = mapRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

    if (!motion.matches || typeof IntersectionObserver !== 'function') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && motion.matches) {
          map.classList.add(styles.drawing);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const stopDrawing = () => {
      observer.disconnect();
      map.classList.remove(styles.drawing);
    };

    observer.observe(map);
    motion.addEventListener('change', stopDrawing, { once: true });

    return () => {
      motion.removeEventListener('change', stopDrawing);
      stopDrawing();
    };
  }, []);

  return (
    <svg
      ref={mapRef}
      role="img"
      aria-label={labels.diagramLabel}
      aria-hidden={hidden}
      viewBox="0 0 600 520"
      width="600"
      height="520"
      className={styles.diagram}
    >
      <g fill="none" className="stroke-line">
        <path d="M90 0L222 520M400 0L532 520M30 0L162 520M494 0L600 417" />
        <path d="M0 120L600 -32M0 250L600 98M0 390L600 238M0 520L600 368M0 650L600 498M0 760L600 608" />
        <path
          d="M184 0L316 520M306 0L438 520"
          className="stroke-line-strong"
          strokeWidth="1.4"
        />
      </g>

      <g fill="none" strokeDasharray="2 5" className="stroke-line">
        <circle cx="260" cy="300" r="150" />
        <circle cx="260" cy="300" r="300" />
      </g>

      <g className="fill-muted text-label uppercase">
        <text x="150" y="410">
          {labels.innerRadius}
        </text>
        <text x="52" y="508">
          {labels.outerRadius}
        </text>
        <text transform="translate(196 34) rotate(75.75)">
          {labels.antonovychaStreet}
        </text>
        <text transform="translate(320 150) rotate(75.75)">
          {labels.velykaVasylkivskaStreet}
        </text>
      </g>

      <g fill="none" strokeWidth="1.2" className="stroke-foreground/55">
        <ellipse
          cx="452"
          cy="66"
          rx="62"
          ry="38"
          transform="rotate(-14 452 66)"
        />
        <ellipse
          cx="452"
          cy="66"
          rx="40"
          ry="22"
          transform="rotate(-14 452 66)"
        />
        <rect
          x="452"
          y="470"
          width="62"
          height="30"
          transform="rotate(-14 483 485)"
        />
      </g>

      <g className="fill-foreground text-fine">
        <text x="404" y="128">
          {labels.olympicSportsComplex}
        </text>
        <text x="452" y="518">
          {labels.ukrainePalace}
        </text>
        <text x="198" y="250" textAnchor="end">
          {labels.stNicholasChurch}
        </text>
        <text x="346" y="90">
          {labels.olimpiiskaStation}
        </text>
        <text x="352" y="430">
          {labels.palatsUkrainaStation}
        </text>
      </g>

      <g
        transform="translate(214 262) rotate(-14)"
        className="stroke-foreground"
      >
        <rect
          x="-9"
          y="-9"
          width="18"
          height="18"
          strokeWidth="1.2"
          className="fill-background"
        />
        <path d="M0 -6V6M-4 -2H4" strokeWidth="1.4" />
      </g>

      <g fill="none" strokeWidth="2" className="stroke-primary">
        <path
          className={styles.route}
          pathLength="1"
          d="M260 300L215.5 124.1L330 95"
        />
        <path
          className={styles.route}
          pathLength="1"
          d="M260 300L305.6 479L420 450"
        />
      </g>

      <g strokeWidth="1.3" className="fill-background stroke-foreground">
        <circle cx="330" cy="95" r="10" />
        <circle cx="420" cy="450" r="10" />
      </g>
      <g
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-foreground text-label"
      >
        <text x="330" y="95">
          {labels.metroMarker}
        </text>
        <text x="420" y="450">
          {labels.metroMarker}
        </text>
      </g>

      <g transform="translate(260 300) rotate(-14)">
        <rect x="-13" y="-13" width="26" height="26" className="fill-primary" />
        <path
          d="M-7 7V-6.5H-1.8V5H1.8V-6.5H7V7"
          fill="none"
          strokeWidth="1.6"
          className="stroke-on-primary"
        />
      </g>
      <text x="282" y="318" className="fill-foreground text-label">
        {labels.buildingName}
      </text>
      <text x="282" y="334" className="fill-muted text-label uppercase">
        {labels.buildingAddress}
      </text>
    </svg>
  );
}

function LocationMap({ labels, locale }) {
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
          dispose = mountLocationMap({
            library,
            frame,
            container,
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
  }, [labels, locale]);

  return (
    <figure
      className={cn(
        styles.frame,
        'flex min-w-0 flex-col lg:col-span-4 lg:col-start-5'
      )}
    >
      <div ref={frameRef} className={cn(styles.map, ready && styles.ready)}>
        <div
          ref={canvasRef}
          className={styles.canvas}
          role="region"
          aria-label={labels.interactiveLabel}
          inert={!ready}
        />
        <LocationDiagram labels={labels} hidden={ready} />
      </div>
    </figure>
  );
}

export { LocationMap };
