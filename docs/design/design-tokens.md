# Design tokens

Every token of the project, declared once in `@theme static` in `app/globals.css` (decision J2). The rules for writing styles are in [../rules/code-conventions.md](../rules/code-conventions.md), "Styling"; this file lists what exists and how to read it.

**The list is not complete.** The layer started with the icon sizes and the badge colours of the news media screen ([admin-screens/02-news-media.md](admin-screens/02-news-media.md)); each later screen adds its tokens here in the same change. The values come from the admin Figma file "MontrealHouse Admin Panel", which carries the previous project's admin palette, and are remapped when the design system arrives (open question O3).

## How to use a token

- As a utility: `bg-success-surface`, `text-success`, `size-icon-20`, `text-admin-badge`.
- In a CSS Module: `var(--color-success)`, `var(--spacing-icon-20)`.
- A token used as a utility is also listed in `lib/cn.js` under its scale (`spacing`, `text`), so that `cn` merges it: without the entry `text-admin-badge` is taken for a colour and removed by a later `text-ink`. Colours need no entry.

## Colours

| Token | Value | Role |
| --- | --- | --- |
| `--color-ink` | `#111722` | Main text; the text of a neutral badge |
| `--color-brand-light` | `#dde2ea` | The surface of a neutral badge |
| `--color-indigo` | `#0d1760` | The text of a brand badge |
| `--color-info-surface` | `#e8efff` | The surface of a brand badge |
| `--color-success` / `--color-success-surface` | `#174f3a` / `#e3f1e8` | Success text and surface |
| `--color-warning` / `--color-warning-surface` | `#895c16` / `#fff2d9` | Warning text and surface |
| `--color-error` / `--color-error-surface` | `#b83232` / `#fbe9e9` | Error text, border and surface; the error surface is the previous project's value (the Figma file has no error badge) |

## Icon sizes

`--spacing-icon-14`, `-16`, `-20`, `-24` (px), read as `size-icon-14` and so on through `IconSize` (`components/ui/icon/icon-size.js`). A component passes `size={IconSize.SIZE_20}`, never a class.

## Text roles

| Token | Size / line height / weight | Role |
| --- | --- | --- |
| `--text-admin-badge` | 12 px (0.75rem) / 1.667 / 600 | The text of a small badge |
