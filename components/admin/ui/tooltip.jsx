'use client';

import { useState } from 'react';

import { TooltipAlign } from '@/components/admin/ui/tooltip-align';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

const ESCAPE_KEY = 'Escape';

const ALIGN_CLASSES = {
  [TooltipAlign.CENTER]: 'inset-x-0 mx-auto',
  [TooltipAlign.END]: 'end-0',
};

function Tooltip({ align = TooltipAlign.CENTER, children, id, label }) {
  const [isDismissed, setIsDismissed] = useState(false);
  const visibilityClassName = isDismissed
    ? 'hidden'
    : 'hidden group-hover/tooltip:block group-has-focus-visible/tooltip:block';

  const handleKeyDown = event => {
    if (event.key === ESCAPE_KEY) {
      setIsDismissed(true);
    }
  };

  const handleLeave = () => {
    setIsDismissed(false);
  };

  return (
    <span
      className="group/tooltip relative inline-flex"
      onBlur={handleLeave}
      onKeyDown={handleKeyDown}
      onPointerLeave={handleLeave}
    >
      {children}
      <span
        id={id}
        className={cn(
          'absolute top-full z-1 w-max pt-layout-4',
          requireEntry(ALIGN_CLASSES, align, 'tooltip align'),
          visibilityClassName
        )}
        role="tooltip"
      >
        <span className="block bg-foreground px-layout-8 py-layout-4 text-label whitespace-nowrap text-white">
          {label}
        </span>
      </span>
    </span>
  );
}

export { Tooltip };
