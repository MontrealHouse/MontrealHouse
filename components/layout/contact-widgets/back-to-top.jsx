'use client';

import { useEffect, useRef, useState } from 'react';

import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';
import { MOTION_REDUCED_QUERY } from '@/lib/ui/motion-query';

import styles from './contact-dock.module.css';

const SHOW_AFTER = 600;

function BackToTop({ label, isPanelOpen }) {
  const buttonRef = useRef(null);
  const [isPastThreshold, setIsPastThreshold] = useState(false);

  useEffect(() => {
    let frame;

    function update() {
      frame = undefined;
      const { scrollingElement } = document;
      const scrollTop = scrollingElement.scrollTop;
      const scrollRange =
        scrollingElement.scrollHeight - scrollingElement.clientHeight;
      const progress =
        scrollRange > 0 ? Math.min(1, scrollTop / scrollRange) : 0;

      buttonRef.current?.style.setProperty(
        '--scroll-progress',
        String(progress)
      );
      setIsPastThreshold(scrollTop > SHOW_AFTER);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('scroll', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  function handleScrollToTop() {
    document.querySelector('#main')?.focus({ preventScroll: true });
    const prefersReducedMotion =
      window.matchMedia(MOTION_REDUCED_QUERY).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  }

  const isHidden = !isPastThreshold || isPanelOpen;

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      hidden={isHidden}
      className={cn(
        styles.backToTop,
        'fixed inset-s-layout-12 z-40 grid size-layout-44 cursor-pointer place-items-center border-2 border-transparent text-blush focus-visible:-outline-offset-5 focus-visible:outline-blush min-[72rem]:inset-s-auto min-[72rem]:inset-e-layout-12 min-[72rem]:inset-be-layout-24'
      )}
      onClick={handleScrollToTop}
    >
      <Icon name={IconName.ARROW} className="-rotate-45" />
    </button>
  );
}

export { BackToTop };
