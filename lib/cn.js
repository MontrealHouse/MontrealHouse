import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const SPACING_TOKENS = [
  'brand-8',
  'brand-16',
  'brand-24',
  'layout-44',
  'icon-14',
  'icon-16',
  'icon-20',
  'icon-24',
];

const RADIUS_TOKENS = ['pill', '8'];

const EASE_TOKENS = ['smooth'];

const DURATION_TOKENS = ['control'];

const TEXT_TOKENS = ['button', 'admin-badge'];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      duration: [{ duration: DURATION_TOKENS }],
    },
    theme: {
      ease: EASE_TOKENS,
      radius: RADIUS_TOKENS,
      spacing: SPACING_TOKENS,
      text: TEXT_TOKENS,
    },
  },
});

const cn = (...inputs) => twMerge(clsx(inputs));

export { cn };
