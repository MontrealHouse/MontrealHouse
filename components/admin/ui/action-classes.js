const PRIMARY_ACTION_CLASS =
  'border-primary bg-primary text-on-primary before:bg-foreground hover:not-disabled:border-foreground hover:not-disabled:text-on-primary focus-visible:border-foreground focus-visible:text-on-primary';

const DESTRUCTIVE_ACTION_CLASS =
  'border-error bg-error text-white before:bg-button-destructive-hover hover:not-disabled:border-button-destructive-hover hover:not-disabled:text-white focus-visible:border-button-destructive-hover focus-visible:text-white';

const OUTLINE_ACTION_CLASS =
  'border-line bg-white text-foreground before:bg-transparent hover:not-disabled:border-primary hover:not-disabled:text-foreground focus-visible:border-primary focus-visible:text-foreground';

const TEXT_ACTION_CLASSES =
  'inline-flex min-h-layout-44 items-center gap-layout-8 text-button text-foreground uppercase';

export {
  DESTRUCTIVE_ACTION_CLASS,
  OUTLINE_ACTION_CLASS,
  PRIMARY_ACTION_CLASS,
  TEXT_ACTION_CLASSES,
};
