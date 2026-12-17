# 06. News types — spec

The written half of the Figma frame "06. Типи новин — список і сторінки (#7)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `24:4697`; the list `24:4701`, the new type page `24:5215`, the edit page `24:5720`, the states `24:6255`). This file holds what the frame cannot show. Together they are the brief for the types screen of issue #7.

- Routes: `/admin/news/types` (list), `/admin/news/types/new`, `/admin/news/types/[id]`; every page and action needs `Permission.MANAGE_NEWS_TYPES` (both roles). Issue #7.
- Status: **drawn and approved 16 Dec 2026.**
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md) on the file's variables and text styles.
- Source of the pattern: the previous project's topics screen as built (its spec 05, "As built", and the position control of its frame 05b): a page per record, archiving instead of deleting a used type, the position with a confirm button.

## What a type is

- A reference list, not published content: no status, no draft, no version.
- A name in every enabled locale is required to create it; a disabled locale is optional. The name is unique per locale regardless of letter case and of spaces at the edges (the database refuses a duplicate; the form shows which locale is taken).
- `isActive`: an archived type is not offered in the news form; the news that have it keep it and stay as they are. Archiving is how a used type leaves the list of choices, because a type with news cannot be deleted.
- The slug is generated from the English name on create (`-2`, `-3` on a collision), never changes on rename and is never shown.
- The order here is the order of the type select of the news form.

## List — `/admin/news/types`

| Area | Content |
| --- | --- |
| Header | "ТИПИ" and "Типи, які можна вибрати для публікації. Порядок тут — порядок у списку вибору у формі."; the main action "Новий тип" (copper) → `/admin/news/types/new` |
| Toolbar | the search "Пошук типів" ("Пошук за назвою") with "Шукати"; filters "Переклад" (Усі / Повний / Бракує), "Активність" (Усі / Активні / Архівовані), "Використання" (Усі / Задіяні / Незадіяні) |
| Result count | "4 типи", `role="status"`, the focus target after a filter, a move or a deletion |
| Table | as the news list (frame 05): white, the header `blush`; every type in position order; pages of 20 with the shared pagination (as built; the frame shows one page) |

| Column | Content |
| --- | --- |
| Назва | the name in Ukrainian, a link with the pencil to the edit page; the row header |
| Переклад | "Повний" (`outline`: border `line`, no fill, `text/fine`) or "Бракує EN" (`warning`) |
| Новин | the number of news items with the type in their row or in their unpublished changes, drafts included; one item counts once |
| Активність | text, no badge: "Активний" in `foreground`, "Архівовано" in `muted` (the developer's decision, 16 Dec 2026: three blush fills merged with the blush header) |
| Збережено | the date and time and who saved |
| Позиція | a compact position select (72 × 44, the label "Позиція: <назва>" for screen readers) and the confirm button ✓, unavailable while the number equals the current position |
| Delete | 🗑; unavailable for a type with news, still focusable, the reason "Використовується в {count} новинах. Архівуйте його." in a tooltip aligned to the end of the button and through `aria-describedby`; an available 🗑 has no tooltip (the developer's decision, 17 Dec 2026, replacing "no tooltip" of 16 Dec) |

## Pages

| Area | New type — `/admin/news/types/new` | Edit type — `/admin/news/types/[id]` |
| --- | --- | --- |
| Header | "← Типи"; "НОВИЙ ТИП" | "← Типи"; "РЕДАГУВАННЯ ТИПУ" with the type's name under it |
| Card "Назви" + "Кожною мовою" | "Назва потрібна кожною мовою. Вона показується на бейджі новини на сайті й у списку вибору у формі."; "Назва — UA", "Назва — EN", each "Обов'язкове", up to 60 characters; placeholders "Наприклад, Динаміка будівництва" / "For example, Construction progress" | the same, filled |
| Card "Доступність" | — | "Архівований тип не пропонується у формі публікації. Новини з ним його зберігають і лишаються на сайті."; the checkbox "Активний — пропонується у формі публікації" |
| Panel "Тип" | "Збережіть, щоб додати тип у список."; Save (copper); no "Скасувати" (as in the previous project) | created and saved dates with who; Save (copper), always available (a save without changes answers "Немає змін для збереження", as built 17 Dec 2026); the result "Зміни збережено" / "Немає змін для збереження" in the blush note |
| On success | the list opens with the new type last | the page stays; a rename keeps the slug |

## Behaviour

- **Move**: choosing a position enables ✓; ✓ moves the type. The whole list is renumbered in one serializable transaction whatever the filter, with one audit row; the other types' "Збережено" does not change. Then "Переміщено на позицію {position} з {count}." is announced and focus returns to the select. A move against an order that changed meanwhile is dropped and the list reloads.
- **Delete**: the confirmation "Видалити тип?", "Тип: <назва>", "Тип буде видалено назавжди разом із назвами. Жодна новина його не має.", "Скасувати" (focused first) and the red "Видалити" (the `ERROR` tone with its icon, admin-design-findings.md, "Dialogs"). The server checks the usage again; a type that gained a news item meanwhile is refused with the conflict message in the dialog. After the deletion focus moves to the result count.
- **Refusals on the pages**: an empty required name — "Введіть назву." under the field; a name another type has in the same locale — "Тип з такою назвою вже є." under that locale's field; an expired session — the session alert above the form, the values kept.
- **From the news form**: "Новий тип" under the type select opens the new type page in a new tab; the form reloads the types when its tab is visible again (frame 04).

## States in the frame

1. The position changed — ✓ ready.
2. Delete unavailable — the type is used: the faded 🗑 with the reason in a tooltip on hover and focus (as built, 17 Dec 2026; the frame shows no tooltip).
3. Delete — the confirmation.
4. New type — the name is taken in UA.

## Keyboard and screen reader

- List tab order: the main action → the search → the filters → per row: the name link, the position select, ✓, 🗑.
- The confirm button's name: "Перемістити «<назва>» на позицію {position}"; the trash: "Видалити: <назва>".
- Pages: the back link → the names → (edit) the checkbox → Save; the panel follows the form in the DOM. With unsaved changes the back link, a sidebar link and the logo open the dialog «Піти без збереження?», and the browser asks before a reload or a close.

## Narrow screens

- The table scrolls inside its region with the name first; the page does not scroll sideways.
- The pages stack the panel under the cards; the two name fields stack at 375.

## Copy — proposed

Under `Admin.newsTypes`:

| Key | Text |
| --- | --- |
| `title` / `description` / `newType` | Типи / Типи, які можна вибрати для публікації. Порядок тут — порядок у списку вибору у формі. / Новий тип |
| `count` | {count, plural, one {# тип} few {# типи} many {# типів} other {# типу}} |
| `search` / `searchPlaceholder` | Пошук типів / Пошук за назвою |
| `columns.name` / `.translations` / `.items` / `.active` / `.saved` / `.position` | Назва / Переклад / Новин / Активність / Збережено / Позиція |
| `badges.active` / `badges.archived` | Активний / Архівовано |
| `filters.active.*` / `filters.usage.*` | Активні, Архівовані / Задіяні, Незадіяні |
| `positionLabel` / `move` / `moved` | Позиція: {name} / Перемістити «{name}» на позицію {position} / Переміщено на позицію {position} з {count}. |
| `usedBy` | Використовується в {count, plural, one {# новині} other {# новинах}}. Архівуйте його. |
| `newTitle` / `editTitle` / `back` | Новий тип / Редагування типу / Типи |
| `names.title` / `.scope` / `.description` | Назви / Кожною мовою / Назва потрібна кожною мовою. Вона показується на бейджі новини на сайті й у списку вибору у формі. |
| `nameLabel` / `namePlaceholder.uk` / `namePlaceholder.en` | Назва — {locale} / Наприклад, Динаміка будівництва / For example, Construction progress |
| `availability.title` / `.description` / `active` | Доступність / Архівований тип не пропонується у формі публікації. Новини з ним його зберігають і лишаються на сайті. / Активний — пропонується у формі публікації |
| `panel.title` / `panel.newNote` | Тип / Збережіть, щоб додати тип у список. |
| `deleteTitle` / `typeName` / `deleteConsequence` | Видалити тип? / Тип: {name} / Тип буде видалено назавжди разом із назвами. Жодна новина його не має. |
| `Errors.fields.typeNameTaken` / `.catalogNameRequired` / `.catalogNameTooLong` | Тип з такою назвою вже є. / Введіть назву. / Не більше {nameMax} символів. |

## Components and folders — proposed

As built: the shared admin chain `lib/admin/entity/` (`create-entity`, `run-mutation` — the version check only where the record has a version, `content-diff`, `translation-rows`) with `lib/admin/free-slug.js`, `lib/admin/next-order.js` and `lib/helpers/slug.js`; the type configures it in `lib/news-types/news-type-entity.js`, refuses a taken name in `refuse-taken-type-names.js` and turns a unique-index violation into the field error or a retry in `write-unless-unique-conflict.js`; one Server Action per file (`create-type-action`, `update-type-action`, `move-type-action`, `delete-type-action`); the form `components/admin/news-types/news-type-form.jsx`, the position control `components/admin/ui/position/position-control.jsx`, the pages under `app/admin/(with-sidebar)/news/types/`. The slug comes from the English name (`slugSourceLocale` in `lib/i18n/locales.js`), otherwise from the first other name that gives a Latin slug, `type` when none does; a new type goes last. "Новин" is counted in the database, one `count` per type over the row and the unpublished changes.

## As built — 17 Dec 2026

- The trash is the shared `DeleteRowButton` (`components/admin/ui/table/delete-row-button.jsx`, commit `f9e48cf`): a type that has news shows "Використовується в N новинах. Архівуйте його." in a tooltip aligned to the end of the button; the border and the icon turn `error` on hover.
- The name fields stand 24 apart side by side and 8 apart when they stack on a narrow screen (commit `8ccbe91`).
- A save from a page opened before another editor changed the type is refused and writes nothing; the refusal shows in the save panel, as in the previous project (the developer's decision, 17 Dec 2026: a banner above the form moved the page): the warning "Запис змінився" and "У цій вкладці більше нічого не зберегти." with "Оновити сторінку"; with unsaved changes the text asks to open the current version in a new tab and carry the changes over, with the link "Відкрити поточну версію"; "Зберегти" becomes unavailable; the form carries a fingerprint of the names and the active flag it was opened with, and the server compares it inside the transaction. A type has no `version` column; the fingerprint needs no migration.
- Two editors who create types with different names that give the same slug both succeed: the create is retried up to three times and takes the next free slug; the redirect to the list happens in the action after the retries, as the Next.js reference asks (`redirect` outside the retried block).

- **Date labels (#24, 17 Dec 2026).** The date of the last save is labelled "Востаннє збережено" in the type's panel and "Останнє збереження" as the list column, so the label says which save it is (the developer's decision, with the publication panel). A renamed type revalidates the public news pages, where the type is the hashtag.

## Token usage

- Table, badges and icon buttons as frame 05.
- The position select: `white`, border `overlay`, 72 × 44, `spacing/layout-12` padding, `text/functional`, the chevron 16 px; ✓ the `Button` `icon` variant, unavailable at 45 %.
- Pages: cards without fill with border `line`; the inputs and the checkbox masters; the panel with the copper Save.
- No tooltip on an available row button; a blocked 🗑 shows its reason in a tooltip (17 Dec 2026).

## System gaps and overrides

- No compact position select master: the select of the table is composed from tokens (the previous project had `PositionSelect` size small).
- The row has one action button (🗑): edit is the name link, as in the news list; no row menu.
- "Активний" and "Архівовано" are text, not badges (16 Dec 2026); the accounts status badge of the admin look stays as recorded in admin-design-findings.md.
