const RESIZE_EVENT = 'resize';
const SCROLL_EVENT = 'scroll';
const VIEWPORT_GAP = 12;
const POPOVER_GAP = 8;
const POPOVER_OPEN_STATE = 'open';
const POPOVER_MAX_INLINE_SIZE = `calc(100vw - ${VIEWPORT_GAP * 2}px)`;

const closeOnViewportChange = ({ popover, trigger }) => {
  const handleResize = () => {
    if (!popover.contains(document.activeElement)) {
      popover.hidePopover();
    }
  };
  const handleScroll = event => {
    if (event.target.contains?.(trigger)) {
      popover.hidePopover();
    }
  };

  window.addEventListener(RESIZE_EVENT, handleResize);
  window.addEventListener(SCROLL_EVENT, handleScroll, true);

  return () => {
    window.removeEventListener(RESIZE_EVENT, handleResize);
    window.removeEventListener(SCROLL_EVENT, handleScroll, true);
  };
};

const getInlineStart = ({ popoverBounds, triggerBounds }) => {
  const { clientWidth } = document.documentElement;
  const maxInlineStart = clientWidth - popoverBounds.width - VIEWPORT_GAP;

  return Math.max(VIEWPORT_GAP, Math.min(triggerBounds.left, maxInlineStart));
};

const getBlockStart = ({ popoverBounds, triggerBounds }) => {
  const { clientHeight } = document.documentElement;
  const spaceBelow = clientHeight - triggerBounds.bottom - VIEWPORT_GAP;
  const spaceAbove = triggerBounds.top - VIEWPORT_GAP;
  const isAbove =
    spaceBelow < popoverBounds.height + POPOVER_GAP && spaceAbove > spaceBelow;

  return isAbove
    ? Math.max(
        VIEWPORT_GAP,
        triggerBounds.top - POPOVER_GAP - popoverBounds.height
      )
    : triggerBounds.bottom + POPOVER_GAP;
};

const getPopoverPosition = placement => ({
  insetInlineStart: getInlineStart(placement),
  insetBlockStart: getBlockStart(placement),
});

export {
  closeOnViewportChange,
  getPopoverPosition,
  POPOVER_MAX_INLINE_SIZE,
  POPOVER_OPEN_STATE,
};
