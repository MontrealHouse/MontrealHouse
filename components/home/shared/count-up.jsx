'use client';

import { useEffect, useRef } from 'react';

import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

const COUNT_DURATION_MS = 1600;
const EASE_OUT_POWER = 3;

function CountUp({ value, duration = COUNT_DURATION_MS }) {
  const visualRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    const motion = window.matchMedia(MOTION_ALLOWED_QUERY);

    if (!motion.matches || typeof IntersectionObserver !== 'function') {
      return undefined;
    }

    let frameId;
    let startedAt;

    const advance = timestamp => {
      startedAt ??= timestamp;
      const progress = Math.min((timestamp - startedAt) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** EASE_OUT_POWER;
      visual.textContent = String(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(advance);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && motion.matches) {
        observer.disconnect();
        frameId = window.requestAnimationFrame(advance);
      }
    });

    const stopCounting = () => {
      observer.disconnect();
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
      visual.textContent = String(value);
    };

    observer.observe(visual);
    motion.addEventListener('change', stopCounting, { once: true });

    return () => {
      motion.removeEventListener('change', stopCounting);
      stopCounting();
    };
  }, [duration, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={visualRef} aria-hidden="true">
        {value}
      </span>
    </>
  );
}

export { CountUp };
