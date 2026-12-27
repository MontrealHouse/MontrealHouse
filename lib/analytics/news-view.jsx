'use client';

import { useEffect, useRef } from 'react';

import { AnalyticsEvent } from './events';
import { track } from './track';

function NewsView({ sectionId }) {
  const isRecordedRef = useRef(false);

  useEffect(() => {
    const section = document.querySelector(`#${sectionId}`);

    if (
      !section ||
      isRecordedRef.current ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(entries => {
      if (
        isRecordedRef.current ||
        !entries.some(entry => entry.isIntersecting)
      ) {
        return;
      }

      isRecordedRef.current = true;
      observer.disconnect();
      track(AnalyticsEvent.VIEW_NEWS_BLOCK);
    });
    observer.observe(section);

    return () => observer.disconnect();
  }, [sectionId]);

  return null;
}

export { NewsView };
