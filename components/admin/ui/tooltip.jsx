'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';

const ESCAPE_KEY = 'Escape';

function Tooltip({ children, id, label }) {
  const [isDismissed, setIsDismissed] = useState(false);
  const visibilityClassName = isDismissed
    ? 'invisible'
    : 'invisible group-hover/tooltip:visible group-has-focus-visible/tooltip:visible';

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
          'absolute inset-x-0 top-full z-1 mx-auto w-max pt-layout-4',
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
