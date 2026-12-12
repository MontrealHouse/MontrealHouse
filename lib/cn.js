import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const SPACING_TOKENS = [
  'brand-4',
  'brand-8',
  'brand-12',
  'brand-16',
  'brand-24',
  'brand-48',
  'brand-64',
  'brand-96',
  'layout-6',
  'layout-20',
  'layout-36',
  'layout-44',
  'alert-inset',
  'section-80',
  'section-120',
  'admin-editor',
  'admin-link-field',
  'icon-14',
  'icon-16',
  'icon-18',
  'icon-20',
  'icon-22',
  'icon-24',
];

const RADIUS_TOKENS = ['pill', '8', '12', '16'];

const SHADOW_TOKENS = ['floating', 'control-focus'];

const EASE_TOKENS = ['smooth'];

const DURATION_TOKENS = ['control'];

const TEXT_TOKENS = [
  'h3',
  'control',
  'functional',
  'field-message',
  'control-small',
  'button',
  'admin-body',
  'admin-badge',
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      duration: [{ duration: DURATION_TOKENS }],
    },
    theme: {
      ease: EASE_TOKENS,
      radius: RADIUS_TOKENS,
      shadow: SHADOW_TOKENS,
      spacing: SPACING_TOKENS,
      text: TEXT_TOKENS,
    },
  },
});

const cn = (...inputs) => twMerge(clsx(inputs));

export { cn };
