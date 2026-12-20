'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { AnalyticsEvent } from '@/lib/analytics/events';
import { cn } from '@/lib/cn';

import { useMessengerPosition } from './use-messenger-position';

function MessengerLauncher({ channels }) {
  const translate = useTranslations('Common');
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const hostRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const isHidden = useMessengerPosition({ hostRef, panelRef });
  const label = translate('messengers');
  const hasPanel = isOpen && !isHidden;
  const iconName = hasPanel ? IconName.CLOSE : IconName.CHAT;

  useEffect(() => {
    if (!hasPanel) {
      return;
    }

    function handleOutsidePointer(event) {
      if (!hostRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer);
    return () =>
      document.removeEventListener('pointerdown', handleOutsidePointer);
  }, [hasPanel]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && hasPanel) {
      event.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  }

  function handleToggle() {
    setIsOpen(open => !open);
  }

  return (
    <section
      ref={hostRef}
      aria-label={label}
      data-messenger-widget=""
      className={cn(
        'fixed inset-s-[max(var(--spacing-layout-16),env(safe-area-inset-left))] inset-bs-auto inset-be-[max(var(--spacing-layout-16),env(safe-area-inset-bottom))] z-40 size-layout-52 lg:inset-s-auto lg:inset-e-[var(--contact-inline-end,var(--spacing-layout-24))] lg:inset-be-[calc(var(--contact-binotel-top,var(--spacing-layout-16))+var(--spacing-layout-12))] [body:has(dialog[open])_&]:invisible',
        isHidden && 'invisible'
      )}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={hasPanel}
        aria-controls={panelId}
        className="grid size-full cursor-pointer place-items-center border border-blush/40 bg-brown text-blush focus-visible:-outline-offset-4 focus-visible:outline-blush"
        onClick={handleToggle}
      >
        <Icon name={iconName} />
      </button>
      <div
        id={panelId}
        ref={panelRef}
        inert={!hasPanel}
        className={cn(
          'absolute inset-s-0 inset-be-full mb-layout-8 max-h-[min(40dvh,20rem,var(--contact-panel-height,20rem))] w-[min(20rem,calc(100vw-2*var(--spacing-layout-16)),var(--contact-panel-room,20rem))] overflow-y-auto overscroll-contain border border-blush/40 bg-brown p-layout-12 text-blush lg:inset-s-auto lg:inset-e-0',
          !hasPanel && 'invisible'
        )}
      >
        <ul role="list">
          {channels.map(({ href, label: channel, isWeb }) => {
            const target = isWeb ? '_blank' : undefined;
            const rel = isWeb ? 'noopener' : undefined;

            return (
              <li
                key={href}
                className="border-bs border-blush/40 first:border-bs-0"
              >
                <a
                  href={href}
                  target={target}
                  rel={rel}
                  data-track={AnalyticsEvent.MESSENGER_CLICK}
                  className="flex min-h-layout-44 items-center justify-between gap-layout-8 px-layout-8 text-body-small wrap-anywhere underline-offset-4 hover:underline focus-visible:-outline-offset-4 focus-visible:outline-blush"
                >
                  {channel}
                  <Icon name={IconName.ARROW} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export { MessengerLauncher };
