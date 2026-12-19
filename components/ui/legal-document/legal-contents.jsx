'use client';

import { useEffect, useRef, useState } from 'react';

const READING_LINE_RATIO = 0.25;
const ANCHOR_TOLERANCE = 1;

function LegalContents({ items, label, sheetId }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const progressRef = useRef(null);

  useEffect(() => {
    const sheet = document.querySelector(`#${sheetId}`);
    const progress = progressRef.current;
    const sections = items.map(({ id }) => document.querySelector(`#${id}`));
    let frame = 0;
    let anchorOffset = 0;

    const update = () => {
      frame = 0;
      const readingLine = Math.max(
        window.innerHeight * READING_LINE_RATIO,
        anchorOffset + ANCHOR_TOLERANCE
      );
      const active =
        sections.findLast(
          section => section.getBoundingClientRect().top <= readingLine
        ) ?? sections[0];
      const { top, bottom, height } = sheet.getBoundingClientRect();

      setActiveId(bottom > readingLine ? active.id : undefined);
      progress.value = Math.max(0, Math.min(1, (readingLine - top) / height));
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const handleResize = () => {
      anchorOffset = Number.parseFloat(
        getComputedStyle(sections[0]).scrollMarginBlockStart
      );
      schedule();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize);
    const observer = new ResizeObserver(schedule);
    observer.observe(sheet);
    handleResize();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [items, sheetId]);

  return (
    <nav
      aria-labelledby="legal-contents-heading"
      className="lg:sticky lg:inset-bs-[calc(var(--spacing-header)+var(--spacing-layout-24))] lg:max-h-[calc(100svh-var(--spacing-header)-var(--spacing-layout-48))] lg:overflow-y-auto lg:overscroll-contain"
    >
      <p
        id="legal-contents-heading"
        className="mb-layout-12 text-label text-muted uppercase"
      >
        {label}
      </p>
      <div className="relative lg:ps-layout-16">
        <progress
          ref={progressRef}
          aria-hidden="true"
          max={1}
          value={0}
          className="absolute inset-y-0 inset-s-0 hidden h-full w-px appearance-none bg-line [writing-mode:vertical-lr] lg:block [&::-moz-progress-bar]:bg-foreground [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-foreground"
        />
        <ol
          role="list"
          className="grid gap-x-layout-24 nav-language:grid-cols-2 lg:grid-cols-1"
        >
          {items.map(({ id, label: sectionLabel, number }) => {
            const ariaCurrent = id === activeId ? 'location' : undefined;

            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={ariaCurrent}
                  className="grid grid-cols-[2.4em_minmax(0,1fr)] items-baseline py-layout-8 text-functional text-muted hover:text-foreground focus-visible:outline-offset-[-1px] aria-[current=location]:text-foreground motion-safe:transition-colors motion-safe:duration-control motion-safe:ease-smooth"
                >
                  <span aria-hidden="true" className="text-fine tabular-nums">
                    {number}
                  </span>
                  {sectionLabel}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

export { LegalContents };
