import Image from 'next/image';
import { useId } from 'react';

import { cn } from '@/lib/cn';

import terrace from './terrace.webp';

import styles from './footer-wordmark.module.css';

const WORDMARK = {
  width: 1000,
  height: 150,
  textWidth: 956,
  baseline: 139,
  fontSize: 196,
};

function FooterWordmark() {
  const maskId = useId();
  const { width, height, baseline, fontSize, textWidth } = WORDMARK;

  return (
    <div
      aria-hidden="true"
      className={cn(
        styles.artwork,
        'relative overflow-clip bg-brown pb-[clamp(180px,32vh,360px)]'
      )}
    >
      <div
        className={cn(
          styles.photo,
          'absolute inset-x-0 inset-bs-[-15%] h-[130%]'
        )}
      >
        <Image
          src={terrace}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="relative grid grid-cols-[1fr_min(100%,var(--container-site))_1fr] before:bg-grey after:bg-grey">
        <svg
          aria-hidden="true"
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="relative block h-auto w-full"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={width}
              height={height}
            >
              <rect width={width} height={height} className="fill-white" />
              <text
                x="50%"
                y={baseline}
                textAnchor="middle"
                textLength={textWidth}
                lengthAdjust="spacingAndGlyphs"
                fontSize={fontSize}
                fontWeight="600"
                letterSpacing="-0.02em"
                className="fill-black"
              >
                MONTREAL
              </text>
            </mask>
          </defs>
          <rect
            width={width}
            height={height}
            mask={`url(#${maskId})`}
            className="fill-grey"
          />
        </svg>
      </div>
    </div>
  );
}

export { FooterWordmark };
