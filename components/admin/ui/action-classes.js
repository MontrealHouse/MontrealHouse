import { getButtonClasses } from '@/components/ui/button/button-classes';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';

const PRIMARY_ACTION_CLASS =
  'border-primary bg-primary text-on-primary before:bg-foreground hover:not-disabled:border-foreground hover:not-disabled:text-on-primary focus-visible:border-foreground focus-visible:text-on-primary';

const DESTRUCTIVE_ACTION_CLASS =
  'border-error bg-error text-white before:bg-button-destructive-hover hover:not-disabled:border-button-destructive-hover hover:not-disabled:text-white focus-visible:border-button-destructive-hover focus-visible:text-white';

const UNAVAILABLE_ICON_ACTION_CLASS =
  'aria-disabled:cursor-default aria-disabled:opacity-45 aria-disabled:hover:border-line aria-disabled:hover:bg-transparent aria-disabled:hover:text-foreground';

const DESTRUCTIVE_ICON_ACTION_CLASS = cn(
  'hover:not-disabled:border-error hover:not-disabled:bg-white hover:not-disabled:text-error focus-visible:border-error focus-visible:text-error',
  UNAVAILABLE_ICON_ACTION_CLASS
);

const UNAVAILABLE_ACTION_CLASS =
  'aria-disabled:pointer-events-none aria-disabled:cursor-default aria-disabled:opacity-45';

const OUTLINE_ACTION_CLASS =
  'border-line bg-white text-foreground before:bg-transparent hover:not-disabled:border-primary hover:not-disabled:text-foreground focus-visible:border-primary focus-visible:text-foreground';

const OUTLINE_ACTION_LINK_CLASSES = getButtonClasses({
  className: OUTLINE_ACTION_CLASS,
  size: ButtonSize.SMALL,
  variant: ButtonVariant.OUTLINE,
});

const TEXT_ACTION_CLASSES =
  'inline-flex min-h-layout-44 items-center gap-layout-8 text-button text-foreground uppercase transition-colors duration-control ease-smooth hover:text-primary';

export {
  DESTRUCTIVE_ACTION_CLASS,
  DESTRUCTIVE_ICON_ACTION_CLASS,
  OUTLINE_ACTION_CLASS,
  OUTLINE_ACTION_LINK_CLASSES,
  PRIMARY_ACTION_CLASS,
  TEXT_ACTION_CLASSES,
  UNAVAILABLE_ACTION_CLASS,
  UNAVAILABLE_ICON_ACTION_CLASS,
};
