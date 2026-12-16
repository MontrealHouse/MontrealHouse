'use client';

import { useState } from 'react';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { AlertVariant } from '@/components/ui/alert/alert-variant';
import { IconSize } from '@/components/ui/icon/icon-size';
import { cn } from '@/lib/cn';
import { getFocusableElements } from '@/lib/ui/focus';

const VARIANT_BASE_CLASS =
  'flex min-h-layout-80 items-start gap-layout-16 border p-alert-inset';
const KEYBOARD_CLICK_DETAIL = 0;

const VARIANT_CLASSES = {
  [AlertVariant.WARNING]: 'border-warning bg-warning-surface text-warning',
  [AlertVariant.ERROR]: 'border-primary bg-blush text-foreground',
};

const VARIANT_ICONS = {
  [AlertVariant.WARNING]: AdminIconName.TRIANGLE_ALERT,
  [AlertVariant.ERROR]: AdminIconName.CIRCLE_X,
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

  return (
    <div
      role="alert"
      className={cn(VARIANT_BASE_CLASS, VARIANT_CLASSES[variant], className)}
    >
      <AdminIcon name={VARIANT_ICONS[variant]} size={IconSize.SIZE_22} />
      <div className="flex min-w-0 flex-1 flex-col gap-layout-4 text-functional">
        {children}
      </div>
      {isDismissible ? (
        <button
          type="button"
          aria-label={dismissLabel}
          className="flex size-layout-44 shrink-0 cursor-pointer appearance-none items-center justify-center border-0 bg-transparent text-current hover:bg-white/50"
          onClick={handleDismiss}
        >
          <AdminIcon name={AdminIconName.CLOSE} size={IconSize.SIZE_20} />
        </button>
      ) : null}
    </div>
  );
}

export { Alert };
