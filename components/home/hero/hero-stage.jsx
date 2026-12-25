'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { PreviousNextControls } from '@/components/ui/previous-next-controls/previous-next-controls';
import { cn } from '@/lib/cn';
import { MOTION_ALLOWED_QUERY } from '@/lib/ui/motion-query';

import {
  fitTitle,
  getPinProgress,
  measureHero,
  setHeroGeometry,
} from './hero-geometry';
import { animateSceneWipe } from './hero-scene-motion';

import styles from './hero.module.css';

const PHONE_QUERY = '(width < 48rem)';
const PIN_QUERY = `(width >= 64rem) and (height >= 620px) and ${MOTION_ALLOWED_QUERY}`;
const IMAGE_SIZES = '(min-width: 768px) max(100vw, 178svh), max(100vw, 170svh)';
// The first photo is 16:9. Its desktop box covers at least 680 px vertically.
const FIRST_IMAGE_SIZES =
  '(min-width: 768px) max(100vw, calc(max(100svh, 680px) * 16 / 9)), max(100vw, 170svh)';
const MIN_SWIPE_DISTANCE = 50;
const SWIPE_DIRECTION_RATIO = 1.4;
const COUNTER_DIGITS = 2;
const PREVIOUS_SCENE = -1;
const NEXT_SCENE = 1;

const formatCount = count => String(count).padStart(COUNTER_DIGITS, '0');

const activateScene = (current, index, isAnimating) => ({
  active: index,
  previous: current.active,
  pending: null,
  isAnimating,
});

function HeroStage({
  children,
  controlsLabel,
  nextLabel,
  notch,
  previousLabel,
  scenes,
}) {
  const pinRef = useRef(null);
  const stageRef = useRef(null);
  const headRef = useRef(null);
  const frameRef = useRef(null);
  const pathRef = useRef(null);
  const touchRef = useRef(null);
  const activeImageRef = useRef(null);
  const [gallery, setGallery] = useState({
    active: 0,
    previous: null,
    pending: null,
    isAnimating: false,
  });
  const { active, previous, pending, isAnimating } = gallery;

  useEffect(() => {
    const pin = pinRef.current;
    const stage = stageRef.current;
    const head = headRef.current;
    const frame = frameRef.current;
    const path = pathRef.current;
    const title = head.querySelector('[data-hero-display]');
    const phoneQuery = window.matchMedia(PHONE_QUERY);
    const pinQuery = window.matchMedia(PIN_QUERY);
    const measure = document.createElement('canvas').getContext('2d');
    let layout;
    let lastProgress;
    let scrollFrame = null;

    const paint = () => {
      scrollFrame = null;
      const progress = getPinProgress(pin, stage, pinQuery.matches);

      if (progress !== lastProgress) {
        setHeroGeometry(stage, { frame, path, layout, progress });
        lastProgress = progress;
      }
    };

    const sync = () => {
      if (measure) {
        fitTitle(title, phoneQuery.matches, measure);
      }

      layout = measureHero(stage, head, phoneQuery.matches);
      lastProgress = undefined;
      paint();
    };

    const schedulePaint = () => {
      if (pinQuery.matches && scrollFrame === null) {
        scrollFrame = window.requestAnimationFrame(paint);
      }
    };

    const observer = new ResizeObserver(sync);
    pin.classList.add(styles.isMeasured);
    sync();
    observer.observe(stage);
    observer.observe(head);
    window.addEventListener('scroll', schedulePaint, { passive: true });
    pinQuery.addEventListener('change', sync);
    phoneQuery.addEventListener('change', sync);
    document.fonts.addEventListener('loadingdone', sync);

    return () => {
      observer.disconnect();
      pin.classList.remove(styles.isMeasured);
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', schedulePaint);
      pinQuery.removeEventListener('change', sync);
      phoneQuery.removeEventListener('change', sync);
      document.fonts.removeEventListener('loadingdone', sync);
    };
  }, []);

  useEffect(() => {
    if (!isAnimating) {
      return;
    }

    return animateSceneWipe(activeImageRef.current, () =>
      setGallery(current => ({ ...current, isAnimating: false }))
    );
  }, [active, isAnimating]);

  const requestScene = step => {
    const shouldAnimate = window.matchMedia(MOTION_ALLOWED_QUERY).matches;

    setGallery(current => {
      if (current.pending !== null || current.isAnimating) {
        return current;
      }

      const index = (current.active + step + scenes.length) % scenes.length;
      if (current.previous === index) {
        return activateScene(current, index, shouldAnimate);
      }

      return {
        ...current,
        pending: index,
      };
    });
  };

  const handleSceneLoad = index => {
    const shouldAnimate = window.matchMedia(MOTION_ALLOWED_QUERY).matches;

    setGallery(current => {
      if (current.pending !== index) {
        return current;
      }

      return activateScene(current, index, shouldAnimate);
    });
  };

  const handleSceneError = index => {
    setGallery(current =>
      current.pending === index ? { ...current, pending: null } : current
    );
  };

  const handleTouchStart = ({ touches }) => {
    const [touch] = touches;
    touchRef.current =
      touches.length === 1 ? [touch.clientX, touch.clientY] : null;
  };

  const handleTouchCancel = () => {
    touchRef.current = null;
  };

  const handleTouchEnd = ({ changedTouches }) => {
    const start = touchRef.current;
    handleTouchCancel();

    if (!start) {
      return;
    }

    const [touch] = changedTouches;
    const inlineDistance = touch.clientX - start[0];
    const blockDistance = touch.clientY - start[1];

    if (
      Math.abs(inlineDistance) > MIN_SWIPE_DISTANCE &&
      Math.abs(inlineDistance) > Math.abs(blockDistance) * SWIPE_DIRECTION_RATIO
    ) {
      requestScene(inlineDistance < 0 ? NEXT_SCENE : PREVIOUS_SCENE);
    }
  };

  const visibleIndices = [...new Set([previous, active, pending])].filter(
    index => index !== null
  );

  return (
    <div ref={pinRef} className={styles.pin}>
      <div
        ref={stageRef}
        className={cn(
          styles.stage,
          'relative isolate grid overflow-clip bg-background'
        )}
      >
        <div
          ref={headRef}
          className={cn(
            styles.head,
            'relative z-30 grid min-w-0 gap-layout-16 self-start px-(--page-padding) pt-layout-18 pb-layout-24 md:grid-cols-8 md:gap-x-gutter md:gap-y-layout-8 md:pt-layout-20 md:pb-layout-28 lg:pt-layout-30 lg:pb-layout-40 xl:pt-layout-40 xl:pb-layout-56'
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            styles.media,
            'absolute inset-0 touch-pan-y bg-brown after:pointer-events-none after:absolute after:inset-0 after:z-10 after:bg-linear-to-t after:from-overlay after:to-transparent after:to-32%'
          )}
          onTouchStart={handleTouchStart}
          onTouchCancel={handleTouchCancel}
          onTouchEnd={handleTouchEnd}
        >
          {visibleIndices.map(index => {
            const scene = scenes[index];
            const isActive = index === active;
            const isPending = index === pending;
            const isInitial = index === 0 && previous === null && isActive;
            const isWiping = isActive && isAnimating;
            const imageRef = isActive ? activeImageRef : undefined;
            const sizes = index === 0 ? FIRST_IMAGE_SIZES : IMAGE_SIZES;
            const alt = isActive ? scene.alt : '';
            const loading = isInitial ? undefined : 'lazy';
            const onLoad = isPending ? () => handleSceneLoad(index) : undefined;
            const onError = isPending
              ? () => handleSceneError(index)
              : undefined;

            return (
              <Image
                key={index}
                ref={imageRef}
                src={scene.src}
                alt={alt}
                fill
                sizes={sizes}
                preload={isInitial}
                loading={loading}
                className={cn(
                  'pointer-events-none object-cover',
                  isActive && 'z-1',
                  isPending && 'invisible',
                  isInitial && styles.introImage,
                  isWiping && styles.sceneWipe
                )}
                style={{
                  blockSize: 'calc(100% + var(--spacing-header))',
                  insetBlockStart: 'calc(-1 * var(--spacing-header))',
                  objectPosition: scene.position,
                }}
                onLoad={onLoad}
                onError={onError}
              />
            );
          })}
        </div>
        <svg
          ref={frameRef}
          className={cn(
            styles.frame,
            'pointer-events-none absolute inset-0 z-10 size-full fill-none stroke-brown/40'
          )}
          width="100%"
          height="100%"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            className={styles.frameLine}
            vectorEffect="non-scaling-stroke"
            pathLength="1"
          />
        </svg>
        <div
          className={cn(
            styles.notch,
            'absolute inset-s-(--page-padding) inset-be-(--page-padding) z-20 flex flex-col items-start justify-end gap-layout-8 xl:gap-layout-16'
          )}
        >
          {notch}
        </div>
        <div
          className="absolute [inset-inline-end:calc(var(--page-padding)+var(--spacing-layout-12))] [inset-block-end:calc(var(--page-padding)+var(--spacing-layout-12))] z-20 flex items-center gap-layout-16 text-blush lg:[inset-inline-end:calc(var(--page-padding)*2)] lg:[inset-block-end:calc(var(--page-padding)*2)] lg:gap-layout-24"
          role="group"
          aria-label={controlsLabel}
        >
          <p
            className="flex items-baseline gap-layout-8 text-label uppercase max-md:sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="tabular-nums">{formatCount(active + 1)}</span>{' '}
            <span>/ {formatCount(scenes.length)}</span>{' '}
            <span className="ms-layout-8">{scenes[active].title}</span>
          </p>
          <div className="flex gap-layout-6">
            <PreviousNextControls
              buttonClassName="bg-brown/20 backdrop-blur-[8px]"
              previousLabel={previousLabel}
              nextLabel={nextLabel}
              onPrevious={() => requestScene(PREVIOUS_SCENE)}
              onNext={() => requestScene(NEXT_SCENE)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export { HeroStage };
