# 08. Overview — spec

The written half of the Figma frame "08. Огляд — картки з кількостями (#7)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `43:7531`; the marketing screen `44:7680`, the states `44:7912`). This file holds what the frame cannot show.

- Route: `/admin`, both roles (`Permission.VIEW_OVERVIEW`). Issue #7.
- Status: **drawn and approved 17 Dec 2026; built the same day** (commit `1d045b7`: `lib/admin/overview-counts.js`, `components/admin/overview/overview-card.jsx`, `app/admin/(with-sidebar)/page.js`; the permission `VIEW_NEWS_BY_TYPE` in `lib/auth/permissions.js`). Not verified: the superadmin view in the browser, 768 and 375.
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md) on the file's variables and text styles.
- Layout: **PROPOSED LAYOUT — not from a wireframe.** The developer asked on 17 Dec 2026 for count cards as in the previous project's overview, with the look of the public site. The public site shows "a number with a caption" in one place: the figure tiles of the Architecture block (`components/home/architecture/architecture-mosaic.jsx`, `FigureTile`): an icon at the top, the number in `text/number`, the caption in `text/functional`. Two ways of setting the cards together were drawn; the developer chose separate cards (variant B) over a mosaic in one grid (variant A, removed from the frame).

## Cards

| Card | Number | Under the number | Link |
| --- | --- | --- | --- |
| Усі новини | all news items | "N на сайті · M чернеток" | `/admin/news` |
| One card per news type, in the order of the types screen | the items of that type | "N на сайті · M чернеток" | `/admin/news?type=<id>` |
| Облікові записи — only with `Permission.MANAGE_ACCOUNTS` | all accounts | "N активних" | `/admin/accounts` |

- The marketing role sees "Усі новини" first, and under it the label "За типами" with one card per type in a row: the total reads as the sum and the types as its parts (the developer's review, 17 Dec 2026: a total card of the same size beside the types, captioned "Новини" next to the type "Новина", did not stand out). The superadmin sees "Облікові записи" and "Усі новини" in one row and no cards by type: the role does not need them (the developer's decision, 17 Dec 2026). Which cards show is decided by permissions, not by the role name (decision C1): "Облікові записи" needs `MANAGE_ACCOUNTS`; the type cards need a new permission granted to the marketing role only (proposed `VIEW_NEWS_BY_TYPE`; named in the plan of the step).
- A zero is shown as it is ("0", "0 на сайті · 0 чернеток"); a card never hides. Until the publication task (#24) every item is a draft, so "на сайті" is 0.
- An archived type keeps its card while it has news items, captioned "<name> (архівовано)" as in the type select of the news form; an archived type without items has no card; an active type without items shows 0 (the developer's decision, 17 Dec 2026).
- At most four cards stand in a row; a fifth type wraps to the next row at the same size, from the start; cards never stretch to fill a row (state 3).

## Layout

- Separate cards: each card has its own `line` border on white, cards in a row are 16 apart, the height follows the content (the icon, 24, then the number, the caption and the breakdown).
- "Усі новини" stands alone on the first row, as wide as one type card: the cards share one grid of four columns at 1440 (`xl:grid-cols-4`, two at 768, one at 375), so the total keeps its size whatever the number of types (the developer's decision, 17 Dec 2026: a full-width total card looked empty). The label "За типами" (`text/label`, `muted`) stands 16 above the type cards; the header, the total card and the group are 32 apart.
- Hover and keyboard focus turn the card's border `primary` (state 2), as the fields and outline buttons do.
- The type cards follow the order of the types screen.

## Behaviour

- A card is one link; its accessible name is the caption with the number and the breakdown ("Новини: 12, 5 на сайті, 7 чернеток").
- The counts are read on the server when the page opens; the page has no live update.
- 768: two cards per row; 375: one per row; "Усі новини" takes one column like the others.

## Copy — proposed

| Key | Text |
| --- | --- |
| `Admin.home.title` | Огляд (today "Адміністрування"; the sidebar calls the page "Огляд") |
| `Admin.home.description` | Скільки новин на сайті й у чернетках, усього і за типами. Натисніть картку, щоб відкрити розділ. |
| `Admin.home.cards.news` / `.accounts` / `.byType` | Усі новини / Облікові записи / За типами |
| `Admin.home.cards.newsDetail` | {published} на сайті · {drafts, plural, one {# чернетка} few {# чернетки} other {# чернеток}} |
| `Admin.home.cards.accountsDetail` | {active, plural, one {# активний} few {# активні} other {# активних}} |

## Components and folders — proposed

`components/admin/overview/overview-card.jsx` and `overview-card-list.jsx`, `lib/admin/overview-counts.js` (the counts, guarded by `requireAdmin`), as the previous project's `components/admin/overview/published-count-{card,list}.jsx` and `lib/admin/published-counts.js`.

## Token usage

| Element | Value | Token in code |
| --- | --- | --- |
| Number | 47.38 px, Light | `text-number` (the site's role) |
| Caption / breakdown | 14 px / 12 px | `text-functional` / `text-fine text-muted` |
| Icon | the `Icon` master, 22 in code | `IconSize.SIZE_22` |
| Card padding | 24 | `p-layout-24` |
| Gap between cards, label → cards | 16 | `gap-layout-16` |
| Header → total → group | 32 | `gap-layout-32` |

## System gaps and overrides

- **No card component in the file.** The cards are frames in this frame. Offered change: a `CountCard` master with this look. Not made.
- **The `SidebarLink` master, `current=true`, has an opaque `blush` fill.** As in frames 01–07, the instance overrides it with `blush` at 10 % and the 3 px bar; copied from frame 06.
- **The sidebar and page header are clones of frame 06**, so their spacings stay as drawn there (plain values, not bound to variables).
