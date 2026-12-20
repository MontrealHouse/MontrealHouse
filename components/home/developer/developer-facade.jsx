import Image from 'next/image';

import { cn } from '@/lib/cn';

import {
  DEVELOPER_FACADE_SOURCE,
  DEVELOPER_FIN_OFFSETS,
} from './developer-data';

import styles from './developer.module.css';

const FULL_WIDTH_PERCENT = 100;
const FIN_WIDTH = FULL_WIDTH_PERCENT / DEVELOPER_FIN_OFFSETS.length;
const LAST_FIN = DEVELOPER_FIN_OFFSETS.length - 1;

function getFacadeMask(offsets) {
  const fins = offsets.map((offset, index) => {
    const start = index * FIN_WIDTH;
    const end = start + FIN_WIDTH;
    const left = index === 0 ? '0%' : `calc(${start}% + var(--fin-half-gap))`;
    const right =
      index === LAST_FIN ? '100%' : `calc(${end}% - var(--fin-half-gap))`;

    return `${left} 100%, ${left} ${offset}, ${right} ${offset}, ${right} 100%`;
  });

  return `polygon(${fins.join(', ')})`;
}

const FACADE_MASKS = {
  '--fin-mask-enter': getFacadeMask(DEVELOPER_FIN_OFFSETS),
  '--fin-mask-settled': getFacadeMask(DEVELOPER_FIN_OFFSETS.map(() => '0%')),
};

function DeveloperFacade({ alt }) {
  return (
    <figure className={cn('relative overflow-hidden', styles.facade)}>
      <Image
        alt={alt}
        className={cn('object-cover', styles.facadeImage)}
        fill
        sizes="(width < 760px) calc(100vw - 32px), 50vw"
        src={DEVELOPER_FACADE_SOURCE}
        style={FACADE_MASKS}
      />
    </figure>
  );
}

export { DeveloperFacade };
