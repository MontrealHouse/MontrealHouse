import Image from 'next/image';

import { cn } from '@/lib/cn';

import styles from './news-empty.module.css';

const FACADE_SOURCE = '/images/landing/news/facade.webp';
const FACADE_SIZES = '(min-width: 768px) 50vw, 100vw';

function NewsEmptyPhoto() {
  return (
    <div
      className={cn(
        styles.photo,
        'relative aspect-4/3 shrink-0 grow overflow-hidden bg-brown md:aspect-3/2'
      )}
    >
      <Image
        src={FACADE_SOURCE}
        alt=""
        fill
        sizes={FACADE_SIZES}
        className={cn(styles.image, 'object-cover object-[50%_45%]')}
      />
    </div>
  );
}

export { NewsEmptyPhoto };
