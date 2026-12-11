'use client';

import { useState } from 'react';

import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { Icon } from '@/components/ui/icon/icon';
import { IconName } from '@/components/ui/icon/icon-name';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';
import { getFocusableElements } from '@/lib/ui/focus';

const DEFAULT_CLASS = 'border px-3 py-2';
const VARIANT_BASE_CLASS =
  'flex min-h-section-80 items-start gap-brand-16 rounded-16 border p-alert-inset';
const KEYBOARD_CLICK_DETAIL = 0;

const VARIANT_CLASSES = {
  [AlertVariant.WARNING]: 'border-warning/20 bg-warning-surface text-warning',
};

const VARIANT_ICONS = {
  [AlertVariant.WARNING]: IconName.TRIANGLE_ALERT,
};

const moveFocusPast = button => {
  const alert = button.parentElement;
  const focusable = getFocusableElements(alert.ownerDocument.body);
  const index = focusable.indexOf(button);
  const next = focusable
    .slice(index + 1)
    .find(element => !alert.contains(element));
  const previous = focusable
    .slice(0, index)
    .findLast(element => !alert.contains(element));

  (next ?? previous)?.focus();
};

function Alert({
  children,
  className,
  dismissLabel,
  isDismissible = false,
  variant,
}) {
  const [isDismissed, setIsDismissed] = useState(false);

  const handleDismiss = event => {
    if (event.detail === KEYBOARD_CLICK_DETAIL) {
      moveFocusPast(event.currentTarget);
    }

    setIsDismissed(true);
  };

  if (isDismissed) {
    return null;
  }

  if (variant === undefined) {
    return (
      <div role="alert" className={cn(DEFAULT_CLASS, className)}>
        {children}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className={cn(VARIANT_BASE_CLASS, VARIANT_CLASSES[variant], className)}
    >
      <Icon name={VARIANT_ICONS[variant]} size={IconSize.SIZE_22} />
      <div className="flex min-w-0 flex-1 flex-col gap-brand-4 text-functional">
        {children}
      </div>
      {isDismissible ? (
        <button
          type="button"
          aria-label={dismissLabel}
          className="flex size-layout-44 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full border-0 bg-transparent text-current hover:bg-white/50"
          onClick={handleDismiss}
        >
          <Icon name={IconName.CLOSE} size={IconSize.SIZE_20} />
        </button>
      ) : null}
    </div>
  );
}

export { Alert };
