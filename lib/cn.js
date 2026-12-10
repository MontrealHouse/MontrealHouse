import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const SPACING_TOKENS = ['icon-14', 'icon-16', 'icon-20', 'icon-24'];

const TEXT_TOKENS = ['admin-badge'];

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: SPACING_TOKENS,
      text: TEXT_TOKENS,
    },
  },
});

const cn = (...inputs) => twMerge(clsx(inputs));

export { cn };
