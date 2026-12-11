import { SelectOption } from '@/components/ui/select/select-option';

const MENU_CLASS =
  'fixed inset-auto m-0 flex-col overflow-hidden rounded-16 border border-brand-light bg-paper text-ink shadow-floating open:flex';
const LISTBOX_CLASS =
  'min-h-0 scroll-py-layout-6 overflow-y-auto overscroll-contain p-layout-6 [scrollbar-color:var(--color-muted)_transparent] [scrollbar-gutter:stable_both-edges] [scrollbar-width:thin]';

function SelectMenu({
  activeIndex,
  id,
  isOpen,
  label,
  onActivate,
  onChoose,
  onToggle,
  options,
  position,
  ref,
  selectedValue,
}) {
  return (
    <div
      ref={ref}
      popover="auto"
      className={MENU_CLASS}
      style={position}
      onToggle={onToggle}
    >
      <div id={id} role="listbox" aria-label={label} className={LISTBOX_CLASS}>
        {options.map((option, index) => (
          <SelectOption
            key={option.value}
            id={`${id}-${index}`}
            index={index}
            isActive={isOpen && activeIndex === index}
            isSelected={selectedValue === option.value}
            option={option}
            onActivate={onActivate}
            onChoose={onChoose}
          />
        ))}
      </div>
    </div>
  );
}

export { SelectMenu };
