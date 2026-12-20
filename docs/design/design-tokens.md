# Design tokens

Every token of the project, declared once in `app/globals.css` (decision J2). The rules for writing styles are in [../rules/code-conventions.md](../rules/code-conventions.md), "Styling"; this file lists what exists, how to read it, and which token replaces each value of the design prototype.

**Source and check.** The tokens are derived from the chosen design prototype V3 (the design team's repository, folder `prototype/v3/`, commit `e1706bd`), checked on 14 December 2026; the differences found and every decision taken on them are recorded in [site-design-findings.md](site-design-findings.md), "Public tokens and buttons". **The admin uses the same tokens as the public site** (decision J2, 15 December 2026); the only admin-specific tokens are the status colours, two admin widths and the alert inset.

**The design is not frozen.** This file is a dated snapshot; when the prototype changes, the prototype wins and the change is decided and recorded here.

## How to use a token

- As a utility: `bg-background`, `text-muted`, `border-line`, `px-layout-16`, `py-section`, `text-h2`, `duration-control ease-smooth`.
- In a CSS Module: `var(--color-foreground)`, `var(--spacing-layout-16)`, `var(--text-article)`.
- A token used as a utility is also listed in `lib/cn.js` under its scale (`spacing`, `shadow`, `text`, `ease`, the `duration` group), so that `cn` merges it: without the entry `text-h2` is taken for a colour and removed by a later `text-foreground`. Colours need no entry.
- The page padding and the focus ring are plain variables in `:root`, not theme tokens: `px-(--page-padding)`.

## Colours

### Palette

The brand colours by name. Use a name only where the design fixes the colour regardless of the section (the map, the floor plans, an image overlay); everything else uses a role below.

| Token | Value |
| --- | --- |
| `--color-copper` | `#ba503e` |
| `--color-teal` | `#037275` |
| `--color-grey` | `#eaeaea` |
| `--color-blush` | `#f7e3e2` |
| `--color-blush-muted` | `#d8c2c1` |
| `--color-mauve` | `#7a4d4d` |
| `--color-brown` | `#392526` |
| `--color-white` | `#ffffff` |
| `--color-on-primary` | `#fff6f5` |

### Primary colour

The client has not chosen between copper and teal (open question O3). The primary colour is one role, so the choice changes these lines only; there is no runtime switch.

| Token | Value | Role |
| --- | --- | --- |
| `--color-primary` | = copper | Primary surfaces and accents (`bg-primary`, `text-primary`) |
| `--color-on-primary` | `#fff6f5` | Text on the primary colour: blush on copper fails the AA contrast for body text (3.96 : 1), this near-white passes (4.7 : 1) |

### Section colours

A component never names a section's colour: it reads the four section roles, and a section with another background redefines them with a `surface-*` class (`components/ui/section/section.jsx` sets it). One component therefore works on every section.

| Token | Default (light section) | Role |
| --- | --- | --- |
| `--color-background` | grey | The section's background (`bg-background`) |
| `--color-foreground` | brown | Text and icons (`text-foreground`) |
| `--color-muted` | mauve | Secondary text (`text-muted`); never `opacity` on text |
| `--color-line` | brown at 25 % | Hairlines, dividers, card borders (`border-line`) |
| `--color-line-strong` | brown at 40 % | Borders of controls: fields, square buttons, the select (`border-line-strong`) |

| Class | Background | Foreground | Muted | Line / line strong |
| --- | --- | --- | --- | --- |
| none | grey | brown | mauve | brown 25 % / 40 % |
| `surface-blush` | blush | brown | mauve | brown 25 % / 40 % |
| `surface-dark` | brown | blush | blush-muted | blush 25 % / 40 % |
| `surface-primary` | primary | on-primary | on-primary | on-primary 40 % / 40 % |

### Overlays

Brown layers under text over a photograph.

| Token | Value | Role |
| --- | --- | --- |
| `--color-overlay-light` | brown at 45 % | Light glass: the advantages intro, the widget panel |
| `--color-overlay` | brown at 55 % | Shade: the bottom of the hero, tiles, plan cards, the dialog backdrop of the site and of the admin (the developer's decision, 17 Dec 2026: one backdrop for the project) |
| `--color-overlay-strong` | brown at 80 % | Dense glass: the header on scroll, the end of the advantages and panorama gradients |

### Status colours (admin)

| Token | Value | Role |
| --- | --- | --- |
| `--color-success` / `--color-success-surface` | `#174f3a` / `#e3f1e8` | Success text and surface |
| `--color-warning` / `--color-warning-surface` | `#895c16` / `#fff2d9` | Warning text, the "missing" mark, warning surface |
| `--color-error` / `--color-error-surface` | `#b83232` / `#fbe9e9` | Error text, border and surface |
| `--color-field-error` | = error | The text of a field or upload error |
| `--color-admin-marker-on-selected` | `#f5c542` | An error mark on the selected (dark) locale tab |
| `--color-button-destructive-hover` | error 82 % over brown | A hovered destructive icon (the trash) |

### Opacity

- Only the five colours above with a percentage are tokens (`line`, `line-strong`, the three overlays): several components read them.
- Any other transparency is written in the component that reads it, on a grid of 5: an opacity modifier in the class (`bg-brown/45`, `border-blush/45`) or `color-mix` in its CSS Module. The prototype's values are rounded to the grid: .62 → 60, .74 → 75, .14 → 15, .18 → 20, .05 → 5.
- Secondary text is `text-muted`, never `opacity`. A decorative divider (the dash after a label's number, the slash between breadcrumbs) is `opacity-50` in its component.
- The disabled state of every control, public and admin, is `disabled:opacity-45`.
- The intermediate stops of a complex gradient (the advantages, the panorama, the parking) stay in the component; they are a transition between two tokens, not a role.

## Spacing

### Scale

`--spacing-layout-<px>`, read as `p-layout-16`, `gap-layout-24`, `h-layout-52`: 4, 6, 8, 12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 44, 46, 48, 52, 56, 60, 64, 72, 80, 96, 120, 128. No Tailwind default step (`p-4`, `gap-6`) and no arbitrary value where the scale has the value.

### The step of the prototype

The prototype writes every distance as a multiple of one step `x`, fluid between 8 and 16 px. Here the step has three fixed levels: **8 px below 1024, 12 px from 1024 (`lg`), 16 px from 1280 (`xl`)**. A multiple therefore has three values, written with the breakpoint prefixes, unless a role below already holds it:

| Multiple | Below 1024 / from 1024 / from 1280 | Classes |
| --- | --- | --- |
| 0.5x | 4 / 6 / 8 | `…-layout-4 lg:…-layout-6 xl:…-layout-8` |
| 1x | 8 / 12 / 16 | `…-layout-8 lg:…-layout-12 xl:…-layout-16` |
| 1.5x | 12 / 18 / 24 | `…-layout-12 lg:…-layout-18 xl:…-layout-24` |
| 2x | 16 / 24 / 32 | `…-layout-16 lg:…-layout-24 xl:…-layout-32` |
| 2.5x | 20 / 30 / 40 | `…-layout-20 lg:…-layout-30 xl:…-layout-40` |
| 3x | 24 / 36 / 48 | `…-layout-24 lg:…-layout-36 xl:…-layout-48` |
| 4x | 32 / 48 / 64 | `…-layout-32 lg:…-layout-48 xl:…-layout-64` |
| 5x | 40 / 60 / 80 | `…-layout-40 lg:…-layout-60 xl:…-layout-80` |
| 6x | 48 / 72 / 96 | `…-layout-48 lg:…-layout-72 xl:…-layout-96` |
| 8x | 64 / 96 / 128 | `…-layout-64 lg:…-layout-96 xl:…-layout-128` |

A rare multiple of the prototype is rounded to the nearest one in the table: 1.1 and 1.2 → 1; 1.3, 1.4, 1.6, 1.7 → 1.5; 1.8 and 2.2 → 2; 3.5 → 4; 7 and 9 → 8. A negative multiple is a negative margin with the same classes (`-mt-layout-8 …`).

### Roles

One class, a value that changes with the screen (redefined in `:root` under the breakpoints in `globals.css`).

| Token | Below 768 / 768 / 1024 / 1280 | Class | Role |
| --- | --- | --- | --- |
| `--page-padding` (`:root`) | 16 / 16 / 24 / 32 | `px-(--page-padding)` | The side padding of the page, the header and the footer (the prototype's `--m`, 2x) |
| `--spacing-gutter` | 16 / 16 / 24 / 32 | `gap-gutter` | The column gap of the eight-column grid (`--gap`, 2x). Not `grid`: Tailwind reads `inline-grid` as `inline-size: var(--spacing-grid)` |
| `--spacing-section` | 56 / 56 / 96 / 128 | `py-section` | The vertical padding of a section (8x; 56 px on phones as in the prototype) — set by `Section`, never on a `<section>` |
| `--spacing-section-heading` | 28 / 28 / 60 / 80 | `mb-section-heading` | From a section's head to its content (5x; 28 px on phones) |
| `--spacing-eyebrow-heading` | 20 / 20 / 30 / 40 | `mb-eyebrow-heading` | From the label above a heading to the heading (2.5x) |
| `--spacing-heading-text` | 12 / 12 / 18 / 24 | `mb-heading-text` | From a heading to its paragraph (1.5x) |
| `--spacing-control-inline` | 12 / 12 / 18 / 24 | `px-control-inline`, `gap-control-inline` | The inline padding of a button and the gap to its arrow (the prototype's 18 / 20 px, made symmetric) |
| `--spacing-header` | 58 / 60 / 68 / 68 | `h-header`, `pt-header`, `scroll-mt-header` | The height of the sticky header; the scroll margin of an anchored section |

### Admin

| Token | Value | Role |
| --- | --- | --- |
| `--spacing-alert-inset` | 20 px | The padding of an alert |
| `--spacing-admin-editor` | 200 px | The minimum height of the text area of the rich text editor |
| `--spacing-admin-link-field` | 420 px | The width of the link field of the rich text editor |
| `--spacing-admin-search` | 480 px | The maximum width of the search field above an admin table at wide screens; at 768 and 375 it takes the full width. The value of the previous project, chosen by the developer on 16 Dec 2026; to be checked against the frames 05–06 |
| `--spacing-admin-filter` | 168 px | The width of a filter select under the search of an admin table; the filters wrap at narrow screens. The value of the previous project, chosen by the developer on 16 Dec 2026; to be checked against the frames 05–06 |
| `--spacing-admin-sign-in` | 448 px | The width of the sign-in column (frame 07). The previous `max-w-md` kept as a token, chosen by the developer on 17 Dec 2026; the Figma variable `spacing/admin-sign-in` |

### Icon sizes

`--spacing-icon-14`, `-16`, `-18`, `-20`, `-22`, `-24` (px), read as `size-icon-14` and so on through `IconSize` (`components/ui/icon/icon-size.js`). A component passes `size={IconSize.SIZE_18}`, never a class. Both icon components read it: `Icon` (the site, the design team's sprite) and `AdminIcon` (the admin, lucide).

## Breakpoints

Tailwind's default breakpoints, unchanged: `sm` 40rem (640 px), `md` 48rem (768 px), `lg` 64rem (1024 px), `xl` 80rem (1280 px), `2xl` 96rem (1536 px). The public navigation also uses `nav-language` 47.5rem (760 px), `nav-phone` 97.5rem (1560 px), and `nav-action` 112.5rem (1800 px). Styles are mobile-first: the class without a prefix is the phone, a prefix adds the wider screen.

The prototype is written desktop-first with `max-width` queries. Translate them so:

| In the prototype | Here |
| --- | --- |
| `@media (max-width: 759px)` | the phone value is the class without a prefix; the wider value takes `md:`, or `nav-language:` for navigation language controls and the header logo width |
| `@media (max-width: 1023px)` | the value below 1024 is the class without a prefix (or `md:`); the desktop value takes `lg:` |
| `@media (max-width: 1279px)` | the value from 1280 takes `xl:` |
| `@media (max-width: 1559px)` | the header phone shows its number from 1560 with `nav-phone:` |
| `@media (max-width: 1151px)` (the widget dock) | `lg:` — the page padding reaches 24 px at 1024, which is what the dock needs |
| `@media (min-width: 1800px)` (the header button) | the button appears from 1800 with `nav-action:` |
| `@media (hover: hover) and (pointer: fine)` | nothing: Tailwind 4 applies `hover:` only where hover exists |
| `@media (prefers-reduced-motion: reduce)` | nothing: the duration tokens are zero under reduced motion |

## Text roles

One class sets the size, the line height, the weight and, where the role has one, the letter spacing (`text-h2`); no `leading-*`, `font-*` or `tracking-*` beside it. Uppercase is the separate `uppercase` class.

### Fluid roles

The fluid roles in the table grow between **768 and 1600 px**. Below 768 the role keeps its minimum, and from 1600 it keeps its maximum. The form is `clamp(min, min − 768·k + k·100vw, max)` with `k = (max − min) / 832`, written in rem.

| Class | px, 768 → 1600 | Line height / weight / letter spacing | Use |
| --- | --- | --- | --- |
| `text-display` | 32 → 72 | 1 / 300 / −0.035em | The phone in contacts; the area in the floor-plan dialog |
| `text-number` | 28 → 52 | 1 / 300 / −0.04em | Figures in tiles, terms and developer statistics; the apartment area |
| `text-developer-stat` | 28.8 → 49.6 | 1 / 300 / −0.04em | Developer figures in V3, capped to the cell for long values |
| `text-developer-caption` | 13 | 1.45 / 400 | Developer figure descriptions in V3 |
| `text-contact-phone` | 32 → 70.4 | 1 / 300 / −0.035em | Contacts telephone link in V3 |
| `text-number-small` | 20 → 32 | 1 / 300 / −0.03em | The area in a 4 : 3 plan tile |
| `text-legal-title` | 32 → 112 | 1 / 600 / −0.04em | The title of a legal document |
| `text-page-title` | 28 → 60 | 1.08 / 500 / −0.025em | The title of a news page |
| `text-h2` | 32 → 56 | 1.08 / 500 / −0.025em | Section headings (`Heading2`); "All news" at the end of a news page |
| `text-kicker` | 20 → 44 | 1.05 / 400 / −0.02em | The hero line above the large word |
| `text-card-title-large` | 24 → 40 | 1.15 / 500 / −0.01em | The floor-plan dialog title; a wide tile's title |
| `text-h3` | 24 → 32 | 1.1 / 500 / −0.01em | Sub-section headings (`Heading3`): awards, plans; a heading 2 inside a news text |
| `text-panel-title` | 20 → 24 | 1.15 / 500 / −0.01em | The form title, the advantages panel; a heading 3 inside a news text |
| `text-card-title` | 16 → 24 | 1.15 / 500 / −0.01em | Titles of tiles, news cards, terms, the call-to-action tile |
| `text-article` | 18 → 20 | 1.6 / 400 | The text of a news article and of the editor |

The full-screen menu uses the approved V3 role `text-menu-item`: `clamp(1.8rem, 7vw, 2.6rem)` (28.8–41.6 px), line height 1.45, weight 500 and letter spacing −0.02em.

The purchase terms use these V3 sizes:

| Class | Size | Line height / weight / letter spacing |
| --- | --- | --- |
| `text-figure` | `44vw` below 760 px, then `clamp(9rem, 24vw, 24rem)` | 0.78 / 300 / −0.07em |
| `text-figure-prefix` | `0.13em` of the large figure | 1 / 400 / 0 |
| `text-figure-caption` | `clamp(1.1rem, 1.5vw, 1.4rem)` | 1.3 / 400 |
| `text-detail-title` | `clamp(1.1rem, 1.5vw, 1.4rem)` | 1.45 / 500 |
| `text-detail-value` | `clamp(1.8rem, 3.2vw, 3.2rem)` | 1.45 / 300 / −0.03em |

### Fixed roles

| Class | Size / line height / weight / letter spacing | Use |
| --- | --- | --- |
| `text-label` | 12 px / 1.2 / 500 / 0.1em | Labels above headings, navigation, captions, field labels, badges — with `uppercase` |
| `text-fine` | 12 px / 1.45 / 400 | Fine print, notes, messages under a field |
| `text-button` | 14 px / 1 / 500 / 0.08em | Buttons and text links — with `uppercase` |
| `text-button-small` | 12 px / 1 / 500 / 0.08em | The small button size |
| `text-functional` | 14 px / 1.3 / 400 | Functional text: the header phone, dialog facts, admin text |
| `text-menu-phone` | 24 px / 1.45 / 300 | Sales phone in the full-screen menu |
| `text-body` | 16 px / 1.45 / 400 | Body text (set on the public `<body>`) |
| `text-body-small` | 15 px / 1.45 / 400 | Secondary copy in the purchase terms |
| `text-input` | 18 px / 1.4 / 400 | The text inside a field |

### Fitted display title

The large line of the hero uses `text-display-title` at weight 600 and letter spacing −0.04em. Its initial size is 20vw within 2–4.75rem, with a line height of 1. From 768 px it starts at 8.125vw within 2–11.875rem, with a line height of 0.98. The hero fits the localized text to the available width when it can measure the line. See the [hero design findings](site-design-findings.md#hero-and-about-the-complex-20--15-december-2026).

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--transition-duration-control` | 300 ms | A colour change of a control (`duration-control`) |
| `--transition-duration-spatial` | 500 ms | A movement or a fill: the button fill, the arrow, the underline, the widget panel (`duration-spatial`) |
| `--transition-duration-enter` | 1100 ms | A block appearing on scroll (`duration-enter`); the landing's reveal reads it |
| `--transition-duration-reveal` | 800 ms | A large reveal: the menu curtain, the logo, the hero shift (`duration-reveal`) |
| `--transition-duration-settle` | 1600 ms | A photo settling into its frame after it appears: the façade of the empty news block, read in its CSS Module as `var(--transition-duration-settle)` |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Most transitions (`ease-smooth`) |
| `--ease-sweep` | `cubic-bezier(0.77, 0, 0.18, 1)` | The menu curtain, a drawn line (`ease-sweep`) |

All five durations are 0 ms under `prefers-reduced-motion: reduce`. A drawing animation of a map or a check mark (1.4–2.8 s) stays in its component's keyframes.

## Focus ring

One rule for the site and the admin, in the base layer of `globals.css`: `:focus-visible { outline: var(--focus-ring-width) solid var(--focus-ring-color, currentColor); outline-offset: var(--focus-ring-offset) }`, with `--focus-ring-width: 1px` and `--focus-ring-offset: 4px` in `:root`. `--focus-ring-color` is not set on the site, so the ring takes the text colour there; the admin's main area sets it to `primary`. `Button` and the peer ring of a checkbox or chip fall back to `foreground`. A component does not remove the ring (`outline-none`), except a control inside a group that takes the ring on the whole group: the search field with its button, the text editor with its toolbar.

## Font

Inter Tight, the prototype's font, served from our origin by `next/font/local` (`lib/fonts.js`), one variable WOFF2 file with the weights 300–600 and the Latin and Cyrillic characters; its provenance and license are in `app/fonts/`. Both layouts set the font variable on `<html>`; `--font-sans` reads it (`@theme inline`), so every text uses it. The brand font's web licence is the client's open question; a swap changes the font file and `lib/fonts.js` only.

## Shadows and corners

| Token | Value | Role |
| --- | --- | --- |
| `--shadow-floating` | `0 16px 40px` brown at 22 % | Floating menus |

There are no radius tokens: the design has square corners everywhere, the admin included.

## Figma

The admin Figma file "MontrealHouse Admin Panel" mirrors this token layer (16 Dec 2026, #7):

- **Variables:** the collection "Tokens" with one mode "Desktop". Colours (27) as `color/<name>`, the five colours with a percentage as colours with that alpha, and the tokens that point to another token (`primary`, `background`, `foreground`, `muted`, `field-error`) as aliases. Spacing (42) as `spacing/<name>`, breakpoints (3) as `breakpoint/<name>` in px, durations (4) as `duration/<name>`, easings (2) as `ease/<name>`. A fluid token (`clamp()`) holds its value at 1440 px and keeps the formula in its description.
- **Text styles:** one per text role, `text/<role>`, in Inter Tight at the role's size at 1440 px, line height, weight and letter spacing; the formula is in the description. `text/button` and `text/label` are uppercase, as every use of these roles in the admin. The seven `location-*` roles have a size only, as in code.
- **Effect style:** `shadow/floating`.
- **Binding a colour with alpha:** Figma copies the variable's alpha into the paint's opacity when the paint is bound. A bound paint of `line`, `line-strong` or an overlay must keep that opacity; setting it to 100 % draws the line in solid brown.

When a token changes in `globals.css`, the variable or the style of the same name changes in the same task.

## Landing: prototype value → token

For an agent or a developer who builds a landing section from the prototype: find the value here before writing a class. A value the table does not have is added through the developer's decision, never invented. The prototype's breakpoints are translated in "Breakpoints" above.

### Location overrides

| V3 value | Location token or geometry |
| --- | --- |
| `clamp(8px, 1.05vw, 16px)` with an 8 px step below 760 px | `--spacing-reference-step` with `--spacing-layout-8` on phones |
| `clamp(2rem, 3.5vw, 3.5rem)` and `clamp(1.8rem, 8.4vw, 2.4rem)` below 760 px | `--text-reference-h2` and `--text-reference-h2-narrow` |
| 15 px phone copy and 13 px button text | `--text-location-copy-narrow` and `--text-reference-link` |
| 10.5 px map details, 9.5 px address and 10 px metro symbol | `--text-location-map-detail`, `--text-location-map-address` and `--text-location-map-metro` |
| 10 px label gap, 0.14em label tracking and 10 px phone map padding | Local V3 section geometry and label tracking |
| 1 px map frame border at 24% brown and control lines at 22% brown | Local mixes from the shared `brown` colour |
| 360 px map canvas minimum from 1024 px and 600:520 canvas below it | Local map frame geometry |

### Colours

| Prototype | Where | Here |
| --- | --- | --- |
| `--copper` `#BA503E`, `--teal` `#037275`, `--grey`, `--blush`, `--mauve`, `--brown`, `--white` | the brand palette | `copper`, `teal`, `grey`, `blush`, `mauve`, `brown`, `white` |
| `--primary` | primary sections and accents | `primary` |
| `--on-primary` `#FFF6F5` | text on copper | `on-primary` |
| `--on-primary-line` (on-primary or grey at 42 %) | lines on the primary section | `line` / `line-strong` inside `surface-primary` |
| `--bg`, `--fg`, `--muted`, `--line` | the section roles | `background`, `foreground`, `muted`, `line` |
| `.world-primary`, `.world-blush`, `.world-dark` | section classes | `surface-primary`, `surface-blush`, `surface-dark` (through `Section`) |
| `#D8C2C1` (dark world, lightbox), `#CDB9B8` (plan dialog) | muted on dark | `blush-muted` (one shade for both) |
| `--glass` brown .46 | glass under text | `overlay-light` |
| brown .5, .55 | shades of the hero, tiles, plan cards, dialog backdrop | `overlay` |
| `--glass-strong` brown .78, .8, the header's grey .9 | dense glass | `overlay-strong` (the header's grey glass: `bg-grey/90` in the header) |
| brown .14, .2, .24, .26; blush .16 – .26; grey .2 | hairlines, card borders | `line` |
| blush .38 – .5, grey .4, .42 | control borders on dark or on a photograph | `line-strong`; the light square button's border `border-blush/45` |
| brown .05 – .35, .62 – .74 in gradients | gradient stops | in the component, on the grid of 5 |
| `color-mix(… var(--blush) 22–38 %)` (advantages, dock) | borders on glass | `border-blush/20` … `/40` in the component |
| `#2b1c1d` | the hero placeholder before the photograph | `brown` |
| `#000` | the footer wordmark mask | stays: an SVG mask channel, not a colour |

### Font sizes

| Prototype | Here |
| --- | --- |
| `h2` `clamp(2rem, 3.5vw, 3.5rem)`; phones `clamp(1.8rem, 8.4vw, 2.4rem)` | `text-h2` |
| `.post-title` `clamp(1.7rem, 3.5vw, 3.8rem)`; below 1024 `clamp(1.7rem, 4.6vw, 2.4rem)` | `text-page-title` |
| `.post-step--all` `clamp(1.8rem, 3.5vw, 3.5rem)` | `text-h2` |
| `.contact-phone` `clamp(2rem, 4.2vw, 4.4rem)`; `.plan-dialog-area` `clamp(2.6rem, 4.4vw, 4.4rem)` | `text-display` |
| `.tile-num` `clamp(1.9rem, 3vw, 3.4rem)` (phones 2.1rem); `.big-sub-num`, `.term-fig` `clamp(1.8rem, 3.2vw, 3.2rem)`; `.dev-stats dt` `clamp(1.8rem, 2.7vw, 3.1rem)`; `.ctile-area` `clamp(1.8rem, 2.6vw, 2.8rem)` (phones 1.6rem) | `text-number` |
| `.ctile-plan.ratio-43 .ctile-area` `clamp(1.35rem, 1.85vw, 2.05rem)` (below 1280 `clamp(1.8rem, 2.6vw, 2.8rem)`, phones 1.6rem) | `text-number-small` |
| `.big-figure` `clamp(9rem, 24vw, 24rem)` (phones 44vw) | `text-figure` |
| `.hero-kicker` `clamp(1.35rem, 2.6vw, 2.8rem)` (phones `clamp(1.2rem, 5.6vw, 1.6rem)`) | `text-kicker` |
| `.hero-big` `var(--big, 6.6vw)` with measured text fitting | `text-display-title` with measured text fitting |
| `.menu-nav b` `clamp(1.8rem, 7vw, 2.6rem)` | `text-menu-item` |
| `.plan-dialog-info h2` `clamp(1.6rem, 2.4vw, 2.4rem)`; `.tile-wide.tile-point .tile-title` `clamp(1.4rem, 2.3vw, 2.4rem)` | `text-card-title-large` |
| `.awards-title`, `.plans-h` `clamp(1.4rem, 2vw, 2rem)` | `text-h3` |
| `.form-title`, `.adv-panel-name` `clamp(1.25rem, 1.7vw, 1.6rem)`; `.dock-head p` 1.25rem | `text-panel-title` |
| `.tile-title` `clamp(1.05rem, 1.5vw, 1.5rem)`; `.news-title` `clamp(1.1rem, 1.45vw, 1.35rem)`; `.ctile-cta p` `clamp(1.05rem, 1.4vw, 1.35rem)` (phones 14px); `.terms-figure-title`, `.term dt` `clamp(1.1rem, 1.5vw, 1.4rem)` | `text-card-title` |
| `.big-caption` `clamp(1.1rem, 1.5vw, 1.4rem)`, weight 400 | `text-figure-caption` |
| `.post-body` `var(--text)` 20px (phones 18px) | `text-article` |
| `.post-body h2` `calc(var(--text) * 1.3)`; `.post-body h3` 1.1em | `text-h3`; `text-panel-title` |
| `.menu-phone` 1.5rem | `text-panel-title` |
| 9px, 10px, 11px, 12px (labels, captions, numbers, map labels; phones 10px) | `text-label` with `uppercase`; plain small text `text-fine` |
| 13px (`.btn`, `.text-link`, `.dock-btn span`); phones 11–12px | `text-button` with `uppercase`; the small button `text-button-small` |
| 13px plain (tile labels, advantage panel text, consent, form chips, statistics captions) | `text-functional` |
| 14px (header phone, dialog facts, lightbox) | `text-functional` |
| 15px (awards, advantage names, footer columns, post date; the phone `body`) | `text-body` |
| 16px (`body`, about and panorama copy, terms intro) | `text-body` |
| 17px (field input, the "thank you" text, dock links) | `text-input` |
| `.tile-num small` .45em, `.ctile-area small` .5em, `.big-pre` .13em | relative to the parent role, in the component |
| `.knock-word` 196px | the footer wordmark, geometry of its SVG |

Weights 300, 400, 500, 600 come with the roles. Letter spacing: negative values come with the fluid roles; positive ones are `0.08em` for buttons and `0.1em` for labels (the prototype's .04 – .14em); `0` in a nested `small` stays in the component.

### Spacing

| Prototype | Here |
| --- | --- |
| `--x` `clamp(8px, 1.05vw, 16px)` | the three step levels: 8 / 12 / 16 px |
| `--m` (2x) | `px-(--page-padding)` |
| `--gap` (2x) | `gap-gutter` |
| `--header-h` 68 / 60 / 58 | `h-header`, `scroll-mt-header` |
| `calc(var(--x) * n)` | the multiple table under "The step of the prototype" |
| section padding 8x (phones 56px); `.terms` 9x top, `.news` 7x top, `.apts` 6x bottom (phones `.terms` 64px top) | `Section spacing="regular"` (`py-section`) |
| `.adv`, `.pano` padding `0 var(--m) var(--m)`, phones `0` | `Section spacing="media"`; the text and the cards inside keep the page padding on phones (`.adv-head`, `.adv-intro`, `.adv-rail`, `.pano-copy` use `var(--m)`) |
| `.section-head` margin 5x (phones 28px) | `mb-section-heading` |
| `.label` margin 2.5x | `mb-eyebrow-heading` |
| heading → paragraph 1.5x | `mb-heading-text` |
| `.btn` padding `0 18px 0 20px`, gap 18px; min-height 52px | `px-control-inline`, `gap-control-inline`; `min-h-layout-52` |
| `.square-btn` 46 × 46 | `size-layout-46` |
| fixed 4, 8, 12, 16, 20, 24, 28, 30, 32, 36, 40, 44, 48, 52, 56, 64, 120 px | the scale value of the same size |
| fixed 6, 10, 14, 18, 26 px | tied to the step: 6 → 0.5x, 10 and 14 → 1x, 18 → 1.5x, 26 → 2x |
| widths and heights bound to a layout (104, 132, 140, 160, 200 … 680 px, `max-width` in `ch`) | in the component: a geometry value, written where the layout needs it |

### Buttons

| Prototype | Here |
| --- | --- |
| `.btn.btn-solid` | `Button` / `LinkButton` with `variant={ButtonVariant.SOLID}` |
| `.btn.btn-line` | `ButtonVariant.OUTLINE` |
| `.btn.btn-invert` | `ButtonVariant.LIGHT` |
| `.text-link` | `ButtonVariant.TEXT` |
| `.square-btn` | `ButtonVariant.ICON` with an `Icon` inside and an `aria-label` |
| `.square-btn.square-btn-light` | `ButtonVariant.ICON_LIGHT` |
| the arrow `<svg class="icon"><use href="#i-arrow"/></svg>` after the text | `hasArrow` |
| the phone-size `.btn` (12px, 44px high) | `size={ButtonSize.SMALL}` |
| `<a class="btn …">` | `LinkButton`: `#anchor` → `<a>`, a site route → the locale `Link`, `https://…` → a new tab with `rel="noopener"` |

### Motion

| Prototype | Here |
| --- | --- |
| .3s, .35s, .4s (colour changes) | `duration-control` |
| .45s, .5s, .55s, .6s (movement, fills, underlines) | `duration-spatial` |
| .7s, .8s, .9s (menu curtain, logo, hero shift) | `duration-reveal` |
| 1.1s (headings and blocks on scroll) | `duration-enter` |
| 1.4s, 1.6s, 2.8s, the 90 ms stagger | keyframes of the component |
| `--ease` `cubic-bezier(.16, 1, .3, 1)` | `ease-smooth` |
| `--ease-io` `cubic-bezier(.77, 0, .18, 1)` | `ease-sweep` |
