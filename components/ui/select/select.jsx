'use client';

import { Children } from 'react';

import { AdminIcon } from '@/components/ui/admin-icon/admin-icon';
import { AdminIconName } from '@/components/ui/admin-icon/admin-icon-name';
import { getFieldDescription } from '@/components/ui/field-description';
import { FieldFrame } from '@/components/ui/field/field-frame';
import { IconSize } from '@/components/ui/icon/icon-size';
import { SelectMenu } from '@/components/ui/select/select-menu';
import { useSelectControl } from '@/components/ui/select/use-select-control';
import { cn } from '@/lib/cn';

const TRIGGER_CLASS =
  'flex min-h-layout-44 w-full cursor-pointer appearance-none items-center justify-between gap-layout-4 border border-overlay bg-white ps-layout-12 pe-layout-8 text-start font-sans text-functional text-foreground transition-colors duration-control ease-smooth hover:border-primary focus:border-primary disabled:cursor-not-allowed disabled:opacity-45';
const END_ACTION_LABEL_CLASS = 'pe-layout-24';
const OPEN_TRIGGER_CLASS = 'border-primary';
const INVALID_TRIGGER_CLASS = 'border-s-3 border-primary';
const PLACEHOLDER_VALUE = '';
const PLACEHOLDER_KEY = 'placeholder';

const withPlaceholder = (children, placeholder) =>
  placeholder === undefined
    ? children
    : [
        <option key={PLACEHOLDER_KEY} value={PLACEHOLDER_VALUE}>
          {placeholder}
        </option>,
        ...Children.toArray(children),
      ];

function Select({
  'aria-describedby': describedBy,
  children,
  className,
  defaultValue,
  disabled,
  endAction,
  errorText,
  fieldClassName,
  helperText,
  id,
  isLabelHidden,
  label,
  onChange,
  placeholder,
  requirementLabel,
  value,
  ...props
}) {
  const optionChildren = withPlaceholder(children, placeholder);
  const {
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
  } = useSelectControl({
    children: optionChildren,
    defaultValue,
    disabled,
    id,
    onChange,
    value,
  });
  const { descriptionIds } = getFieldDescription({
    describedBy,
    errorText,
    helperText,
    id: controlId,
  });
  const isInvalid = errorText ? true : undefined;
  const triggerLabel = options.find(
    option => option.value === selectedValue
  )?.label;
  const nativeDefaultValue = value === undefined ? defaultValue : undefined;
  const isPlaceholderShown =
    placeholder !== undefined && selectedValue === PLACEHOLDER_VALUE;

  const handleNativeFocus = () => {
    triggerProps.ref.current?.focus();
  };

  return (
    <FieldFrame
      className={fieldClassName}
      id={controlId}
      isLabelHidden={isLabelHidden}
      label={label}
      requirementLabel={requirementLabel}
      helperText={helperText}
      errorText={errorText}
    >
      <div className={cn('relative min-w-0', className)}>
        <select
          {...props}
          ref={nativeRef}
          id={`${controlId}-native`}
          className="pointer-events-none sr-only absolute"
          tabIndex={-1}
          aria-hidden="true"
          disabled={disabled}
          value={value}
          defaultValue={nativeDefaultValue}
          onChange={handleNativeChange}
          onFocus={handleNativeFocus}
        >
          {optionChildren}
        </select>
        <button
          {...triggerProps}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-activedescendant={activeOptionId}
          aria-describedby={descriptionIds}
          aria-invalid={isInvalid}
          className={cn(
            TRIGGER_CLASS,
            isOpen && OPEN_TRIGGER_CLASS,
            isInvalid && INVALID_TRIGGER_CLASS
          )}
        >
          <span
            className={cn(
              'min-w-0 text-start wrap-anywhere',
              endAction && END_ACTION_LABEL_CLASS,
              isPlaceholderShown && 'text-muted'
            )}
          >
            {triggerLabel}
          </span>
          <AdminIcon
            name={AdminIconName.CHEVRON_DOWN}
            size={IconSize.SIZE_16}
          />
        </button>
        {endAction}
        <SelectMenu
          ref={menuRef}
          id={menuId}
          activeIndex={activeIndex}
          isOpen={isOpen}
          label={label}
          options={options}
          position={position}
          selectedValue={selectedValue}
          onActivate={activateOption}
          onChoose={choose}
          onToggle={handlePopoverToggle}
        />
      </div>
    </FieldFrame>
  );
}

export { Select };
