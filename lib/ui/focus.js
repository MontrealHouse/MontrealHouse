const FOCUSABLE_SELECTOR =
  'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';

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

export { getFocusableElements, trapFocus };
