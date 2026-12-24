# 05. News list — spec

The written half of the Figma frame "05. Усі новини — список (#7)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `24:3416`; the screen `24:3420`, the states `24:3860`). The frame shows the list at 1440 with six items and four states. This file holds what the frame cannot show. Together they are the brief for the list part of issue #7.

- Route: `/admin/news`, for both roles (`Permission.MANAGE_NEWS`); the trash button for both roles (`Permission.DELETE_NEWS`). Issue #7; "Open on the site" works from #24.
- Status: **drawn and approved 16 Dec 2026.**
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md) on the file's variables and text styles.
- Source of the pattern: the previous project's data table as built — the toolbar with the search and a row of labelled filter selects, the result count, the table, the seven-slot pagination, the empty and no-result rows.

## Page

| Area | Content |
| --- | --- |
| Header | "УСІ НОВИНИ" and the description "Новини сайту в порядку дати публікації: найновіша зверху, чернетки без дати — над усіма."; the main action "Нова публікація" (copper) → `/admin/news/new` |
| Search | the field "Пошук новин" with the placeholder "Пошук за заголовком" and the button "Шукати"; a GET form with `role="search"`; it searches the titles in every locale |
| Filters | a row of labelled selects under the search: "Тип" ("Усі типи", the types, "Без типу") and "Переклад" ("Усі", "Повний", "Бракує"). A change applies the filter at once and moves focus to the result count. "Очистити фільтри" appears when a search or a filter is applied |
| Result count | "6 публікацій", with a search "0 публікацій за запитом «паркінг»", with several pages "160 публікацій · Сторінка 5 з 8"; `role="status"`, the focus target after a filter, a page change or a deletion |
| Table | white, border and row lines `line`, the header `blush` |
| Pagination | 20 rows a page; at the end of the table (`justify-end`); "Попередня сторінка", seven slots (first, last, the current with its neighbours, gaps "…"), "Наступна сторінка"; the current page is a brown button with `aria-current="page"`; an arrow at the first or last page is unavailable; no pagination when everything fits one page |

Order: the publication date, newest first; an item without a date comes first, by its creation date; ties are broken by the creation date and then the id, so the pages are stable.

The search, the filters and the page live in the address (`?q=&type=&translations=&page=`) and survive a reload. `type=none` selects the items without a type.

## Columns

| Column | Content |
| --- | --- |
| Заголовок | the title in Ukrainian, otherwise in the first locale that has one, otherwise "Без заголовка" (only drafts saved before 17 Dec 2026 can lack the Ukrainian title); at most two lines, cut with an ellipsis (`line-clamp-2`), the whole title in `title`; a link to `/admin/news/[id]` with the pencil icon; the row header (`th scope="row"`) |
| Тип | the type's name in Ukrainian as `text/functional` in `muted`; none — a muted dash |
| Дата | the publication date (`DateTimeFormat.DATE`); none — a muted dash |
| Переклад | a badge: "Повний" (`outline`: border `line`, no fill, `text/fine`) when every enabled locale has a title and a text, "Бракує EN" (`warning`) naming the missing locales |
| Статус | "Чернетка" (`neutral`); the publication states come with #24 |
| Збережено | the date and time of the last save and under it who saved (`text/fine`, `muted`) |
| Actions | two square icon buttons: "Відкрити на сайті" ↗ (a link in a new tab for a published item; unavailable for a draft with the reason "Ще не на сайті") and "Видалити" 🗑 (both roles) |

An empty value is a dash hidden from screen readers with the words "Без типу" / "Без дати" for them, as the previous project's empty value.

## States in the frame

1. Many items — page 5 of 8: the count with the page, the pagination at the end.
2. No items yet: the header row and one row "Новин ще немає / Створіть першу публікацію, щоб показати її на сайті." with the outline action "Нова публікація" (the copper one stays in the page header).
3. Nothing found: the search "паркінг", the type "Пропозиція", "Очистити фільтри"; one row "Жодна публікація не відповідає фільтрам / Змініть пошук або фільтри, чи очистіть їх." with "Очистити фільтри".
4. Delete — the confirmation: "Видалити публікацію?", "Публікація: <title>", "Публікацію буде видалено назавжди разом із перекладами. Фото лишаться в медіатеці до автоматичного прибирання.", "Скасувати" and the brown "Видалити".

## Behaviour

- **Delete a draft** (#7): the trash opens the confirmation; focus starts on "Скасувати"; Escape and "Скасувати" close it and return focus to the trash. "Видалити" deletes the draft with its translations and media rows; the row is gone and focus moves to the count. A row whose item changed meanwhile is refused with the conflict message and the list reloads. A published item cannot be deleted (#24: "Спершу зніміть з публікації").
- **Both roles** see the trash button and delete a draft (`Permission.DELETE_NEWS`; the developer's decision, 16 Dec 2026).
- **Hover** on a row: `background`.

## Keyboard and screen reader

- Tab order: the main action → the search → "Шукати" → the filters → "Очистити фільтри" → per row: the title link, "Відкрити на сайті", "Видалити" → the pagination.
- The table region is focusable and scrolls sideways at narrow widths; the header row has `scope="col"`.
- The icon buttons have names: "Відкрити на сайті: <title>", "Видалити: <title>".

## Narrow screens

- 768 and 375: the table scrolls inside its region with the title first; the page does not scroll sideways. The search takes the full width; the filters wrap.

## Copy — proposed

Under `Admin.news` (list) and `Admin.table`:

| Key | Text |
| --- | --- |
| `list.title` / `list.description` | Усі новини / Новини сайту в порядку дати публікації: найновіша зверху, чернетки без дати — над усіма. |
| `list.newItem` | Нова публікація |
| `list.count` | {count, plural, one {# публікація} few {# публікації} many {# публікацій} other {# публікації}} |
| `list.countMatching` | {count, plural, …} за запитом «{query}» |
| `list.emptyTitle` / `list.emptyText` | Новин ще немає / Створіть першу публікацію, щоб показати її на сайті. |
| `list.noResultsTitle` / `list.noResultsText` | Жодна публікація не відповідає фільтрам / Змініть пошук або фільтри, чи очистіть їх. |
| `list.columns.*` | Заголовок / Тип / Дата / Переклад / Статус / Збережено |
| `list.noType` / `list.noDate` / `list.noTitle` | Без типу / Без дати / Без заголовка |
| `list.openOnSite` / `list.notOnSite` | Відкрити на сайті: {title} / Ще не на сайті |
| `list.delete` | Видалити: {title} |
| `table.search` / `table.searchPlaceholder` / `table.searchSubmit` | Пошук новин / Пошук за заголовком / Шукати |
| `table.clearFilters` | Очистити фільтри |
| `table.countWithPage` | {count} · Сторінка {page} з {pageCount} |
| `table.previousPage` / `table.nextPage` | Попередня сторінка / Наступна сторінка |
| `translations.complete` / `translations.missing` | Повний / Бракує {locales} |
| `confirm.deleteNewsTitle` / `.newsName` / `.deleteNewsConsequence` | Видалити публікацію? / Публікація: {title} / Публікацію буде видалено назавжди разом із перекладами. Фото лишаться в медіатеці до автоматичного прибирання. |

## Components and folders — proposed

The shared table of the previous project, ported for this list and the types screen (plan of #7, step 4): `components/admin/ui/table/` (`table-section`, `data-table`, `shared-columns`, `translations-badge`, `table-result-count`, `table-focus/` — the focus request after a page or filter change lives in a React context scoped to the table, so it dies with the page — `table-toolbar/`, `table-filter-list/`, `table-pagination/`, `delete-row-button`, `delete-row-dialog`), and for this list `components/admin/news/{news-columns,news-filters,news-row-actions}.jsx`, `lib/news/get-news-rows.js`, `lib/news/delete-news-action.js`. The type filter marks an archived type "(архівовано)" like the select of the form (`Admin.news.typeArchived`).

## As built

Built on 17 Dec 2026 (commits `f218aee`, `f9e48cf`).

- **Actions column** (`getActionsColumn` in `components/admin/ui/table/shared-columns.jsx`, `components/admin/news/news-row-actions.jsx`): "Відкрити на сайті" ↗ is unavailable with the tooltip "Ще не на сайті" until publication (#24); "Видалити" 🗑 for both roles. A published item's trash is unavailable, with the reason "Спершу зніміть з публікації" in a tooltip aligned to the end of the button, so it stays on the screen; an available trash has no tooltip (the developer's decision, 17 Dec 2026).
- **Trash look.** White at rest; on hover and focus the border and the icon turn `error`, the fill stays white (`DESTRUCTIVE_ICON_ACTION_CLASS`, the developer's decision, 17 Dec 2026); the same `DeleteRowButton` serves the types screen.
- **Delete.** `lib/news/delete-news-action.js` over the shared `lib/admin/entity/delete-entity.js`, as in the previous project (the entity names what the delete checks — `deleteGuard` in `lib/news/news-entity.js`: the version and the status): the dialog sends `id` and `version`; a newer version or a published item is refused with `CONFLICT`; an item already deleted counts as done; the delete writes an audit row and revalidates the list and the item's page. A refused delete shows "Запис змінився", "Нічого не видалено. Оновіть список, щоб побачити поточний стан." and "Оновити список" in the dialog, and "Видалити" becomes unavailable.
- **Publication (#24, 17 Dec 2026).** A published item's "Відкрити на сайті" ↗ is a link to `/news/<slug>` in a new tab (`toNewsHref`, `lib/news/news-href.js`); a draft keeps the unavailable button with "Ще не на сайті". The status column keeps the badge "Чернетка" / "Опубліковано", and a published item with saved changes adds the line "Є неопубліковані зміни" under it in `text-fine` `muted`, as in the previous project. A new column "Остання публікація" after "Статус" shows the date of the last publication, or "Не публікувалася" in `muted` (the developer's decision, 17 Dec 2026, as in the previous project; the frame has no such column). The column of the last save is labelled "Останнє збереження". The rows carry `slug`, `publishedAt` and `hasDraft` (`lib/news/get-news-rows.js`).
- **Strings as built.** The dialog and the row strings live under `Admin.news.list` (`openOnSite`, `notOnSite`, `delete`, `unpublishFirst`, `deleteTitle`, `deleteEntity`, `deleteConsequence`) instead of the proposed `confirm.*`; the conflict strings under `Admin.rowActions`.
- **Column widths and the actions column (#41, 24 Dec 2026, the developer's decisions).** At 1440 the title column had 146px, the rest taken by headers kept on one line and the 16px cell padding. Now, in every admin table (news, types, accounts): the header cells of the shared `DataTable` (`components/admin/ui/table/data-table.jsx`) may wrap, so "Остання публікація" and "Останнє збереження" take two lines; the cell padding is `px-layout-12` instead of `px-layout-16`; the dates stay on one line. The title gets the space left, 188px at 1440, and the table fits without scrolling (measured in the browser at 1425px of content width, 24 Dec 2026). Rejected: wrapping the dates (202px) put a date on two or three lines. Other options measured: 12px with wrapped dates — 239px; 8px — 230px; 8px with wrapped dates — 276px. No minimum width for the title: from 1280 to 1440 the table does not scroll (`xl:overflow-visible`), so a minimum above about 100px would overflow at 1280. The actions column shows its header "Дії" (it was visually hidden) and centres the header and the buttons (`headerClassName` on a column, read by `DataTable`). Not compared with the Figma file: the Figma connection was unavailable that day.

## Token usage

- Table: `white`, border and lines `line`, header `blush`, labels `text/label`; cells `text/functional`; the saved-by line `text/fine` `muted`; row padding `spacing/layout-8` vertical, `spacing/layout-16` horizontal; gaps `spacing/layout-16`.
- Badges: `outline` ("Повний"; border `line`, no fill, `text/fine`), `brand`, `warning`, `neutral` of the `Badge` master.
- Icon buttons: the `Button` `icon` variant, 44 × 44, white with `overlay` border; "Відкрити на сайті" at 45 % when unavailable.
- Pagination: `Button` `outline` and `secondary` at 44 × 44, `spacing/layout-8` gaps; gap marks `muted`.

## System gaps and overrides

- New icons in the `Icon` master: `arrowUpRight` and `chevronRight` (lucide `ArrowUpRight`, `ChevronRight`); `AdminIconName` gains them in code.
- No pagination master: the bar is composed of `Button` instances.
- The title cut to two lines is a text property of the frame (`maxLines`), not a text style.
