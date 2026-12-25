'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';

import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';

import { BackToTop } from './back-to-top';
import { MESSENGER_FALLBACK_CHANNELS } from './messenger-fallback-data';
import { MessengerPanel } from './messenger-panel';
import { useBinotelCallback } from './use-binotel-callback';
import { useContactDockPosition } from './use-contact-dock-position';
import { useMessengerChannels } from './use-messenger-channels';

import styles from './contact-dock.module.css';

const WIDE_DOCK = '(min-width: 72rem)';
const POINTER_TOLERANCE = 4;

const triggerClasses =
  'isolate flex cursor-pointer items-center justify-center gap-layout-10 focus-visible:-outline-offset-4 focus-visible:outline-current min-[72rem]:h-(--get-call-tab-height)';

function ContactDock({
  endpoint,
  widgetId,
  language,
  hasCallback,
  callbackLabel,
  phoneLabel,
}) {
  const translate = useTranslations('Common');
  const pathname = usePathname();
  const configuredChannels = useMessengerChannels({
    endpoint,
    widgetId,
    language,
  });
  const channels = configuredChannels.length
    ? configuredChannels
    : MESSENGER_FALLBACK_CHANNELS;
  const [dock, setDock] = useState(null);
  const [panel, setPanel] = useState(null);
  const messengerTriggerRef = useRef(null);
  const callbackTriggerRef = useRef(null);
  const messengerPressRef = useRef(null);
  const messengerClickRef = useRef(null);
  const firstChannelRef = useRef(null);
  const panelId = useId();
  const hasPanel = panel?.pathname === pathname;
  const isAway = useContactDockPosition(dock, hasPanel);
  const closeLabel = translate('close');
  const { isReady, openCallback } = useBinotelCallback({
    isEnabled: hasCallback,
    triggerRef: callbackTriggerRef,
    callbackLabel,
    closeLabel,
    phoneLabel,
  });

  if (panel && panel.pathname !== pathname) {
    setPanel(null);
  }

  useEffect(() => {
    if (!hasPanel) {
      return;
    }

    function handleOutsidePointer(event) {
      if (!dock?.contains(event.target)) {
        setPanel(null);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setPanel(null);
        messengerTriggerRef.current?.focus({ preventScroll: true });
      }
    }

    firstChannelRef.current?.focus({ preventScroll: true });
    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [dock, hasPanel]);

  function handleClose() {
    setPanel(null);
    messengerTriggerRef.current?.focus({ preventScroll: true });
  }

  function handleMessengerClick() {
    window.clearTimeout(messengerClickRef.current);
    setPanel(hasPanel ? null : { pathname, channels });
  }

  function handleMessengerPointerDown(event) {
    window.clearTimeout(messengerClickRef.current);
    messengerPressRef.current =
      !hasPanel &&
      event.pointerType === 'mouse' &&
      event.button === 0 &&
      window.matchMedia(WIDE_DOCK).matches
        ? { id: event.pointerId, x: event.clientX, y: event.clientY }
        : null;
  }

  function handleMessengerPointerUp(event) {
    const press = messengerPressRef.current;
    messengerPressRef.current = null;

    if (
      event.button !== 0 ||
      press?.id !== event.pointerId ||
      Math.hypot(event.clientX - press.x, event.clientY - press.y) >
        POINTER_TOLERANCE
    ) {
      return;
    }

    const trigger = event.currentTarget;
    // WebKit can deliver the pointer sequence without a click on the edge tab.
    // Let the native click run first so a completed press toggles the panel once.
    messengerClickRef.current = window.setTimeout(() => {
      if (
        trigger.isConnected &&
        trigger.getAttribute('aria-expanded') === 'false'
      ) {
        trigger.click();
      }
    }, 0);
  }

  function handleMessengerPointerLeave() {
    messengerPressRef.current = null;
  }

  function handleCallbackClick() {
    setPanel(null);
    openCallback();
  }

  const messengerLabel = translate('messengers');
  const panelChannels = hasPanel ? panel.channels : channels;

  return (
    <>
      <BackToTop label={translate('backToTop')} isPanelOpen={hasPanel} />
      <section
        ref={setDock}
        aria-label={translate('quickContact')}
        data-site-contact-dock=""
        className={cn(
          styles.dock,
          'fixed inset-x-0 inset-be-0 z-40 bg-brown min-[72rem]:inset-s-auto min-[72rem]:inset-be-layout-72 min-[72rem]:w-[var(--page-padding)]',
          isAway && styles.away
        )}
      >
        <button
          ref={messengerTriggerRef}
          type="button"
          aria-expanded={hasPanel}
          aria-controls={panelId}
          className={cn(
            styles.trigger,
            triggerClasses,
            'relative h-layout-52 w-full bg-brown text-blush'
          )}
          onClick={handleMessengerClick}
          onPointerDown={handleMessengerPointerDown}
          onPointerUp={handleMessengerPointerUp}
          onPointerLeave={handleMessengerPointerLeave}
          onPointerCancel={handleMessengerPointerLeave}
        >
          <Icon name={IconName.CHAT} className="pointer-events-none" />
          <span className={styles.caption}>{messengerLabel}</span>
        </button>
        <MessengerPanel
          id={panelId}
          isOpen={hasPanel}
          channels={panelChannels}
          firstChannelRef={firstChannelRef}
          label={messengerLabel}
          closeLabel={closeLabel}
          onClose={handleClose}
        />
      </section>
      {isReady && (
        <button
          ref={callbackTriggerRef}
          type="button"
          aria-haspopup="dialog"
          data-binotel-launcher-ready=""
          className={cn(
            styles.callback,
            styles.trigger,
            triggerClasses,
            'fixed inset-e-layout-12 z-40 h-layout-44 bg-primary px-layout-16 text-on-primary min-[72rem]:inset-e-0 min-[72rem]:w-[var(--page-padding)] min-[72rem]:px-0',
            hasPanel && 'max-[72rem]:invisible'
          )}
          onClick={handleCallbackClick}
        >
          <Icon name={IconName.PHONE} />
          <span className={styles.caption}>{callbackLabel}</span>
        </button>
      )}
    </>
  );
}

export { ContactDock };
