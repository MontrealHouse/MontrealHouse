import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { CONTACTS_ANCHOR } from '@/lib/site/navigation';

const WIDE_DOCK = '(min-width: 72rem)';
const TOP_ID = 'top';
const ALWAYS_CLEAR = `#${TOP_ID}, [data-floating-contact-clear]`;
const BAR_CLEAR = `${CONTACTS_ANCHOR} form`;

function useContactDockPosition(dock, hasPanel) {
  const pathname = usePathname();
  const [isAway, setIsAway] = useState(true);

  useEffect(() => {
    if (!dock || hasPanel) {
      return;
    }

    const wide = window.matchMedia(WIDE_DOCK);
    const sizeObserver = new ResizeObserver(schedule);
    let frame = 0;

    function update() {
      frame = 0;
      const box = dock.getBoundingClientRect();
      const selector = wide.matches
        ? ALWAYS_CLEAR
        : `${ALWAYS_CLEAR}, ${BAR_CLEAR}`;
      const gap = Number.parseFloat(
        getComputedStyle(dock).getPropertyValue('--spacing-layout-16')
      );

      const isBlocked = [...document.querySelectorAll(selector)].some(node => {
        const area = node.getBoundingClientRect();

        return (
          area.width > 0 &&
          area.height > 0 &&
          area.top < box.bottom + gap &&
          area.bottom > box.top - gap &&
          (node.id === TOP_ID ||
            (area.left < box.right && area.right > box.left))
        );
      });

      setIsAway(isBlocked);
    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    sizeObserver.observe(document.body);
    sizeObserver.observe(dock);
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
    };
  }, [dock, hasPanel, pathname]);

  return isAway && !hasPanel;
}

export { useContactDockPosition };
