'use client';

import { useEffect } from 'react';

import { AnalyticsEvent } from './events';
import { track } from './track';

const MIDDLE_MOUSE_BUTTON = 1;

const trackedClicks = new Set([
  AnalyticsEvent.MESSENGER_CLICK,
  AnalyticsEvent.OPEN_3D_MODULE,
  AnalyticsEvent.OPEN_LAYOUT_CARD,
  AnalyticsEvent.LANGUAGE_CHANGE,
]);

function handleClick(event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const control = event.target.closest('a[href], button[data-track]');

  if (!control || (event.type === 'auxclick' && !control.matches('a[href]'))) {
    return;
  }

  if (control.matches('a[href^="tel:" i]')) {
    track(AnalyticsEvent.PHONE_CLICK);
    return;
  }

  const name = control.dataset.track;

  if (trackedClicks.has(name)) {
    track(name, { locale: control.hreflang });
  }
}

function handleAuxClick(event) {
  if (event.button === MIDDLE_MOUSE_BUTTON) {
    handleClick(event);
  }
}

function ClickTracking() {
  useEffect(() => {
    document.addEventListener('click', handleClick, true);
    document.addEventListener('auxclick', handleAuxClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('auxclick', handleAuxClick, true);
    };
  }, []);

  return null;
}

export { ClickTracking };
