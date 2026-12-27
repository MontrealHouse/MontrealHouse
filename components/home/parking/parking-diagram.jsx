'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';
import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import styles from './parking.module.css';

const ISOMETRIC_TRANSFORM = 'matrix(.866 .5 -.866 .5 0 0)';
const BAY_WIDTH = 25;
const BAY_DIVIDERS = 7;
const BAY_X = Array.from(
  { length: BAY_DIVIDERS },
  (_, index) => (index + 1) * BAY_WIDTH
);
const LEVELS = [
  { y: 40, mark: 'courtyard' },
  { y: 135, mark: 'upper' },
  { y: 230, mark: 'lower' },
];

function ParkingDiagram({ labels }) {
  const diagramRef = useRef(null);

  useEffect(() => {
    const diagram = diagramRef.current;
    if (
      typeof IntersectionObserver !== 'function' ||
      !window.matchMedia(MOTION_ALLOWED_QUERY).matches
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        diagram.classList.add(styles.drawn);
        observer.disconnect();
      }
    });
    observer.observe(diagram);

    return () => {
      observer.disconnect();
      diagram.classList.remove(styles.drawn);
    };
  }, []);

  return (
    <svg
      ref={diagramRef}
      className="block size-full min-h-0 min-w-0 text-brown"
      viewBox="-115 30 431 368"
      width="431"
      height="368"
      role="img"
      aria-label={labels.title}
    >
      {LEVELS.map(({ y, mark }) => (
        <g key={mark} transform={`translate(0 ${y})`}>
          <g
            transform={ISOMETRIC_TRANSFORM}
            className="fill-none stroke-current"
          >
            <path
              className={styles.line}
              pathLength="1"
              d="M0 0h200v120H0z"
              vectorEffect="non-scaling-stroke"
            />
            {mark === 'courtyard' ? (
              <path
                className={styles.line}
                pathLength="1"
                d="M30 20h70v80H30z M120 20h60v50h-60z"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <>
                <path
                  className={styles.line}
                  pathLength="1"
                  d="M0 40h200 M0 80h200"
                  vectorEffect="non-scaling-stroke"
                />
                {BAY_X.map(x => (
                  <path
                    key={x}
                    className={styles.line}
                    pathLength="1"
                    d={`M${x} 0v40 M${x} 80v40`}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                <rect
                  x="153"
                  y="6"
                  width="17"
                  height="28"
                  className="fill-primary/50 stroke-none"
                />
              </>
            )}
          </g>
          <text x="186" y="104" className="fill-mauve text-functional">
            {labels[mark]}
          </text>
        </g>
      ))}
      <path
        className={cn(styles.line, 'fill-none stroke-brown/45')}
        pathLength="1"
        d="M0 40v190 M173.2 140v190 M69.3 200v190 M-103.9 100v190"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export { ParkingDiagram };
