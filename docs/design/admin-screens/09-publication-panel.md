# 09. Publication panel — spec

The written half of the Figma frame "09. Панель публікації — стани (#24)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `48:8116`; the screen `48:8120` with the panel `48:8299`, the states `48:8305`). The frame shows the news page of frame 04 for a published item with saved changes, with the panel "Публікація" in place of the save panel of #7, nine states of the panel and four dialogs. This file holds what the frame cannot show. Together they are the brief for the admin part of issue #24.

- Routes: `/admin/news/new` and `/admin/news/[id]`, both roles. Publishing, publishing changes and discarding changes need `Permission.MANAGE_NEWS`; unpublishing needs `Permission.UNPUBLISH_NEWS` (both roles, decision C1). Issue #24.
- Status: **drawn and approved 17 Dec 2026; this spec approved the same day; built the same day** (see "As built").
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md) on the variables and text styles of the file ([../design-tokens.md](../design-tokens.md), "Figma").
- Source of the pattern: the previous project's publication panel as built (`components/admin/ui/publication-form/` of that project): the status badge, one note at a time, the result line, the dates, and the secondary actions under a line. Adapted to this project's colours (the styling decision, J2): copper only on "Зберегти", "Опублікувати" as an outline button, red only on the hover of "Відхилити зміни". There is no "Видалити" in the panel: an item is deleted from the list.

## The panel

From top to bottom, one column 320 wide at 1440:

| Part | Content |
| --- | --- |
| Title row | "Публікація" and the status badge: "Чернетка" or "Опубліковано". A new item has no badge. A published item with saved changes keeps "Опубліковано"; the note says that changes wait |
| Result | after an action: one line on `blush`, `role="status"` ("Зміни опубліковано."); on a version conflict the warning alert of #7 in its place |
| Note | at most one, on `blush`, chosen in this order: uploading → unsaved changes → incomplete → type without a name in every locale → the state's own note (new; saved changes). No note for a draft that can be published and for a published item without changes |
| Actions | "Зберегти" (copper). Under it "Опублікувати" for a draft or "Опублікувати зміни" for a published item (outline). A new item has only "Зберегти" |
| Dates | draft: "Створено", "Збережено"; published: "Вперше опубліковано", "Опубліковано", "Збережено". A date reads `DD.MM.YYYY, HH:MM`; "Створено" and "Збережено" carry the author's e-mail under the date |
| Secondary actions | only for a published item, under a `line` rule: "Відхилити зміни" (icon `undo2`, only with saved changes) and "Зняти з публікації" (icon `eyeOff`, only with `UNPUBLISH_NEWS`) — text buttons |

## States in the frame

1. **Нова — ще не збережена.** No badge; the note "Збережіть, щоб створити чернетку."; only "Зберегти".
2. **Чернетка — можна публікувати.** "Чернетка"; "Зберегти", "Опублікувати"; the created and saved dates.
3. **Чернетка — бракує для публікації.** "Опублікувати" unavailable; the note "Заповніть усі поля, обов'язкові для публікації. Яка мова неповна — показує позначка на її вкладці."
4. **Тип без назви англійською.** "Опублікувати" unavailable; the note "Обраний тип не має назви англійською. Додайте її на сторінці типу або оберіть інший тип."
5. **Є незбережені зміни** (published item). "Опублікувати зміни" unavailable; the note "Збережіть зміни перед публікацією."; both secondary actions.
6. **Вантажиться фото.** "Зберегти" and "Опублікувати зміни" unavailable; the note "Зачекайте, поки завершиться завантаження."
7. **Опубліковано — без змін.** "Опублікувати зміни" unavailable without a note (nothing to publish); only "Зняти з публікації".
8. **Після «Опублікувати зміни».** The result line "Зміни опубліковано."; the published and saved dates move to the moment of the action.
9. **Запис змінився в іншій вкладці.** The conflict alert of #7 ("Запис змінився", "У цій вкладці більше нічого не зберегти.", "Оновити сторінку"); every action unavailable, no note.
10. **Діалог — зняти з публікації.** The warning dialog: the item's title, the consequence, "Скасувати" and "Зняти з публікації".
11. **Діалог — зняти, коли є збережені зміни.** The consequence, then the two choices explained in two lines, each starting with its name in semibold; three buttons: "Зняти й лишити збережені зміни" (primary), "Зняти й лишити опубліковану версію" (outline), "Скасувати".
12. **Діалог — остання опублікована новина.** The title "Зняти з публікації останню новину?"; the warning line before the consequence.
13. **Діалог — відхилити збережені зміни.** The error dialog: "Скасувати" and the destructive "Відхилити зміни".

The main screen (`48:8120`) is state 5 without unsaved changes: "Опубліковано", the note "Опублікуйте зміни, щоб показати їх на сайті.", "Опублікувати зміни" available, both secondary actions.

## Behaviour

- **Опублікувати** (draft): the server checks the item against the publication rules — the title and the text in every enabled locale, a type named in every enabled locale, the date, at least one photo, an English title that gives an address — builds the address from the English title on the first publication and puts the item on the site. A refusal keeps every typed value and shows what is missing at the fields and on the locale tabs. The button is unavailable before the request when the form already shows the reason (states 3, 4, 5, 6).
- **Зберегти** (published item): the changes are saved and wait; the site keeps the published version. Saving back to the published content drops the waiting changes. "Зберегти" stays available without changes, as in #7: the server answers "Немає змін для збереження."
- **Опублікувати зміни**: the saved changes go on the site after the same checks; unavailable without saved changes (state 7) and with unsaved ones (state 5).
- **Відхилити зміни**: opens dialog 13; "Відхилити зміни" there drops the saved changes, and the form shows the published version again.
- **Зняти з публікації**: opens dialog 10, or dialog 11 when there are saved changes. The item leaves the site, keeps its address and becomes a draft. In dialog 11 the editor chooses which version stays as the draft: the saved changes, or the published version (the saved changes are dropped). For the only published item the dialog takes the title and the warning of dialog 12; with saved changes it also keeps the two choices of dialog 11.
- **Unsaved changes in the form when a dialog opens** (not drawn, as in the previous project): the dialog adds one line — the unsaved changes will be lost. See "Copy — proposed".
- **One action at a time**: while an action runs, the other buttons are unavailable and the running one shows its loading state.
- **Version conflict**: any action against an older version is refused with state 9; the typed values stay.
- Publishing, publishing changes and unpublishing revalidate the public news pages and the landing page; saving a published item and discarding changes leave the site as it is.

## Keyboard and screen reader

- The panel is a region named by its title "Публікація".
- Tab order: the form → "Зберегти" → "Опублікувати" / "Опублікувати зміни" → "Відхилити зміни" → "Зняти з публікації". The dates are a description list and take no focus.
- An unavailable action stays focusable (`aria-disabled`) and is described by the note that gives the reason (`aria-describedby`); state 7 describes "Опублікувати зміни" with a visually hidden line, and state 9 every action with the conflict alert.
- The result line is `role="status"`, so it is announced without moving focus.
- The dialogs are the shared `Modal`: `Escape` and "Скасувати" close without a change, and focus returns to the button that opened the dialog. In dialog 11 the two choices are two submit buttons of one form, `name="keptVersion"`.

## Narrow screens

- From 1024 the panel stands to the right of the cards, 320 wide, as the save panel of #7.
- 768 and 375: the panel goes under the cards at full width; the secondary actions stay one under the other.
- The dialogs take the width of the shared `Modal` and never exceed the screen; the buttons wrap (`flex-wrap`), so the three buttons of dialog 11 go one under the other on a narrow screen.

## Copy — proposed

The panel is shared by every publishable entity (the previous project's `Admin.publication`), so its strings move from `Admin.news.panel` to `Admin.publication`; the strings that name news stay under `Admin.news`. Every string drawn in the frame is listed; strings marked *not drawn* come from the previous project's panel.

| Key | Text |
| --- | --- |
| `Admin.publication.title` | Публікація (today `Admin.news.panel.title`) |
| `Admin.publication.actions.save` | Зберегти (today `Admin.form.save`) |
| `Admin.publication.actions.publish` / `.publishChanges` | Опублікувати / Опублікувати зміни |
| `Admin.publication.actions.discardChanges` / `.unpublish` | Відхилити зміни / Зняти з публікації |
| `Admin.publication.actions.unpublishKeepSaved` / `.unpublishKeepPublished` | Зняти й лишити збережені зміни / Зняти й лишити опубліковану версію |
| `Admin.publication.note.new` | Збережіть, щоб створити чернетку. |
| `Admin.publication.note.changed` | Опублікуйте зміни, щоб показати їх на сайті. |
| `Admin.publication.note.unsaved` | Збережіть зміни перед публікацією. |
| `Admin.publication.note.uploading` | Зачекайте, поки завершиться завантаження. (today `Admin.news.panel.uploading`) |
| `Admin.publication.note.incomplete` | Заповніть усі поля, обов'язкові для публікації. Яка мова неповна — показує позначка на її вкладці. |
| `Admin.publication.note.typeIncomplete` (as built) | Обраний тип не має назви англійською. Додайте її на сторінці типу або оберіть інший тип. |
| `Admin.publication.nothingToPublishHint` | Немає збережених змін для публікації. (*not drawn*, visually hidden) |
| `Admin.publication.dates.created` / `.firstPublished` / `.published` / `.saved` | Створено / Вперше опубліковано / Востаннє опубліковано / Востаннє збережено (as built; the frame says "Опубліковано" and "Збережено") |
| `Admin.publication.result.published` / `.changesPublished` / `.changesDiscarded` / `.unpublished` | Опубліковано. / Зміни опубліковано. / Зміни відхилено. / Знято з публікації. (only "Зміни опубліковано." is drawn) |
| `Admin.confirm.unpublishTitle` | Зняти публікацію з сайту? |
| `Admin.confirm.unpublishConsequence` | Публікація зникне з сайту. Її сторінка перестане відкриватися: посилання з пошуку, листів і соцмереж показуватимуть «Сторінку не знайдено», доки її не опублікують знову. У списку вона лишиться чернеткою з тією самою адресою. |
| `Admin.confirm.unpublishChangedTitle` | Зняти з публікації зі збереженими змінами? |
| `Admin.confirm.unpublishChangedText` | Публікація зникне з сайту. Вона також має збережені зміни, яких ще немає на сайті. Оберіть, яка версія лишиться чернеткою. |
| `Admin.confirm.keepSavedConsequence` | `<strong>`Лишити збережені зміни`</strong>` — вони стануть чернеткою; версія, що була на сайті, зникне. |
| `Admin.confirm.keepPublishedConsequence` | `<strong>`Лишити опубліковану версію`</strong>` — чернетка повернеться до того, що було на сайті; збережені зміни зникнуть. |
| `Admin.confirm.discardTitle` | Відхилити збережені зміни? |
| `Admin.confirm.discardConsequence` | Збережені зміни буде видалено, і форма знову покаже опубліковану версію. Це не можна скасувати. |
| `Admin.confirm.discardUnsaved` | Незбережені зміни у формі теж зникнуть. (*not drawn*) |
| `Admin.confirm.unpublishUnsavedTitle` / `.unpublishUnsavedConsequence` | Зняти з публікації з незбереженими змінами? / Незбережені зміни у формі зникнуть. Збережіть їх перед зняттям, якщо вони потрібні. (*not drawn*) |
| `Admin.news.confirm.lastPublishedTitle` | Зняти з публікації останню новину? |
| `Admin.news.confirm.lastPublishedWarning` | Це остання опублікована новина. Доки не опублікуєте іншу, блок «Новини» на головній показуватиме, що новин поки немає. |

The item line of the dialogs reuses `Admin.news.list.deleteEntity` ("Публікація: {title}"); the conflict reuses `Admin.form.conflict.*`; the badge reuses `Admin.table.status.*`. `Admin.news.panel.draft` ("Чернетка · ще не на сайті") is replaced by the badge and goes.

## Components and folders — proposed

In `components/admin/ui/publication-form/`, by the previous project's folder as built:

| Name | Path | What it is |
| --- | --- | --- |
| `PublicationAction` | `publication-action.js` | the enum of the five actions |
| `usePublicationActions` | `use-publication-actions.js` | one action state per action, one current record, the running action, the last result |
| `PublicationPanel` | `publication-panel/publication-panel.jsx` | the panel: title and badge, result, note, actions, dates, secondary actions |
| `PublicationState`, `getPublicationState` | `publication-panel/publication-state.js` | new / draft / published / changed |
| `PublicationBlocker`, `getPublicationBlocker` | `publication-panel/publication-blocker.js` | uploading / unsaved / incomplete / type incomplete |
| `PublicationNote` | `publication-panel/publication-note.jsx` | the one note |
| `PublicationResult` | `publication-panel/publication-result.jsx` | the result line or the conflict alert |
| `PublicationDates` | `publication-panel/publication-dates.jsx` | the two sets of dates |
| `PublicationSecondaryActions` | `publication-panel/publication-secondary-actions.jsx` | "Відхилити зміни", "Зняти з публікації" and their dialogs |
| `UnpublishDialog` | `publication-panel/unpublish-dialog.jsx` | dialogs 10, 11 and 12 |
| `PublicationActionForm` | `publication-panel/publication-action-form.jsx` | a hidden form with the item's `id` and `version` around one action button |

`ConfirmDialog` (`components/admin/ui/confirm-dialog.jsx`) gains choices: several submit buttons with one name, for dialog 11. `StatusBadge` gets a client form for the panel.

## As built

Built on 17 Dec 2026 and checked in the browser with the marketing role: publish, save, publish changes, discard, unpublish with the choice of the published version, and publish again at the same address.

- **Code.** `components/admin/ui/publication-form/` as listed above, with `components/admin/ui/record-dates.jsx` taken out of the save panel for both panels; `ConfirmDialog` gained `choices`; `StatusBadge` reads its strings with `useTranslations`, so it renders in the table and in the panel; the icons `undo2` and `eyeOff` joined the admin icon registry.
- **Form state across actions** (as in the previous project): a refused hidden action form reaches the main form without `initialValue`, so the typed values stay and the errors show at the fields and on the locale tabs; a successful publish, publish changes, discard or unpublish resets the form to the new record; the main form's own save works as in #7.
- **An unavailable action** stays focusable with `aria-disabled` and becomes `type="button"` without a handler, faded with `UNAVAILABLE_ACTION_CLASS` (`components/admin/ui/action-classes.js`); the shared `Button` is left as it is.
- **Dates** use the admin date format of #7 (`DateTimeFormat.DATE`, "17 груд. 2026 р."), not the frame's `DD.MM.YYYY, HH:MM`. The labels say what each date is (the developer's decision, 17 Dec 2026, after the browser check, as the previous project's "First published", "Last published", "Last saved"): "Вперше опубліковано", "Востаннє опубліковано", "Востаннє збережено"; the draft keeps "Створено".
- **Strings as built.** The note on a type without an English name is `Admin.publication.note.typeIncomplete`, with the other notes of the shared panel; "Зберегти" uses `Admin.form.save` / `saving`; the save results are `Admin.publication.result.saved` / `noChanges`.
- **Dialogs.** The texts follow the frame's order: the last-published warning comes before the consequence; with saved changes the choice text replaces the general consequence. The dialog closes when an action is confirmed; the shared `Modal` keeps its content in the page, so the hidden form still submits.
- **Not verified yet:** two tabs, a refused publication with a missing locale, states 3, 4 and 6, the superadmin role, 768 and 375.

## Token usage

| Element | Value | Token in code |
| --- | --- | --- |
| Panel | 320 wide, border `line`, padding and gaps 24 | `lg:w-80`, `border-line`, `p-layout-24`, `gap-layout-24` (as the save panel of #7) |
| Title | `text/panel-title`, `foreground` | `text-panel-title` |
| Badge | `Badge` `neutral` | `BadgeVariant.NEUTRAL` |
| Note, result | `blush`, padding 12 / 16, `text/functional`, `foreground` | `bg-blush px-layout-16 py-layout-12 text-functional` |
| Actions | gap 12; `Button` `primary` / `outline`, `small` | `PRIMARY_ACTION_CLASS` / `OUTLINE_ACTION_CLASS` (`components/admin/ui/action-classes.js`) |
| Dates | gap 8; label `text/functional` `muted`; value `text/functional` `foreground`; e-mail `text/fine` `muted` | `gap-layout-8`, `text-functional text-muted`, `text-fine text-muted` |
| Secondary actions | rule `line` on top, padding-top 16, gap 4; `Button` `text`, `medium`, icon 18 | `border-bs border-line pt-layout-16 gap-layout-4`; hover `text-error` on "Відхилити зміни", `text-primary` on "Зняти з публікації" |
| Dialogs | the `Modal` master, 560 wide in the frame, 512 in code (`max-w-lg`); description `text-functional` `foreground`; tone icon `triangleAlert` (warning) or `circleAlert` (error) | `ConfirmDialog` with `ConfirmDialogTone.WARNING` / `ERROR`; the destructive button `DESTRUCTIVE_ACTION_CLASS` |

## System gaps and overrides

- **Red hover on "Відхилити зміни".** The styling decision (J2) keeps red for an irreversible delete; discarding saved changes is irreversible too, so the exception is widened to it (the developer's decision, 17 Dec 2026, in the design session). The rows of J2 in `docs/architecture/decisions.md` and `admin-design-findings.md` are not updated yet — on the developer's word.
- **No master for the note.** The note and the result line are frames with the `blush` fill. Offered change: a `Note` master. Not made.
- **The choice lines of dialog 11 have a SemiBold override for the lead words**; no text role has a bold variant (the same gap as the editor's bold in spec 04).
- **The dialog text colours.** In the frame the item line uses `text/body` and the texts `text/functional`, both `muted`, as the `Modal` master. The code keeps this project's built `ConfirmDialog`: the whole description in `text-functional` `foreground` (the developer's rule, 17 Dec 2026: where a frame's look differs from this project's code, the code wins).
- **"Зберегти" without changes.** The previous project makes "Зберегти" unavailable on an edited item without changes; the frame and the save panel of #7 keep it available, and the server answers "Немає змін для збереження.". The code of #7 stays (the same rule: the code first).
- **The dialog width.** The frame draws the dialogs 560 wide; the code keeps the shared `Modal` at `max-w-lg` (512), which the delete dialog of the list already uses (the same rule).
- **The `SidebarLink` master, `current=true`, has an opaque `blush` fill.** As in frames 01–08, the instance overrides it with `blush` at 10 % and the 3 px bar.
