'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { IconStroke } from '@/components/ui/icon/icon-stroke';
import { cn } from '@/lib/cn';

import styles from './advantages.module.css';

const ADVANCE_INTERVAL = 7000;
const IMAGE_SIZES = '(min-width: 768px) max(100vw, 178svh), 100vw';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';
const NEXT = 1;
const PREVIOUS = -1;
const COUNT_DIGITS = 2;

const moveSelection = (current, index, direction) => {
  const revision = current.revision + 1;
  if (current.active === index) {
    return { ...current, revision };
  }

  return {
    active: index,
    previous: current.active,
    direction: direction ?? (index > current.active ? NEXT : PREVIOUS),
    revision,
  };
};

const stepSelection = (current, count, step) =>
  moveSelection(current, (current.active + step + count) % count, step);

const positionPanel = (rail, panel, active) => {
  const card = rail.children[active];
  const maxOffset = Math.max(0, rail.clientWidth - panel.offsetWidth);

  panel.style.setProperty(
    '--panel-offset',
    `${Math.min(card.offsetLeft, maxOffset)}px`
  );
};

const keepCardInView = (rail, active) => {
  if (rail.scrollWidth <= rail.clientWidth) {
    return;
  }

  const card = rail.children[active];
  const inset = Number.parseFloat(
    getComputedStyle(rail).scrollPaddingInlineStart
  );
  rail.scrollTo({ left: card.offsetLeft - inset });
};

function AdvantagesStage({
  cards,
  children,
  intro,
  listLabel,
  nextLabel,
  pauseLabel,
  previousLabel,
  resumeLabel,
}) {
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const railRef = useRef(null);
  const elapsedRef = useRef({ revision: 0, elapsed: 0 });
  const [selection, setSelection] = useState({
    active: 0,
    previous: null,
    direction: NEXT,
    revision: 0,
  });
  const [loaded, setLoaded] = useState({});
  const [isInView, setIsInView] = useState(false);
  const [hasMotion, setHasMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const { active, previous, direction, revision } = selection;

  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const syncMotion = () => setHasMotion(motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);

    const observer = new IntersectionObserver(([entry]) =>
      setIsInView(entry.isIntersecting)
    );
    observer.observe(stageRef.current);

    return () => {
      motion.removeEventListener('change', syncMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const panel = panelRef.current;
    const syncRail = () => {
      positionPanel(rail, panel, active);
      keepCardInView(rail, active);
    };
    syncRail();
    const observer = new ResizeObserver(syncRail);
    observer.observe(rail);
    observer.observe(panel);

    return () => observer.disconnect();
  }, [active]);

  const isRunning =
    isInView && hasMotion && !isHovered && !hasFocus && !isPaused;

  useEffect(() => {
    const stage = stageRef.current;
    const timer = elapsedRef.current;
    if (timer.revision !== revision || !hasMotion) {
      timer.revision = revision;
      timer.elapsed = 0;
      stage.style.setProperty('--advantage-progress', '0');
    }

    if (!isRunning) {
      return undefined;
    }

    const start = performance.now() - timer.elapsed;
    let frame;
    const tick = now => {
      timer.elapsed = Math.min(now - start, ADVANCE_INTERVAL);
      stage.style.setProperty(
        '--advantage-progress',
        timer.elapsed / ADVANCE_INTERVAL
      );

      if (timer.elapsed < ADVANCE_INTERVAL) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setSelection(current =>
          current.revision === revision
            ? stepSelection(current, cards.length, NEXT)
            : current
        );
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [cards.length, hasMotion, isRunning, revision]);

  const move = step =>
    setSelection(current => stepSelection(current, cards.length, step));
  const select = index =>
    setSelection(current => moveSelection(current, index));
  const handlePointerEnter = ({ pointerType }) => {
    if (pointerType === 'mouse') {
      setIsHovered(true);
    }
  };
  const handleFocus = () => setHasFocus(true);
  const handleBlur = ({ currentTarget, relatedTarget }) => {
    if (!currentTarget.contains(relatedTarget)) {
      setHasFocus(false);
    }
  };
  const interactionProps = {
    onPointerEnter: handlePointerEnter,
    onPointerLeave: () => setIsHovered(false),
  };
  const photoDirection = direction === NEXT ? 'forward' : 'backward';
  const playbackLabel = isPaused ? resumeLabel : pauseLabel;

  return (
    <div
      ref={stageRef}
      className={cn(
        styles.stage,
        'relative isolate grid min-w-0 overflow-clip bg-brown text-blush md:gap-x-layout-24 md:gap-y-layout-8 md:p-layout-24 lg:gap-y-layout-12 lg:p-layout-32 xl:gap-y-layout-16 xl:p-layout-44'
      )}
      onBlur={handleBlur}
      onFocus={handleFocus}
    >
      <div className="relative col-span-full row-start-1 aspect-4/5 overflow-clip md:absolute md:inset-0 md:col-auto md:row-auto md:aspect-auto">
        {cards.map(({ alt, number, phonePosition, src }, index) => {
          const isActive = active === index;
          const isPrevious = previous === index;
          const photoAlt = isActive ? alt : '';
          const isSelected = isActive && previous !== null;
          const loading = isSelected ? 'eager' : 'lazy';

          return (
            <Image
              key={number}
              src={src}
              alt={photoAlt}
              aria-hidden={!isActive}
              fill
              sizes={IMAGE_SIZES}
              loading={loading}
              className={cn(
                styles.photo,
                'object-cover',
                !isActive && !isPrevious && 'invisible',
                isActive && 'z-1',
                isActive &&
                  previous !== null &&
                  loaded[active] &&
                  styles.incoming
              )}
              data-direction={photoDirection}
              style={{ '--photo-phone-position': phonePosition }}
              onLoad={() =>
                setLoaded(current => ({ ...current, [index]: true }))
              }
            />
          );
        })}
        <div
          className={cn(
            styles.shade,
            'pointer-events-none absolute inset-0 z-2'
          )}
        />
      </div>

      <div className="z-3 col-start-1 row-start-1 grid max-w-(--advantages-copy-width) gap-layout-16 self-start px-(--page-padding) pt-layout-20 md:px-0 md:pt-0 xl:gap-layout-36">
        {children}
      </div>

      <p className="z-3 col-span-full row-start-5 mx-(--page-padding) mb-layout-24 text-body md:col-span-1 md:col-start-2 md:row-start-1 md:m-0 md:w-full md:max-w-(--advantages-intro-width) md:self-start md:justify-self-end md:border md:border-blush/20 md:bg-overlay-light md:p-layout-16 md:backdrop-blur-lg md:backdrop-saturate-110 xl:p-layout-28">
        {intro}
      </p>

      <div
        id="adv-rail"
        ref={railRef}
        role="group"
        aria-label={listLabel}
        className="relative z-3 col-span-full row-start-2 -mt-(--advantages-rail-overlap) flex snap-x snap-mandatory scroll-ps-(--page-padding) [scrollbar-width:none] gap-layout-8 overflow-x-auto overscroll-x-contain px-(--page-padding) pb-layout-12 motion-safe:scroll-smooth md:row-start-3 md:mt-0 md:grid md:snap-none md:scroll-ps-0 md:grid-cols-3 md:overflow-visible md:p-0 lg:grid-cols-6 lg:gap-layout-12 xl:gap-layout-16"
        {...interactionProps}
      >
        {cards.map(({ icon, label, number }, index) => {
          const isActive = index === active;
          const noteId = isActive ? 'adv-note' : undefined;

          return (
            <button
              key={number}
              type="button"
              aria-pressed={isActive}
              aria-describedby={noteId}
              onClick={() => select(index)}
              className="relative flex min-h-(--advantages-card-height) min-w-0 shrink-0 basis-(--advantages-card-width) snap-start flex-col items-start justify-between gap-layout-8 border border-blush/20 bg-overlay-light p-layout-12 text-start backdrop-blur-lg backdrop-saturate-110 transition-colors duration-spatial ease-smooth hover:bg-brown/60 focus-visible:-outline-offset-4 aria-pressed:border-blush aria-pressed:bg-blush/15 aria-pressed:inset-ring aria-pressed:inset-ring-blush xl:p-layout-20"
            >
              <Icon
                name={icon}
                size={IconSize.SIZE_22}
                stroke={IconStroke.THIN}
              />
              <span className="absolute inset-e-layout-12 inset-bs-layout-12 text-label text-blush/75 tabular-nums xl:inset-e-layout-20 xl:inset-bs-layout-20">
                {number}
              </span>
              <span className="max-w-full text-body wrap-break-word">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        className={cn(
          styles.panel,
          'relative z-3 col-span-full row-start-3 mx-(--page-padding) grid bg-grey p-layout-16 text-brown md:row-start-2 md:mx-0 md:w-(--advantages-panel-width) md:p-layout-20 xl:p-layout-32'
        )}
      >
        {cards.map(({ label, note, number }, index) => {
          const isActive = index === active;
          const noteId = isActive ? 'adv-note' : undefined;

          return (
            <div
              key={number}
              aria-hidden={!isActive}
              className={cn(
                'col-start-1 row-start-1 grid content-start gap-layout-8',
                !isActive && 'invisible'
              )}
            >
              <span className="text-label text-mauve tabular-nums">
                {number} / {String(cards.length).padStart(COUNT_DIGITS, '0')}
              </span>
              <p className="text-panel-title">{label}</p>
              <p id={noteId} className="text-functional text-mauve">
                {note}
              </p>
            </div>
          );
        })}
      </div>

      <div className="z-3 col-span-full row-start-4 flex items-center justify-between gap-layout-12 px-(--page-padding) pt-layout-16 pb-layout-20 md:p-0">
        <div
          className="h-px max-w-(--advantages-progress-width) flex-1 bg-blush/30"
          aria-hidden="true"
        >
          <div className={cn(styles.progress, 'h-full bg-blush')} />
        </div>
        <div className="flex items-center gap-layout-6" {...interactionProps}>
          <Button
            variant={ButtonVariant.LIGHT}
            size={ButtonSize.SMALL}
            className="motion-reduce:hidden"
            onClick={() => setIsPaused(current => !current)}
          >
            {playbackLabel}
          </Button>
          <Button
            variant={ButtonVariant.ICON_LIGHT}
            className="focus-visible:outline-blush"
            aria-label={previousLabel}
            onClick={() => move(PREVIOUS)}
          >
            <Icon name={IconName.WEST} />
          </Button>
          <Button
            variant={ButtonVariant.ICON_LIGHT}
            className="focus-visible:outline-blush"
            aria-label={nextLabel}
            onClick={() => move(NEXT)}
          >
            <Icon name={IconName.EAST} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export { AdvantagesStage };
