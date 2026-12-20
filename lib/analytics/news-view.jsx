'use client';

import { useEffect, useRef } from 'react';

import { AnalyticsEvent } from './events';
import { track } from './track';

function NewsView({ sectionId }) {
  const recorded = useRef(false);

  useEffect(() => {
    const section = document.getElementById(sectionId);

    if (!section || recorded.current || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(entries => {
      if (recorded.current || !entries.some(entry => entry.isIntersecting)) {
        return;
      }

      recorded.current = true;
      observer.disconnect();
      track(AnalyticsEvent.VIEW_NEWS_BLOCK);
    });
    observer.observe(section);

    return () => observer.disconnect();
  }, [sectionId]);

  return null;
}

export { NewsView };
