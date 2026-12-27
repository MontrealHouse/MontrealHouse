import { useEffect, useRef } from 'react';

import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import styles from './news-empty.module.css';

const REVEAL_ROOT_MARGIN = '0px 0px -25% 0px';

function useNewsEmptyEntrance() {
  const frameRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const motion = window.matchMedia(MOTION_ALLOWED_QUERY);

    if (
      !motion.matches ||
      typeof IntersectionObserver !== 'function' ||
      frame.getBoundingClientRect().top < window.innerHeight
    ) {
      return undefined;
    }

    frame.classList.add(styles.awaiting);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          frame.classList.replace(styles.awaiting, styles.entering);
        }
      },
      { rootMargin: REVEAL_ROOT_MARGIN }
    );
    const stop = () => {
      observer.disconnect();
      frame.classList.remove(styles.awaiting, styles.entering);
    };

    observer.observe(frame);
    motion.addEventListener('change', stop, { once: true });

    return () => {
      motion.removeEventListener('change', stop);
      stop();
    };
  }, []);

  return frameRef;
}

export { useNewsEmptyEntrance };
