'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { cn } from '@/lib/cn';

import { MessengerPanel } from './messenger-panel';
import { useBinotelCallback } from './use-binotel-callback';
import { useContactDockPosition } from './use-contact-dock-position';
import { useMessengerChannels } from './use-messenger-channels';

import styles from './contact-dock.module.css';

const triggerClasses =
  'relative isolate flex h-layout-52 cursor-pointer items-center justify-center gap-layout-10 focus-visible:-outline-offset-4 focus-visible:outline-current min-[72rem]:h-[5.5rem]';

function ContactDock({
  endpoint,
  widgetId,
  language,
  hasCallback,
  callbackLabel,
  phoneLabel,
}) {
  const translate = useTranslations('Common');
  const channels = useMessengerChannels({ endpoint, widgetId, language });
  const [dock, setDock] = useState(null);
  const [isMessengerOpen, setIsMessengerOpen] = useState(false);
  const messengerTrigger = useRef(null);
  const callbackTrigger = useRef(null);
  const firstChannel = useRef(null);
  const panelId = useId();
  const hasMessenger = channels.length > 0;
  const hasPanel = hasMessenger && isMessengerOpen;
  const isAway = useContactDockPosition(dock, hasPanel);
  const closeLabel = translate('close');
  const { isReady, openCallback } = useBinotelCallback({
    enabled: hasCallback,
    triggerRef: callbackTrigger,
    callbackLabel,
    closeLabel,
    phoneLabel,
  });

  useEffect(() => {
    if (!hasPanel) {
      return;
    }

    function handleOutsidePointer(event) {
      if (!dock?.contains(event.target)) {
        setIsMessengerOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsMessengerOpen(false);
        messengerTrigger.current?.focus({ preventScroll: true });
      }
    }

    firstChannel.current?.focus({ preventScroll: true });
    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [dock, hasPanel]);

  function handleClose() {
    setIsMessengerOpen(false);
    messengerTrigger.current?.focus({ preventScroll: true });
  }

  if (!hasMessenger && !isReady) {
    return null;
  }

  const messengerLabel = translate('messengers');

  return (
    <section
      ref={setDock}
      aria-label={translate('quickContact')}
      data-site-contact-dock=""
      data-binotel-launcher-ready={isReady ? '' : undefined}
      className={cn(
        styles.dock,
        'fixed inset-x-0 inset-be-0 z-40 bg-brown min-[72rem]:inset-s-auto min-[72rem]:inset-be-layout-72 min-[72rem]:w-[var(--page-padding)]',
        isAway && styles.away
      )}
    >
      <div className="grid auto-cols-fr grid-flow-col min-[72rem]:grid-flow-row min-[72rem]:auto-rows-fr min-[72rem]:gap-px">
        {hasMessenger && (
          <button
            ref={messengerTrigger}
            type="button"
            aria-expanded={hasPanel}
            aria-controls={panelId}
            className={cn(
              styles.trigger,
              triggerClasses,
              'bg-brown text-blush'
            )}
            onClick={() => setIsMessengerOpen(open => !open)}
          >
            <Icon name={IconName.CHAT} />
            <span className={styles.caption}>{messengerLabel}</span>
          </button>
        )}
        {isReady && (
          <button
            ref={callbackTrigger}
            type="button"
            aria-haspopup="dialog"
            className={cn(
              styles.trigger,
              triggerClasses,
              'bg-primary text-on-primary'
            )}
            onClick={() => {
              setIsMessengerOpen(false);
              openCallback();
            }}
          >
            <Icon name={IconName.PHONE} />
            <span className={styles.caption}>{callbackLabel}</span>
          </button>
        )}
      </div>
      {hasMessenger && (
        <MessengerPanel
          id={panelId}
          isOpen={hasPanel}
          channels={channels}
          firstChannel={firstChannel}
          label={messengerLabel}
          closeLabel={closeLabel}
          onClose={handleClose}
        />
      )}
    </section>
  );
}

export { ContactDock };
