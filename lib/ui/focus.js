const FOCUSABLE_SELECTOR =
  'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
const RIGHT_TO_LEFT = 'rtl';
const FIRST_ITEM = 0;
const NOT_FOUND = -1;

const getNextIndex = (index, count) => (index + 1) % count;
const getPreviousIndex = (index, count) => (index - 1 + count) % count;

const ARROW_MOVES = new Map([
  ['ArrowRight', getNextIndex],
  ['ArrowLeft', getPreviousIndex],
]);

const MIRRORED_ARROW_MOVES = new Map([
  ['ArrowRight', getPreviousIndex],
  ['ArrowLeft', getNextIndex],
]);

const EDGE_MOVES = new Map([
  ['Home', () => FIRST_ITEM],
  ['End', (index, count) => count - 1],
]);

const canReceiveFocus = element =>
  !element.matches(':disabled') &&
  element.tabIndex >= 0 &&
  !element.closest('[inert]') &&
  element.getClientRects().length > 0 &&
  getComputedStyle(element).visibility === 'visible';

const getFocusableElements = container =>
  [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(canReceiveFocus);

const trapFocus = (event, container) => {
  if (event.key !== 'Tab' || event.defaultPrevented) {
    return;
  }

  const focusable = getFocusableElements(container);
  const first = focusable.at(0);
  const last = focusable.at(-1);

  if (!first) {
    event.preventDefault();
    return;
  }

  const activeElement = container.ownerDocument.activeElement;
  const isFocusOutside = !container.contains(activeElement);

  if (event.shiftKey && (activeElement === first || isFocusOutside)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (activeElement === last || isFocusOutside)) {
    event.preventDefault();
    first.focus();
  }
};

const findItemForKey = (event, selector) => {
  const group = event.currentTarget;
  const isRightToLeft = getComputedStyle(group).direction === RIGHT_TO_LEFT;
  const arrowMoves = isRightToLeft ? MIRRORED_ARROW_MOVES : ARROW_MOVES;
  const move = arrowMoves.get(event.key) ?? EDGE_MOVES.get(event.key);

  if (!move) {
    return undefined;
  }

  const items = [...group.querySelectorAll(selector)];
  const index = items.indexOf(event.target);

  if (index === NOT_FOUND) {
    return undefined;
  }

  return items[move(index, items.length)];
};

export { findItemForKey, getFocusableElements, trapFocus };
