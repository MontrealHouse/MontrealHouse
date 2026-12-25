import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const SPACING_TOKENS = [
  'layout-4',
  'layout-6',
  'layout-8',
  'layout-10',
  'layout-12',
  'layout-16',
  'layout-18',
  'layout-20',
  'layout-24',
  'layout-28',
  'layout-30',
  'layout-32',
  'layout-36',
  'layout-40',
  'layout-44',
  'layout-46',
  'layout-48',
  'layout-52',
  'layout-56',
  'layout-60',
  'layout-64',
  'layout-72',
  'layout-80',
  'layout-96',
  'layout-120',
  'layout-128',
  'gutter',
  'section',
  'section-heading',
  'eyebrow-heading',
  'heading-text',
  'control-inline',
  'header',
  'alert-inset',
  'admin-editor',
  'admin-link-field',
  'admin-search',
  'admin-filter',
  'admin-sign-in',
  'icon-14',
  'icon-16',
  'icon-18',
  'icon-20',
  'icon-22',
  'icon-24',
];

const SHADOW_TOKENS = ['floating'];

const EASE_TOKENS = ['smooth', 'sweep'];

const DURATION_TOKENS = ['control', 'spatial', 'enter', 'reveal'];

const TEXT_TOKENS = [
  'figure',
  'figure-prefix',
  'detail-title',
  'detail-value',
  'display',
  'display-title',
  'number',
  'number-small',
  'developer-stat',
  'developer-caption',
  'layout-area',
  'layout-area-narrow',
  'layout-dialog-area',
  'layout-meta-narrow',
  'legal-title',
  'page-title',
  'h2',
  'kicker',
  'menu-item',
  'card-title-large',
  'h3',
  'panel-title',
  'card-title',
  'figure-caption',
  'article',
  'label',
  'fine',
  'button',
  'button-small',
  'functional',
  'menu-phone',
  'contact-phone',
  'body',
  'body-small',
  'input',
  'status-title',
  'status-lead',
  'status-phone',
  'status-address',
  'status-label',
  'status-detail',
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      duration: [{ duration: DURATION_TOKENS }],
    },
    theme: {
      ease: EASE_TOKENS,
      shadow: SHADOW_TOKENS,
      spacing: SPACING_TOKENS,
      text: TEXT_TOKENS,
    },
  },
});

const cn = (...inputs) => twMerge(clsx(inputs));

export { cn };
