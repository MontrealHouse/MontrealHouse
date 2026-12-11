'use client';

import { Children, isValidElement, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { getSelectMenuPosition } from '@/components/ui/select/select-menu-position';
import { setHiddenFieldValue } from '@/components/ui/select/set-hidden-field-value';
import { useControlId } from '@/components/ui/use-control-id';

const TYPEAHEAD_TIMEOUT_MS = 700;
const OPTION_SELECTOR = '[role="option"]';
const LISTBOX_SELECTOR = '[role="listbox"]';
const POPOVER_OPEN_STATE = 'open';
const NEXT = 1;
const PREVIOUS = -1;

const toOptionItems = children =>
  Children.toArray(children)
    .filter(isValidElement)
    .map(option => ({
      value: String(option.props.value ?? option.props.children ?? ''),
      label: option.props.children,
      disabled: Boolean(option.props.disabled),
    }));

const findEnabledIndices = options =>
  options.flatMap((option, index) => (option.disabled ? [] : [index]));

const findNextEnabledIndex = (options, fromIndex, direction) => {
  const count = options.length;
  const indices = Array.from(
    { length: count },
    (_, step) => (fromIndex + direction * (step + 1) + count) % count
  );

  return indices.find(index => !options[index].disabled);
};

const isTypeaheadKey = event =>
  event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

function useSelectControl({
  children,
  defaultValue,
  disabled,
  id,
  onChange,
  value,
}) {
  const controlId = useControlId(id);
  const menuId = `${controlId}-options`;
  const options = toOptionItems(children);
  const initialValue = String(defaultValue ?? options[0]?.value ?? '');
  const [internalValue, setInternalValue] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState({});
  const selectedValue = String(value ?? internalValue);
  const selectedIndex = options.findIndex(
    option => option.value === selectedValue
  );
  const triggerRef = useRef(null);
  const nativeRef = useRef(null);
  const menuRef = useRef(null);
  const searchRef = useRef({ text: '', time: 0 });
  const isPointerActivationRef = useRef(false);

  useEffect(() => {
    const form = nativeRef.current?.form;
    const handleReset = () => {
      setInternalValue(initialValue);
      menuRef.current?.hidePopover();
    };

    form?.addEventListener('reset', handleReset);

    return () => form?.removeEventListener('reset', handleReset);
  }, [initialValue]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const close = () => menuRef.current?.hidePopover();
    const handleScroll = event => {
      if (event.target.contains?.(triggerRef.current)) {
        close();
      }
    };

    window.addEventListener('resize', close);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && !isPointerActivationRef.current) {
      const optionElements = menuRef.current?.querySelectorAll(OPTION_SELECTOR);
      optionElements?.[activeIndex]?.scrollIntoView({ block: 'nearest' });
    }

    isPointerActivationRef.current = false;
  }, [activeIndex, isOpen]);

  const centerOption = index => {
    const listbox = menuRef.current?.querySelector(LISTBOX_SELECTOR);
    const option = listbox?.querySelectorAll(OPTION_SELECTOR)[index];

    if (!listbox || !option) {
      return;
    }

    const optionTop =
      option.getBoundingClientRect().top -
      listbox.getBoundingClientRect().top +
      listbox.scrollTop;
    listbox.scrollTop =
      optionTop - (listbox.clientHeight - option.offsetHeight) / 2;
  };

  const show = () => {
    const bounds = triggerRef.current?.getBoundingClientRect();

    if (!bounds || disabled || options.length === 0) {
      return;
    }

    const firstEnabled = options.findIndex(option => !option.disabled);
    const openingIndex =
      options[selectedIndex]?.disabled || selectedIndex < 0
        ? Math.max(0, firstEnabled)
        : selectedIndex;

    flushSync(() => {
      setPosition(
        getSelectMenuPosition({
          bounds,
          optionCount: options.length,
        })
      );
      setActiveIndex(openingIndex);
    });
    menuRef.current?.showPopover();
    centerOption(openingIndex);
  };

  const choose = index => {
    const option = options[index];

    if (!option || option.disabled) {
      return;
    }

    setInternalValue(option.value);
    setHiddenFieldValue(nativeRef.current, option.value);
    menuRef.current?.hidePopover();
    triggerRef.current?.focus({ preventScroll: true });
  };

  const move = direction => {
    if (!isOpen) {
      show();
      return;
    }

    setActiveIndex(
      findNextEnabledIndex(options, activeIndex, direction) ?? activeIndex
    );
  };

  const handleArrowKey = event => {
    event.preventDefault();
    move(event.key === 'ArrowDown' ? NEXT : PREVIOUS);
  };

  const handleSelectionKey = event => {
    event.preventDefault();

    if (isOpen) {
      choose(activeIndex);
    } else {
      show();
    }
  };

  const handleDismissKey = event => {
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
    }

    menuRef.current?.hidePopover();
  };

  const handleBoundaryKey = event => {
    event.preventDefault();

    if (!isOpen) {
      show();
    }

    const enabledIndices = findEnabledIndices(options);
    const boundaryIndex =
      event.key === 'Home' ? enabledIndices.at(0) : enabledIndices.at(-1);

    setActiveIndex(boundaryIndex ?? 0);
  };

  const handleTypeahead = event => {
    if (!isTypeaheadKey(event)) {
      return;
    }

    const now = event.timeStamp;
    const isContinued = now - searchRef.current.time < TYPEAHEAD_TIMEOUT_MS;
    const previousText = isContinued ? searchRef.current.text : '';
    searchRef.current = {
      text: previousText + event.key.toLowerCase(),
      time: now,
    };

    const index = options.findIndex(
      option =>
        !option.disabled &&
        String(option.label).toLowerCase().startsWith(searchRef.current.text)
    );

    if (index < 0) {
      return;
    }

    if (!isOpen) {
      show();
    }

    setActiveIndex(index);
  };

  const keyHandlers = {
    ArrowDown: handleArrowKey,
    ArrowUp: handleArrowKey,
    Enter: handleSelectionKey,
    ' ': handleSelectionKey,
    Escape: handleDismissKey,
    Tab: handleDismissKey,
    Home: handleBoundaryKey,
    End: handleBoundaryKey,
  };

  const handleTriggerKeyDown = event => {
    const handleKey = Object.hasOwn(keyHandlers, event.key)
      ? keyHandlers[event.key]
      : handleTypeahead;

    handleKey(event);
  };

  const activateOption = index => {
    isPointerActivationRef.current = true;
    setActiveIndex(index);
  };

  const handleNativeChange = event => {
    setInternalValue(event.target.value);
    onChange?.(event);
  };

  const handleTriggerClick = () => {
    if (isOpen) {
      menuRef.current?.hidePopover();
    } else {
      show();
    }
  };

  const handlePopoverToggle = event => {
    setIsOpen(event.newState === POPOVER_OPEN_STATE);
  };

  const activeOptionId =
    isOpen && options.length > 0 ? `${menuId}-${activeIndex}` : undefined;
  const triggerProps = {
    ref: triggerRef,
    id: controlId,
    type: 'button',
    disabled,
    onClick: handleTriggerClick,
    onKeyDown: handleTriggerKeyDown,
  };

  return {
    activateOption,
    activeIndex,
    activeOptionId,
    choose,
    controlId,
    handleNativeChange,
    handlePopoverToggle,
    isOpen,
    menuId,
    menuRef,
    nativeRef,
    options,
    position,
    selectedValue,
    triggerProps,
  };
}

export { useSelectControl };
