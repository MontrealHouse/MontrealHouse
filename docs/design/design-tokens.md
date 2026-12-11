# Design tokens

Every token of the project, declared once in `@theme static` in `app/globals.css` (decision J2). The rules for writing styles are in [../rules/code-conventions.md](../rules/code-conventions.md), "Styling"; this file lists what exists and how to read it.

**The list is not complete.** The layer started with the components of the news media screen ([admin-screens/02-news-media.md](admin-screens/02-news-media.md)); each later screen adds its tokens here in the same change. The tokens are the previous project's, with its names and values — the same values the admin Figma file "MontrealHouse Admin Panel" is drawn with — and are remapped when the design system arrives (open question O3). The components built before the layer (the accounts screen) are not restyled yet.

## How to use a token

- As a utility: `bg-success-surface`, `text-success`, `size-icon-20`, `text-admin-badge`, `rounded-pill`, `duration-control ease-smooth`.
- In a CSS Module: `var(--color-success)`, `var(--spacing-icon-20)`.
- A token used as a utility is also listed in `lib/cn.js` under its scale (`spacing`, `radius`, `text`, `ease`, the `duration` group), so that `cn` merges it: without the entry `text-admin-badge` is taken for a colour and removed by a later `text-ink`. Colours need no entry.

## Colours

| Token | Value | Role |
| --- | --- | --- |
| `--color-white` | `#ffffff` | Surfaces; text on a dark surface |
| `--color-ink` | `#111722` | Main text; the text of a neutral badge |
| `--color-muted` | `#68717c` | Secondary text |
| `--color-blue` | `#3161c4` | Hover and focus accents |
| `--color-navy` | `#060b25` | The selected locale tab |
| `--color-indigo` | `#0d1760` | The text of a brand badge |
| `--color-brand-light` | `#dde2ea` | The surface of a neutral badge |
| `--color-line` | ink at 14 % | Borders |
| `--color-info-surface` | `#e8efff` | The surface of a brand badge |
| `--color-success` / `--color-success-surface` | `#174f3a` / `#e3f1e8` | Success text and surface |
| `--color-warning` / `--color-warning-surface` | `#895c16` / `#fff2d9` | Warning text, the "missing" dot, warning surface |
| `--color-error` / `--color-error-surface` | `#b83232` / `#fbe9e9` | Error text, border and surface |
| `--color-filter-chip-text` | muted 68 % over ink | The text of an unselected locale tab |
| `--color-admin-marker-on-selected` | `#f5c542` | An error mark on the selected (dark) locale tab |

## Spacing

| Token | Value | Role |
| --- | --- | --- |
| `--spacing-brand-8` | 8 px | Small gaps; the inline padding of a badge; the "missing" dot |
| `--spacing-brand-16` | 16 px | The inline padding of a locale tab; the gap between the cards of a form |
| `--spacing-brand-24` | 24 px | The gap between the page header, the form and its panel |
| `--spacing-layout-44` | 44 px | The minimum height of a control (a locale tab) |

## Icon sizes

`--spacing-icon-14`, `-16`, `-20`, `-24` (px), read as `size-icon-14` and so on through `IconSize` (`components/ui/icon/icon-size.js`). A component passes `size={IconSize.SIZE_20}`, never a class.

## Radii

| Token | Value | Role |
| --- | --- | --- |
| `--radius-8` | 8 px | Locale tabs |
| `--radius-pill` | 999 px | Dots and pills |

## Motion

| Token | Value | Role |
| --- | --- | --- |
| `--transition-duration-control` | 200 ms; 0 ms under `prefers-reduced-motion: reduce` | Colour changes of a control (`duration-control`) |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | The easing of those changes (`ease-smooth`) |

## Text roles

| Token | Size / line height / weight | Role |
| --- | --- | --- |
| `--text-button` | 14 px (0.875rem) / 1 / 700 | Buttons and locale tabs |
| `--text-admin-badge` | 12 px (0.75rem) / 1.667 / 600 | The text of a badge |
