const OPTION_HEIGHT = 36;
const MENU_PADDING = 14;
const MAX_MENU_HEIGHT = 288;
const MIN_FLIP_SPACE = 180;
const VIEWPORT_GAP = 12;
const MENU_GAP = 8;
const MIN_MENU_HEIGHT = 100;
const MIN_MENU_INLINE_SIZE = 120;

const getSelectMenuPosition = ({ bounds, optionCount }) => {
  const estimatedHeight = Math.min(
    optionCount * OPTION_HEIGHT + MENU_PADDING,
    MAX_MENU_HEIGHT
  );
  const { clientHeight, clientWidth } = document.documentElement;
  const spaceBelow = clientHeight - bounds.bottom - VIEWPORT_GAP;
  const isAbove =
    spaceBelow < Math.min(estimatedHeight, MIN_FLIP_SPACE) &&
    bounds.top > spaceBelow;
  const inlineSize = Math.min(
    Math.max(bounds.width, MIN_MENU_INLINE_SIZE),
    clientWidth - VIEWPORT_GAP * 2
  );

  return {
    insetInlineStart: Math.max(
      VIEWPORT_GAP,
      Math.min(bounds.left, clientWidth - inlineSize - VIEWPORT_GAP)
    ),
    insetBlockStart: isAbove
      ? Math.max(VIEWPORT_GAP, bounds.top - estimatedHeight - MENU_GAP)
      : bounds.bottom + MENU_GAP,
    inlineSize,
    maxBlockSize: isAbove
      ? Math.min(estimatedHeight, bounds.top - VIEWPORT_GAP - MENU_GAP)
      : Math.max(MIN_MENU_HEIGHT, Math.min(estimatedHeight, spaceBelow)),
  };
};

export { getSelectMenuPosition };
