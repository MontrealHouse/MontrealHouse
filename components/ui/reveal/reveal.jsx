'use client';

import { useEffect, useRef } from 'react';

import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import styles from './reveal.module.css';

const REVEAL_SELECTOR = `.${styles.line}, .${styles.fade}, .${styles.clip}`;

const updateReveal = (entry, observer) => {
  const { boundingClientRect, isIntersecting, rootBounds, target } = entry;

  if (!isIntersecting && boundingClientRect.top >= rootBounds?.bottom) {
    target.classList.add(styles.awaitingView);
    return;
  }

  if (isIntersecting) {
    target.classList.replace(styles.awaitingView, styles.entering);
  } else {
    target.classList.remove(styles.awaitingView);
  }

  observer.unobserve(target);
};

const hasEnterDuration = element =>
  Number.parseFloat(
    getComputedStyle(element).getPropertyValue('--transition-duration-enter')
  ) > 0;

function Reveal({ children }) {
  const contentRef = useRef(null);

  useEffect(() => {
    const content = contentRef.current;
    const motionPreference = window.matchMedia(MOTION_ALLOWED_QUERY);

    if (
      !motionPreference.matches ||
      typeof IntersectionObserver !== 'function' ||
      !hasEnterDuration(content)
    ) {
      return undefined;
    }

    const targets = content.querySelectorAll(REVEAL_SELECTOR);
    const observer = new IntersectionObserver((entries, currentObserver) =>
      entries.forEach(entry => updateReveal(entry, currentObserver))
    );

    const stopObserving = () => {
      observer.takeRecords();
      observer.disconnect();
      targets.forEach(target =>
        target.classList.remove(styles.awaitingView, styles.entering)
      );
    };

    targets.forEach(target => observer.observe(target));
    motionPreference.addEventListener('change', stopObserving, { once: true });

    return () => {
      motionPreference.removeEventListener('change', stopObserving);
      stopObserving();
    };
  }, []);

  const handleAnimationEnd = ({ target }) => {
    const block = target.classList.contains(styles.lineContent)
      ? target.parentElement
      : target;

    block.classList.remove(styles.entering);
  };

  const handleFocus = ({ target }) => {
    target
      .closest(REVEAL_SELECTOR)
      ?.classList.remove(styles.awaitingView, styles.entering);
  };

  return (
    <div
      ref={contentRef}
      onAnimationEnd={handleAnimationEnd}
      onFocusCapture={handleFocus}
    >
      {children}
    </div>
  );
}

export { Reveal };
