const FocusRingClass = {
  SELF: 'focus-visible:outline-[color:var(--focus-ring-color,var(--color-foreground))]',
  PEER: 'peer-focus-visible:outline-(length:--focus-ring-width) peer-focus-visible:outline-offset-(--focus-ring-offset) peer-focus-visible:outline-[color:var(--focus-ring-color,var(--color-foreground))] peer-focus-visible:outline-solid',
  INPUT:
    'has-[input:focus-visible]:outline-(length:--focus-ring-width) has-[input:focus-visible]:outline-offset-(--focus-ring-offset) has-[input:focus-visible]:outline-[color:var(--focus-ring-color,currentColor)] has-[input:focus-visible]:outline-solid',
  EDITOR:
    'has-[[contenteditable]:focus-visible]:outline-(length:--focus-ring-width) has-[[contenteditable]:focus-visible]:outline-offset-(--focus-ring-offset) has-[[contenteditable]:focus-visible]:outline-[color:var(--focus-ring-color,currentColor)] has-[[contenteditable]:focus-visible]:outline-solid',
};

export { FocusRingClass };
