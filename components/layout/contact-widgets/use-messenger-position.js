import { useEffect, useState } from 'react';

const DESKTOP = '(min-width: 64rem)';
const BINOTEL_BUTTON = '#bingc-phone-button';
const PROTECTED_CONTROLS = '[data-floating-contact-clear], #contacts form';

const overlapsInline = (a, b) => a.left < b.right && a.right > b.left;

const overlapsRect = (a, b) =>
  overlapsInline(a, b) && a.top < b.bottom && a.bottom > b.top;

function getPanelRoom(panel, obstacles, gap) {
  const bottomEdge = obstacles.reduce((edge, obstacle) => {
    const isAbovePanelAnchor = obstacle.top < panel.bottom;
    const isInLane = overlapsInline(panel, obstacle);

    return isAbovePanelAnchor && isInLane
      ? Math.max(edge, obstacle.bottom)
      : edge;
  }, 0);

  return Math.max(0, panel.bottom - bottomEdge - gap);
}

function useMessengerPosition({ hostRef, panelRef }) {
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const desktop = window.matchMedia(DESKTOP);
    const style = getComputedStyle(host);
    const gap = Number.parseFloat(
      style.getPropertyValue('--spacing-layout-12')
    );
    const minPanelRoom = Number.parseFloat(
      style.getPropertyValue('--spacing-layout-72')
    );
    let frame = 0;
    let binotel = null;

    const update = () => {
      frame = 0;
      const button = document.querySelector(BINOTEL_BUTTON);

      if (button !== binotel) {
        visibilityObserver.disconnect();
        if (binotel) {
          sizeObserver.unobserve(binotel);
        }
        if (button) {
          sizeObserver.observe(button);
          visibilityObserver.observe(button, {
            attributes: true,
            attributeFilter: ['class', 'style', 'hidden'],
          });
        }
        binotel = button;
      }

      const binotelBox = button?.getBoundingClientRect();
      const isBinotelVisible =
        binotelBox?.width > 0 &&
        binotelBox.height > 0 &&
        binotelBox.bottom > 0 &&
        binotelBox.top < window.innerHeight &&
        getComputedStyle(button).visibility === 'visible';

      if (desktop.matches && isBinotelVisible) {
        host.style.setProperty(
          '--contact-inline-end',
          `${Math.max(0, innerWidth - binotelBox.right)}px`
        );
        host.style.setProperty(
          '--contact-binotel-top',
          `${innerHeight - binotelBox.top}px`
        );
      } else {
        host.style.removeProperty('--contact-inline-end');
        host.style.removeProperty('--contact-binotel-top');
      }

      const launcher = host.getBoundingClientRect();

      if (!desktop.matches && isBinotelVisible) {
        const room = Math.max(0, binotelBox.left - launcher.left - gap);
        host.style.setProperty('--contact-panel-room', `${room}px`);
      } else {
        host.style.removeProperty('--contact-panel-room');
      }

      const obstacles = [...document.querySelectorAll(PROTECTED_CONTROLS)]
        .map(control => control.getBoundingClientRect())
        .filter(rect => rect.width > 0 && rect.height > 0);

      if (isBinotelVisible) {
        obstacles.push(binotelBox);
      }

      const panel = panelRef.current.getBoundingClientRect();
      const room = getPanelRoom(panel, obstacles, gap);
      const isLauncherBlocked = obstacles.some(obstacle =>
        overlapsRect(launcher, obstacle)
      );

      host.style.setProperty('--contact-panel-height', `${room}px`);
      setIsHidden(
        isLauncherBlocked ||
          launcher.top < 0 ||
          room < minPanelRoom ||
          panel.width < launcher.width
      );
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };
    const sizeObserver = new ResizeObserver(schedule);
    const insertionObserver = new MutationObserver(schedule);
    const visibilityObserver = new MutationObserver(schedule);
    sizeObserver.observe(document.body);
    sizeObserver.observe(host);
    sizeObserver.observe(panelRef.current);
    insertionObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      insertionObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
    };
  }, [hostRef, panelRef]);

  return isHidden;
}

export { useMessengerPosition };
