# Design tokens

Every token of the project, declared once in `@theme static` in `app/globals.css` (decision J2). The rules for writing styles are in [../rules/code-conventions.md](../rules/code-conventions.md), "Styling"; this file lists what exists and how to read it.

**The list is not complete.** The layer started with the components of the news media screen ([admin-screens/02-news-media.md](admin-screens/02-news-media.md)); each later screen adds its tokens here in the same change. The tokens take the names and values the admin Figma file "MontrealHouse Admin Panel" is drawn with and are remapped when the design system arrives (open question O3). The components built before the layer (the accounts screen) are not restyled yet.

## How to use a token

- As a utility: `bg-success-surface`, `text-success`, `size-icon-20`, `text-admin-badge`, `rounded-pill`, `duration-control ease-smooth`.
- In a CSS Module: `var(--color-success)`, `var(--spacing-icon-20)`.
- A token used as a utility is also listed in `lib/cn.js` under its scale (`spacing`, `radius`, `shadow`, `text`, `ease`, the `duration` group), so that `cn` merges it: without the entry `text-admin-badge` is taken for a colour and removed by a later `text-ink`. Colours need no entry.

## Colours

| Token | Value | Role |
| --- | --- | --- |
| `--color-white` | `#ffffff` | Surfaces; text on a dark surface |
| `--color-paper` | `#f5f5f1` | The surface of a floating menu |
| `--color-ink` | `#111722` | Main text; the text of a neutral badge |
| `--color-muted` | `#68717c` | Secondary text |
| `--color-blue` | `#3161c4` | Hover and focus accents |
| `--color-info` | = blue | Informational notes ("photo changed") |
| `--color-navy` | `#060b25` | The selected locale tab |
| `--color-indigo` | `#0d1760` | The text of a brand badge |
| `--color-brand-light` | `#dde2ea` | The surface of a neutral badge |
| `--color-line` | ink at 14 % | Borders |
| `--color-info-surface` | `#e8efff` | The surface of a brand badge |
| `--color-success` / `--color-success-surface` | `#174f3a` / `#e3f1e8` | Success text and surface |
| `--color-warning` / `--color-warning-surface` | `#895c16` / `#fff2d9` | Warning text, the "missing" dot, warning surface |
| `--color-field-error` | = error | The text of a field or upload error |
| `--color-error` / `--color-error-surface` | `#b83232` / `#fbe9e9` | Error text, border and surface |
| `--color-filter-chip-text` | muted 68 % over ink | The text of an unselected locale tab |
| `--color-admin-marker-on-selected` | `#f5c542` | An error mark on the selected (dark) locale tab |
| `--color-button-icon-hover-border` | brand-light 72 % over blue | The border of a hovered icon button |
| `--color-button-destructive-hover` | error 82 % over ink | A hovered destructive icon (the trash) |
| `--color-control-border` | brand-light 72 % over blue | The border of a form control (the select trigger) |

## Spacing

| Token | Value | Role |
| --- | --- | --- |
| `--spacing-brand-4` | 4 px | The gap inside a select trigger |
| `--spacing-brand-8` | 8 px | Small gaps; the inline padding of a badge; the "missing" dot |
| `--spacing-brand-12` | 12 px | The inline padding of a select option and the start padding of its trigger |
| `--spacing-brand-16` | 16 px | The inline padding of a locale tab; the gap between the cards of a form |
| `--spacing-brand-24` | 24 px | The gap between the page header, the form and its panel |
| `--spacing-brand-48` | 48 px | The minimum height of the upload button |
| `--spacing-brand-64` | 64 px | The width of the position select; the height of an upload row's placeholder |
| `--spacing-brand-96` | 96 px | The width of an upload row's placeholder |
| `--spacing-layout-6` | 6 px | The padding of a select menu |
| `--spacing-layout-20` | 20 px | The padding of the text area of the rich text editor; the indent of its lists and quote attribution |
| `--spacing-layout-36` | 36 px | The minimum height of a select option |
| `--spacing-layout-44` | 44 px | The minimum height of a control (a locale tab, a select trigger, a button); the size of an icon button |
| `--spacing-alert-inset` | 20 px | The padding of an alert |
| `--spacing-section-80` / `--spacing-section-120` | 80 / 120 px | The height and width of a media thumbnail |
| `--spacing-admin-editor` | 200 px | The minimum height of the text area of the rich text editor (the frame's value; the previous project's code used 240 px) |
| `--spacing-admin-link-field` | 420 px | The width of the link field of the rich text editor |

## Icon sizes

`--spacing-icon-14`, `-16`, `-18`, `-20`, `-22`, `-24` (px), read as `size-icon-14` and so on through `IconSize` (`components/ui/icon/icon-size.js`). A component passes `size={IconSize.SIZE_20}`, never a class.

## Radii

| Token | Value | Role |
| --- | --- | --- |
| `--radius-8` | 8 px | Locale tabs |
| `--radius-12` | 12 px | Select triggers and options |
| `--radius-16` | 16 px | Floating menus |
| `--radius-pill` | 999 px | Dots and pills |

## Shadows

| Token | Value | Role |
| --- | --- | --- |
| `--shadow-floating` | `0 16px 40px` navy at 22 % | Floating menus |
| `--shadow-control-focus` | `0 0 0 3px` blue at 15 % | A focused or open control |

## Motion

| Token | Value | Role |
| --- | --- | --- |
| `--transition-duration-control` | 200 ms; 0 ms under `prefers-reduced-motion: reduce` | Colour changes of a control (`duration-control`) |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | The easing of those changes (`ease-smooth`) |

## Text roles

| Token | Size / line height / weight | Role |
| --- | --- | --- |
| `--text-h3` | 18 px (1.125rem) / 1.3 / 600 | A heading 2 inside the rich text editor |
| `--text-control` | 16 px (1rem) / 1.45 / 500 | A heading 3 and the quote text inside the rich text editor |
| `--text-functional` | 14 px / 1.45 / 600 | Labels of controls (the upload button); the quote attribution inside the rich text editor |
| `--text-field-message` | 12 px / 16 px / 400, letter spacing 0.025rem | Notes and messages under a field |
| `--text-control-small` | 14 px (0.875rem) / 1.45 / 500 | The text of a small control and its options |
| `--text-button` | 14 px (0.875rem) / 1 / 700 | Buttons and locale tabs |
| `--text-admin-body` | 14 px / 1.43 / 400 | Body text of the admin (the upload progress line) |
| `--text-admin-badge` | 12 px (0.75rem) / 1.667 / 600 | The text of a badge |
