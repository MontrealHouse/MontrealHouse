import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { cn } from '@/lib/cn';
import { requireEntry } from '@/lib/helpers/require-entry';

import styles from './button.module.css';

const FILLED_CLASS = `${styles.fill} relative isolate inline-flex items-center justify-between gap-control-inline overflow-hidden border px-control-inline whitespace-nowrap uppercase transition-colors duration-control ease-smooth focus-visible:outline-[color:var(--focus-ring-color,var(--color-foreground))] disabled:cursor-default disabled:opacity-45`;

const SIZE_CLASSES = {
  [ButtonSize.REGULAR]: 'min-h-layout-52 text-button',
  [ButtonSize.SMALL]: 'min-h-layout-44 text-button-small',
};

const SQUARE_CLASS =
  'inline-grid size-layout-46 place-items-center border transition-colors duration-control ease-smooth focus-visible:outline-[color:var(--focus-ring-color,var(--color-foreground))] disabled:cursor-default disabled:opacity-45';

const VARIANT_CLASSES = {
  [ButtonVariant.SOLID]: `${FILLED_CLASS} border-foreground bg-foreground text-background before:bg-background hover:not-disabled:text-foreground focus-visible:text-foreground`,
  [ButtonVariant.OUTLINE]: `${FILLED_CLASS} border-current text-foreground before:bg-foreground hover:not-disabled:text-background focus-visible:text-background`,
  [ButtonVariant.LIGHT]: `${FILLED_CLASS} border-blush bg-blush text-brown before:bg-brown hover:not-disabled:border-brown hover:not-disabled:text-blush focus-visible:border-brown focus-visible:text-blush`,
  [ButtonVariant.TEXT]: `${styles.underline} inline-flex items-center gap-layout-8 py-layout-8 text-button text-foreground uppercase focus-visible:outline-[color:var(--focus-ring-color,var(--color-foreground))] disabled:cursor-default disabled:opacity-45`,
  [ButtonVariant.ICON]: `${SQUARE_CLASS} border-line text-foreground hover:not-disabled:border-foreground hover:not-disabled:bg-foreground hover:not-disabled:text-background`,
  [ButtonVariant.ICON_LIGHT]: `${SQUARE_CLASS} border-blush/45 text-blush hover:not-disabled:border-blush hover:not-disabled:bg-blush hover:not-disabled:text-brown`,
};

const FILLED_VARIANTS = new Set([
  ButtonVariant.SOLID,
  ButtonVariant.OUTLINE,
  ButtonVariant.LIGHT,
]);

const ARROW_CLASS = styles.arrow;

const getVariantClasses = (variant, size) => {
  const variantClass = requireEntry(VARIANT_CLASSES, variant, 'button variant');
  const sizeClass = FILLED_VARIANTS.has(variant)
    ? requireEntry(SIZE_CLASSES, size, 'button size')
    : '';

  return cn(variantClass, sizeClass);
};

const getButtonClasses = ({ className, size = ButtonSize.REGULAR, variant }) =>
  cn(getVariantClasses(variant, size), className);

export { ARROW_CLASS, getButtonClasses };
