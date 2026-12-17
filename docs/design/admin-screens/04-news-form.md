# 04. News form — spec

The written half of the Figma frame "04. Нова публікація — повна сторінка з карткою «Деталі публікації» (#7)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `24:2416`; the screen `24:2420`, the states `24:3173`). The frame shows the whole page of a new news item at 1440: the new card "Деталі публікації" with the type and the publication date, then the cards "Медіа" and "Зміст" of frames 02 and 03, and the publication panel. This file holds what the frame cannot show. Together they are the brief for the form part of issue #7.

- Routes: `/admin/news/new` and `/admin/news/[id]`, for both roles (`Permission.MANAGE_NEWS`). Issue #7.
- Status: **drawn and approved 16 Dec 2026.** A copy of frame 03 with the new card; frame 03 stays as the record of #13.
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md), "The admin look from the prototype (#7)", on the variables and text styles of the file ([../design-tokens.md](../design-tokens.md), "Figma").
- Source of the pattern: the previous project's news form as built (its spec 04, "As built"): the type select with a link to the types page under it, and the date in the same card.

## The card "Деталі публікації"

| Field | Content |
| --- | --- |
| Header | "Деталі публікації" + the badge "Усі мови"; description "Тип і дата однакові для обох мов. Обидва поля можна заповнити пізніше — вони потрібні лише для публікації." |
| Тип | `Select` (admin look), "Необов'язкове". Options: the active types in the order of the types screen, and the item's current type even when archived, shown "Назва (архівовано)". A new item shows the placeholder "Оберіть тип" |
| Новий тип | under the select, only with `Permission.MANAGE_NEWS_TYPES`: the text link "Новий тип" with the `plus` icon and under it the note "Відкриється в новій вкладці. Поверніться сюди, щоб вибрати його." tied to the link by `aria-describedby`. It opens `/admin/news/types/new` in a new tab; when the form's tab becomes visible again the form asks the server for the types again |
| Дата публікації | a date input, "Необов'язкове", today's date in Europe/Kyiv for a new item; the helper "Показується на сайті; за нею впорядковано список." Any date is accepted, a future one too: the date is a label and an order; publication is a manual action of #24 |

Both fields are optional in a draft and required by the publication guard (#24). Two columns from the card's width up; one under the other on a narrow screen.

## Behaviour

- **Save of a new item** writes the draft and opens `/admin/news/[id]`; the panel shows "Чернетка · ще не на сайті", the created and saved dates and the result "Збережено".
- **Type refused:** a type archived while the form was open and chosen again is refused on Save with "Цей тип більше недоступний. Оберіть інший." under the select; every other value stays. The item's current archived type is accepted.
- **Empty type and date** are stored as `null`; the list shows "Без типу" and "Без дати" and orders an item without a date first.
- **Stale form:** a Save against an older version is refused with the conflict message and keeps the values (the version rule of #7).

## States in the frame

1. New item — "Оберіть тип", today's date.
2. Draft — the type archived: "Акції (архівовано)" in the field.
3. Type — the list open: the placeholder, three active types (the chosen one with the `background` fill and ✓), the archived current type in `muted`.
4. Error — the type is no longer available: the copper edge and square, the message in `foreground`.
5. Removed on 16 Dec 2026: both roles manage the news types, so every user sees "Новий тип" and its note; the variant without the link in the Figma frame is out of date.

## Keyboard and screen reader

- Card order: "Деталі публікації", "Зміст", "Медіа" — the title is written before the photos (the developer's decision, 17 Dec 2026; the frame showed the media card before the content card).
- Tab order: the back link → the type select → "Новий тип" → the date → the content card → the media card → Save. No "Скасувати" in the panel, as in the previous project (the developer's decision, 16 Dec 2026): the back link leaves the page; with unsaved changes the back link, a sidebar link and the logo open the dialog «Піти без збереження?» («Скасувати» stays, «Піти» leaves), and the browser asks before a reload or a close.
- The select is the site's `Select`: a button with `role="combobox"` and a `listbox` popover; ↑ ↓, Home, End, Enter, Esc and typeahead; the chosen option has `aria-selected="true"`.
- The error of a field is announced through `aria-describedby` of the field; the panel's state line is `role="status"`.

## Narrow screens

- 768: the sidebar above the content, the panel under the cards at full width; the two fields of "Деталі публікації" side by side.
- 375: the two fields one under the other; the link and its note under the select; inputs stay at 16 px; no sideways scroll of the page.

## Copy — proposed

New strings for `messages/uk.json` under `Admin.news.form`:

| Key | Text |
| --- | --- |
| `details.title` / `details.scope` / `details.description` | Деталі публікації / Усі мови / Тип і дата однакові для обох мов. Обидва поля можна заповнити пізніше — вони потрібні лише для публікації. |
| `fields.type` / `fields.typePlaceholder` / `fields.typeArchivedOption` | Тип / Оберіть тип / {name} (архівовано) |
| `fields.newType` / `fields.newTypeHint` | Новий тип / Відкриється в новій вкладці. Поверніться сюди, щоб вибрати його. |
| `fields.publishedOn` / `fields.publishedOnHelper` | Дата публікації / Показується на сайті; за нею впорядковано список. |
| `panel.draft` | Чернетка · ще не на сайті |
| `Errors.fields.typeUnavailable` | Цей тип більше недоступний. Оберіть інший. |

## Components and folders — proposed

| Name | Path | What it is |
| --- | --- | --- |
| `NewsDetailsFields` | `components/admin/news/news-details-fields.jsx` | the card: the type select, the link, the date |
| `SelectFormField` | `components/ui/form/select-form-field.jsx` | the Conform field over the site's `Select` (the form layer zone) |
| `CatalogNewEntryLink` | `components/admin/ui/catalog/catalog-new-entry-link.jsx` | the link with the note, refreshes on return |

## As built

Built on 17 Dec 2026 (commits `8ccbe91`, `4fe0af5`).

- **Routes.** `/admin/news/new` and `/admin/news/[id]` (`app/admin/(with-sidebar)/news/`); an id that is not a uuid or names no news item answers "not found". Both need `Permission.MANAGE_NEWS`.
- **Cards.** "Деталі публікації", "Зміст", "Медіа", in that order (the developer's decision, 17 Dec 2026: the title before the photos).
- **Type.** The select starts with "Оберіть тип" (`muted`), then the active types in the order of the types screen; the current type of an item stays in the list as "<name> (архівовано)" when it was archived. The server refuses a type that is neither active nor the item's current one: "Цей тип більше недоступний. Оберіть інший." under the select (`lib/news-types/refuse-unavailable-type.js`). "Новий тип" shows only with `Permission.MANAGE_NEWS_TYPES`, opens the type page in a new tab and refreshes the select when the tab is shown again.
- **Date.** A new item gets today's date in `Europe/Kyiv` (`lib/i18n/time-zone.js`, `lib/helpers/iso-date.js`).
- **Saving a draft.** The Ukrainian title (the default locale) is required to save: "Введіть заголовок цією мовою."; in another locale a text without its title is refused: "Додайте заголовок, щоб зберегти текст цією мовою." (the developer's decision, 17 Dec 2026, as in the previous project). An empty alt text takes the title of its locale on save. A save that changes nothing writes nothing and says "Немає змін для збереження.".
- **Concurrent edits.** The form sends the item's `version`; a save from an older copy is refused and keeps the typed values. The refusal shows in the save panel, as in the previous project (the developer's decision, 17 Dec 2026: a banner above the form moved the page): the warning "Запис змінився" and "У цій вкладці більше нічого не зберегти." with "Оновити сторінку"; with unsaved changes the text asks to open the current version in a new tab and carry the changes over, with the link "Відкрити поточну версію"; "Зберегти" becomes unavailable.
- **Save panel.** "Чернетка · ще не на сайті"; "Створено" and "Збережено" with the date and the author's e-mail; the result line disappears at the next change; "Зберегти" is unavailable only while a photo uploads.
- **Leaving.** Unsaved changes open "Піти без збереження?"; leaving a field without typing is not a change (React's server action fields are left out of the comparison, `components/ui/form/use-app-form.js`).
- **Code.** `components/admin/news/{news-form,news-details-fields}.jsx` on the shared form shell `components/admin/ui/{use-record-form.js,record-form.jsx,save-conflict.jsx}` (the action state, the current record, the conflict panel and the unsaved-changes warning are one hook; the form and its side panel one layout; the account form uses the same); `components/admin/ui/catalog/{catalog-new-entry-link.jsx,use-refresh-on-return.js}`; `components/ui/form/{select-form-field,hidden-form-field}.jsx`; `lib/news/{news-entity,news-content,write-news-media,read-news-for-edit,create-news-action,update-news-action}.js`; `lib/news-types/{get-type-options,refuse-unavailable-type}.js`; `lib/validation/news/{news-form-schema,news-field,news-error-key}.js`; the shared chain `lib/admin/entity/{create-entity,run-mutation,translation-rows}.js` with lists written through the entity's `writeLists`.
- **Publication (#24, 17 Dec 2026).** The save panel of this frame is replaced by the publication panel of frame 09 ([09-publication-panel.md](09-publication-panel.md)): the form is `components/admin/news/news-form.jsx` on the shared `components/admin/ui/publication-form/publication-form.jsx`, and the edit page passes five actions (save, publish, publish changes, discard changes, and unpublish with `Permission.UNPUBLISH_NEWS`). "Чернетка · ще не на сайті" gives way to the status badge.
- **Not verified yet:** the 1 MB body limit of a Server Action with a long text, the photo rules in the browser, 768 and 375 (the manual check of step 8).

## Token usage

- Card: no fill, border `line`, padding and gaps `spacing/layout-24`; title `text/panel-title`; description `text/functional`.
- Fields: the `Select` and `Input` masters (white, border `overlay`), labels `text/label`, helpers `text/fine` in `muted`.
- Link: `ButtonLink` `text` with the `plus` icon (`text/button`); note `text/fine` `muted`.
- Open list (state 3): `white`, border `line`, `shadow/floating`, rows 44 px with `spacing/layout-12` padding, `text/functional`.
- Panel: the main action in `primary`, the state line `text/functional` `muted`.

## System gaps and overrides

- No master for a single-select menu: the open list is drawn from tokens. Offered change, not made: a `SelectMenu` master for the single select.
- The `Select` master has no filled error variant: state 4 sets the archived value on the placeholder variant, so the value reads in `muted`.
- The sample text of the editor keeps a SemiBold override for bold; no text role has a bold variant.
