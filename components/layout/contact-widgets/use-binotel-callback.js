import { useEffect, useRef, useState } from 'react';

import { locales } from '@/lib/i18n/locales';

const LANGUAGE_CLASS_PREFIX = 'bingc-language-';
const LAUNCHER_ID = 'bingc-phone-button';
const PASSIVE_ID = 'bingc-passive';
const CLOSED_CLASS = 'bingc-passive-closed';
const PHONE_INPUT = '#bingc-passive-get-phone-form-input';
const CLOSE_BUTTON = '#bingc-passive-close-button';
const TAB_STOPS = 'a[href], input, select, button';
const SCHEDULE_LIST =
  '[id^="bingc-passive-date-selection-select-"][id$="-container"]';

const findFormLocale = form =>
  locales.find(
    ({ binotelLocale }) =>
      binotelLocale &&
      form.classList.contains(`${LANGUAGE_CLASS_PREFIX}${binotelLocale}`)
  );

function keepScheduleListOpen(event) {
  if (event.target.closest(SCHEDULE_LIST)) {
    // Binotel closes the picker on touchmove. Keep native scrolling inside the list.
    event.stopPropagation();
  }
}

function keepFocusInForm(event, form) {
  const stops = [...form.querySelectorAll(TAB_STOPS)].filter(
    element =>
      element.tabIndex >= 0 && !element.disabled && element.checkVisibility()
  );
  const boundary = event.shiftKey ? stops.at(0) : stops.at(-1);
  const opposite = event.shiftKey ? stops.at(-1) : stops.at(0);

  if (
    opposite &&
    (document.activeElement === boundary ||
      !stops.includes(document.activeElement))
  ) {
    event.preventDefault();
    opposite.focus({ preventScroll: true });
  }
}

function useBinotelCallback({
  isEnabled,
  triggerRef,
  callbackLabel,
  closeLabel,
  phoneLabel,
}) {
  const [isReady, setIsReady] = useState(false);
  const isFocusPendingRef = useRef(false);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    let form;
    const formObserver = new MutationObserver(syncForm);
    const insertionObserver = new MutationObserver(syncLauncher);

    function syncForm() {
      const phone = form.querySelector(PHONE_INPUT);

      if (phone && !phone.hasAttribute('aria-label')) {
        phone.setAttribute('aria-label', phoneLabel);
      }

      if (form.classList.contains(CLOSED_CLASS) && isFocusPendingRef.current) {
        form.removeAttribute('aria-modal');
        isFocusPendingRef.current = false;
        triggerRef.current?.focus({ preventScroll: true });
      }
    }

    function syncLauncher() {
      const nextForm = document.getElementById(PASSIVE_ID);
      setIsReady(Boolean(nextForm && document.getElementById(LAUNCHER_ID)));

      if (form === nextForm) {
        return;
      }

      formObserver.disconnect();
      form?.removeEventListener('touchmove', keepScheduleListOpen, true);
      form = nextForm;

      if (form) {
        form.addEventListener('touchmove', keepScheduleListOpen, {
          capture: true,
          passive: true,
        });
        form.setAttribute('role', 'dialog');
        form.setAttribute('aria-label', callbackLabel);
        const formLocale = findFormLocale(form);

        if (formLocale) {
          form.lang = formLocale.code;
        }
        form
          .querySelector(CLOSE_BUTTON)
          ?.setAttribute('aria-label', closeLabel);
        formObserver.observe(form, {
          attributes: true,
          attributeFilter: ['class'],
          childList: true,
          subtree: true,
        });
        syncForm();
      }
    }

    function handleKey(event) {
      if (
        !isFocusPendingRef.current ||
        !form ||
        form.classList.contains(CLOSED_CLASS)
      ) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        form.querySelector(CLOSE_BUTTON)?.click();
      } else if (event.key === 'Tab') {
        keepFocusInForm(event, form);
      }
    }

    insertionObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    document.addEventListener('keydown', handleKey);
    syncLauncher();

    return () => {
      formObserver.disconnect();
      insertionObserver.disconnect();
      form?.removeEventListener('touchmove', keepScheduleListOpen, true);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isEnabled, triggerRef, callbackLabel, closeLabel, phoneLabel]);

  function openCallback() {
    const form = document.getElementById(PASSIVE_ID);
    const launcher = document.getElementById(LAUNCHER_ID);

    if (form && launcher) {
      launcher.click();
      isFocusPendingRef.current = !form.classList.contains(CLOSED_CLASS);

      if (isFocusPendingRef.current) {
        form.setAttribute('aria-modal', 'true');
      }
    }
  }

  return { isReady: isEnabled && isReady, openCallback };
}

export { useBinotelCallback };
