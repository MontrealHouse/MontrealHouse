# 01. Accounts — spec

The written half of the Figma frame "01. Облікові записи — список, створення і сторінка запису (#4)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `1:1888`). The frame shows the list, the create form, the record page and the confirmation of a new password (node `6:555`, added 10 Dec 2026); this file says how they behave, which text they use and what the frame leaves out. Together they are the brief for the accounts screen of #4 (S1-04), part 2.

- Routes: `/admin/accounts`, `/admin/accounts/new`, `/admin/accounts/<id>`. Issue #4.
- Status: **drawn and approved 9 Dec 2026; built 9 Dec 2026.** The frame was read again before the code (rule 14) and matched this file; the decisions taken after approval are listed under "Decisions after approval" below.
- Style: the admin components of the section "Components" of the same file. The project has no token layer yet (open question O3): every colour and spacing in the frame is a plain value, not a variable, and the screens are restyled when the token layer arrives. Nothing here is a design decision about tokens.
- Width: designed at 1440, desktop-first. 768 and 375 are described below, not drawn.
- Drafts that are not built live in the frame "01x. Драфти — не будується" (node `1:2299`) under the main frame: the deactivation dialog from the list, kept for the future.

## What an account is

- A sign-in for the admin: an e-mail, a password hash, a role, an active flag, the date of the last sign-in. Two roles exist, `superadmin` and `marketing`, fixed in code and in the database (decision C1); the screen cannot add a role.
- **The screen manages `marketing` accounts only.** Every account created here is `marketing`; the role is shown, never chosen. A `superadmin` is created, and its password reset, only by `pnpm admin:account` on the server — so a captured superadmin session cannot grant superadmin rights through the admin, and the screen needs no "last active superadmin" rule: an action aimed at a superadmin record is refused on the server, whatever the form sent. Decided by the developer on 9 Dec 2026; a second superadmin or a third role is a separate task.
- The password is set on create and reset on the record page; the person cannot change it themselves (no "my password" page — a later task if needed).
- Deactivating ends the person's sessions at once (the sessions are deleted in the same transaction), and the record stays in the list as inactive; reactivating lets the person sign in again with the same password.

## Sidebar

| Group | Links |
| --- | --- |
| (no group) | Огляд (`dashboard`) |
| НОВИНИ | Усі новини (`newspaper`), Нова публікація (`plus`), Типи (`tags`) — **provisional names**: the client has not named the news section and its types yet (decision B1, "Waiting on the client" in `sprint-context.md`); drawn so the shell looks like the finished admin, built by the news issues, not by #4 |
| СИСТЕМА | Облікові записи (`people`) — current on all three routes |

Only `superadmin` sees "Облікові записи" (`Permission.MANAGE_ACCOUNTS` on the link, `components/admin/layout/sidebar/sidebar-groups.js`); `marketing` opening the address gets the forbidden page (403) that part 1 built. The brand line of the sidebar is the text "Адмінпанель ЖК «Монреаль»" (`Admin.shell.brand`): there is no logo of the complex yet. The signed-in block shows the e-mail; the frame fills the component's name slot with the role name "Суперадмін" because the copied `SignedInUser` master has a name line — in code the block renders what part 1 renders.

## List — `/admin/accounts`

| Area | Content |
| --- | --- |
| Page header | "Облікові записи" + "Хто входить до панелі керування і що може робити. Суперадмін керує записами маркетингу; записи суперадмінів змінюються лише на сервері."; link styled as the primary button "Новий обліковий запис" with the `plus` icon → `/admin/accounts/new` |
| Result count | "3 облікові записи" — `role="status"`, re-announced after a create (the list is where a create lands) |
| Table | every account in `createdAt` order; no search, no sort, no pagination — a few rows for years |

### Columns

| Column | Content | Width at 1440 |
| --- | --- | --- |
| E-mail | the record link: the e-mail, semibold, one line, ellipsis when longer than the cell, the full e-mail in `title`; the pencil icon at the end → `/admin/accounts/<id>` | the rest |
| Роль | "Суперадмін" or "Маркетинг" (`Admin.accounts.roles.*`) | 144 |
| Стан | `Badge` success "Активний" or neutral "Вимкнений" | 128 |
| Останній вхід | `lastLoginAt` as "9 груд. 2026, 16:54" (`Intl.DateTimeFormat` for the admin locale, date `medium` + time `short`, the server's time zone); "Ще не входив" in `muted` when null | 240 |

No actions column: everything about one record happens on its page. The superadmin row links to its page too; the page shows no form for it (below).

## Pages

The layout of the admin catalog forms: `BackLink` "Облікові записи", the title, the card on the left, the panel "Обліковий запис" on the right (320 wide).

### Create — `/admin/accounts/new`

| Field | Content |
| --- | --- |
| Електронна пошта | `Input`, required ("Обов'язкове"), `type="email"`, `autoComplete="off"`; trimmed and lower-cased on the server |
| Роль | `Input` in the disabled look, value "Маркетинг", not a form control (the server sets `AdminRole.MARKETING`); helper "Суперадміна створює адміністратор сервера." |
| Пароль для першого входу | `Input`, required, `type="password"`, `autoComplete="new-password"`, helper "Від {passwordMin} до {passwordMax} символів."; never echoed back by the action (`hideFields`) |
| Активний — може входити до панелі керування | `Checkbox`, checked by default |

Card description: "Адреса електронної пошти — це логін. Пароль задається тут і скидається на сторінці запису."

Panel: the note "Після збереження відкриється сторінка нового запису." in the info colour, `Button` primary "Зберегти" (pending: "Збереження…", `aria-busy`). No "Скасувати" in the panel, as in the previous project (the developer's decision, 16 Dec 2026): the back link leaves the page; with unsaved changes the back link, a sidebar link and the logo open the dialog «Піти без збереження?» («Скасувати» stays, «Піти» leaves), and the browser asks before a reload or a close.

On success: redirect to `/admin/accounts/<id>` of the new record, replacing the create form in the history; the list is revalidated.

Refusals, all under their field (Conform, `shouldValidate: 'onBlur'`): an empty or invalid e-mail (`Errors.fields.emailRequired` / `emailInvalid`, shared with the sign-in); an e-mail another account has — Prisma `P2002` → "Обліковий запис з цією адресою вже є." (`Errors.fields.emailTaken`); a password outside 12–128 ("Не менше {passwordMin} символів." / the shared "Не більше {passwordMax} символів."). A form error (`UNAUTHENTICATED`, `FORBIDDEN`, `INTERNAL_SERVER_ERROR`) is the shared `Alert` above the card, typed input kept.

### Record — `/admin/accounts/<id>`

Title "Редагування облікового запису", the e-mail under it. An unknown id → the admin not-found page.

| Field | Content |
| --- | --- |
| Електронна пошта | `Input` disabled, the e-mail; helper "Лише для читання." — the e-mail never changes (it is the sign-in and the audit key) |
| Роль | as on create: "Маркетинг", not a control |
| Скинути пароль | `Input`, optional ("Необов'язкове"), `type="password"`, `autoComplete="new-password"`, empty by default; helper "Введіть новий пароль, щоб скинути старий; порожнє поле нічого не змінює. Від {passwordMin} до {passwordMax} символів." An empty value is normalised to "absent" by the schema (never `""`); a value is validated as on create, hashed, and every session of the account is deleted in the same transaction |
| Активний — може входити до панелі керування | `Checkbox`; description "Зняли й зберегли — людина одразу втрачає вхід; запис лишається в списку як вимкнений." Unchecking and saving deletes the sessions in the same transaction |

Panel: after a save, the status note in the success colour — "Збережено" + "Зміни вже діють." (`role="status"`, replaces the info note); `Button` secondary "Зберегти"; "Створено" and "Останній вхід" (date only for Створено; "Ще не входив" when null). The page stays after Save.

**A page left open while the account changed elsewhere:** the form sends the active flag the page was opened with, and the update action compares it with the database. If they differ — the account was deactivated or reactivated in another tab meanwhile — nothing is written and the form shows "Дані змінилися, поки сторінка була відкрита. Оновіть сторінку й спробуйте ще раз." above the card (`Errors.CONFLICT`, code `CONFLICT`). Without this, a stale tab would quietly reactivate a deactivated account.

**A superadmin record:** the page opens (the row is a link) but renders no form — the title, the e-mail, the role "Суперадмін" and the line "Керується з сервера" (`Admin.accounts.managedByServer`); the update action refuses a superadmin id with the shared `FORBIDDEN` even when the form is forged. Not drawn: a text-only state.

Audit: create → `AdminUser` `CREATE` with `{ email, role }`; update → `UPDATE` with only the changed fields: `isActive: [from, to]`, `password: true` — never the password, never the hash.

## Interaction and accessibility

- Tab order on the list: sidebar links, sign-out, "Новий обліковий запис", the table region (focusable, so the arrow keys scroll it), then the e-mail links top to bottom. The pencil is decorative (`aria-hidden`); the link's name is the e-mail.
- Tab order on a page: sidebar, "Облікові записи" back link, the fields in order, "Зберегти". Every field has a visible label; the helper and the error are tied with `aria-describedby`; `aria-invalid` on a refused field; the first refused field gets focus after a refused submit.
- `Enter` in a field submits; with a value in "Скинути пароль" it opens the confirmation instead, as "Зберегти" does.
- The confirmation is a modal dialog: focus starts on "Скасувати" and stays inside; `Escape`, the close button or a click outside closes it; focus then returns to what opened it.
- A pending save disables nothing: the button shows "Збереження…" with `aria-busy`, the fields keep their values.
- Colour is never the only signal: the status badge carries its word; the saved note carries its text; a refused field has the error text, not only the red border.
- Start/end, for RTL later: the pencil sits at the **end** of the e-mail cell; the back link's chevron is at the **start** and mirrors; the panel is on the **end** side of the body.

## Narrow screens

The admin is designed for the desktop: the table never turns into cards.

- **768:** the sidebar stacks above the content (as the shell does); the table keeps its four columns, and the e-mail and the date never wrap. The page body stacks: the card first, the panel under it at full width.
- **375:** the table keeps its columns and scrolls sideways inside its own region, named after the table and reachable with `Tab`; the page itself never scrolls sideways. Inputs stay at 16 px so iOS Safari does not zoom.

## Copy — proposed

New strings for `messages/uk.json`. `Admin.shell.accounts` ("Облікові записи") and `Admin.form.*` ("Зберегти", "Збереження…", "Обов'язкове поле") exist from part 1.

| Key | Text |
| --- | --- |
| `Admin.accounts.title` / `.description` | Облікові записи / Хто входить до панелі керування і що може робити. Суперадмін керує записами маркетингу; записи суперадмінів змінюються лише на сервері. |
| `Admin.accounts.newAccount` | Новий обліковий запис |
| `Admin.accounts.count` | {count, plural, one {# обліковий запис} few {# облікові записи} other {# облікових записів}} |
| `Admin.accounts.columns.email` / `.role` / `.status` / `.lastLogin` | E-mail / Роль / Стан / Останній вхід |
| `Admin.accounts.roles.superadmin` / `.marketing` | Суперадмін / Маркетинг |
| `Admin.accounts.status.active` / `.inactive` | Активний / Вимкнений |
| `Admin.accounts.neverSignedIn` | Ще не входив |
| `Admin.accounts.managedByServer` | Керується з сервера |
| `Admin.accounts.newTitle` / `.editTitle` / `.back` | Новий обліковий запис / Редагування облікового запису / Облікові записи |
| `Admin.accounts.card.title` | Обліковий запис |
| `Admin.accounts.card.newDescription` | Адреса електронної пошти — це логін. Пароль задається тут і скидається на сторінці запису. |
| `Admin.accounts.card.editDescription` | Адресу змінити не можна. Новий пароль передайте людині особисто: після збереження її сесії закриваються. |
| `Admin.accounts.fields.email` / `.emailReadOnly` | Електронна пошта / Лише для читання. |
| `Admin.accounts.fields.role` / `.roleHint` | Роль / Суперадміна створює адміністратор сервера. |
| `Admin.accounts.fields.firstPassword` / `.firstPasswordHint` | Пароль для першого входу / Від {passwordMin} до {passwordMax} символів. |
| `Admin.accounts.fields.resetPassword` / `.resetPasswordHint` | Скинути пароль / Введіть новий пароль, щоб скинути старий; порожнє поле нічого не змінює. Від {passwordMin} до {passwordMax} символів. |
| `Admin.accounts.fields.isActive` / `.isActiveHint` | Активний — може входити до панелі керування / Зняли й зберегли — людина одразу втрачає вхід; запис лишається в списку як вимкнений. |
| `Admin.accounts.fields.required` / `.optional` | Обов'язкове / Необов'язкове |
| `Admin.accounts.panel.title` / `.newNote` | Обліковий запис / Після збереження відкриється сторінка нового запису. |
| `Admin.accounts.panel.saved` / `.savedNote` | Збережено / Зміни вже діють. |
| `Admin.accounts.panel.created` / `.lastLogin` | Створено / Останній вхід |
| `Errors.fields.emailTaken` | Обліковий запис з цією адресою вже є. |
| `Errors.fields.passwordTooShort` | Не менше {passwordMin} символів. |
| `Admin.accounts.resetDialog.title` / `.entity` | Скинути пароль? / Обліковий запис: {email} |
| `Admin.accounts.resetDialog.text` | Старий пароль перестане діяти, а всі сесії цієї людини закриються одразу. Передайте новий пароль особисто. |
| `Admin.accounts.resetDialog.confirm` | Скинути пароль |
| `Admin.confirm.cancel` / `Admin.shell.closeDialog` | Скасувати / Закрити вікно |
| `Errors.CONFLICT` (shared, changed) | Дані змінилися, поки сторінка була відкрита. Оновіть сторінку й спробуйте ще раз. |
| `Admin.shell.groups.system` | Система (shown in capitals by a class, as the frame draws it) |

The forbidden page says "Зверніться до суперадміна." (`Admin.forbidden.description`), the short role name this screen uses; it said "суперадміністратора" until 9 Dec 2026 (the developer's decision).

## Components and folders

As built on 9 Dec 2026:

- `lib/validation/accounts/{account-field,account-error-key,account-form-schema}.js` — `accountCreateSchema` (e-mail, password, active flag), `accountUpdateSchema` (`id`, active flag, the active flag the page was opened with, optional password); no role field; the e-mail check is `emailSchema` from `lib/validation/email-schemas.js`, shared with the sign-in and `pnpm admin:account`;
- `lib/accounts/queries.js` — `listAccounts`, `getAccount`, `ACCOUNT_SELECT` without `passwordHash`;
- `lib/accounts/{create-account-action,update-account-action}.js` — one Server Action per file, both `requireAdmin(Permission.MANAGE_ACCOUNTS)`; the update action refuses a superadmin record;
- `components/admin/accounts/account-columns.jsx` (the four columns) and `account-form.jsx` (create and record page);
- shared admin blocks in `components/admin/ui/`: `table/data-table.jsx`, `list-page-header.jsx`, `form-page-header.jsx`, `form-section.jsx`, `save-panel.jsx`, `form-error-alert.jsx` (the sign-in form uses it too);
- the field layer in `components/ui/field/` (`field-frame.jsx`, `field-label.jsx`, `field-messages.jsx`), with `components/ui/field-description.js` and `components/ui/use-control-id.js` one level up because `Input` and `Checkbox` use them too, and `components/ui/checkbox/checkbox.jsx`; `Input` and `CheckboxFormField` are built on them;
- `lib/i18n/date-time-format.js` — the named date formats `next-intl` uses; the time zone `Europe/Kyiv` is set in `lib/i18n/request.js`;
- `app/admin/(with-sidebar)/accounts/{page,new/page,[id]/page}.js`;
- the confirmation: `components/ui/modal/{modal.jsx,use-dialog.js}` (the native `<dialog>`, its keyboard and focus), `lib/ui/focus.js` (`getFocusableElements`, `trapFocus`) and `components/admin/ui/confirm-dialog.jsx`.

Not built: a select field, a list component of its own (the page renders `DataTable`), the advisory lock and the "last active superadmin" count of the first plan.

## Decisions after approval

Taken by the developer on 9 Dec 2026, after the frame was approved; the frame is brought in line where it differs.

- **After a create** the action opens the new record's page and replaces the create form in the browser history, so "Back" returns to the list. The frame's state "list after a create" moves to the drafts frame.
- **Requirement labels** follow this file, as text: "Обов'язкове" on the e-mail and the password of the create form, "Необов'язкове" on "Скинути пароль"; none on the role line and none on the read-only e-mail. The frame's "Optional" on the role and "Обов'язкове" on the read-only e-mail are removed.
- **Dates** are what `Intl` gives for Ukrainian — "9 груд. 2026 р., 16:54" and "9 груд. 2026 р." (the frame drops "р.") — in the `Europe/Kyiv` time zone.
- **The sidebar group label** "СИСТЕМА" is rendered above "Облікові записи".
- **The forbidden page** names the role as on this screen: "Зверніться до суперадміна."
- **A new password is confirmed** (10 Dec 2026, after the browser test): when "Скинути пароль" holds a value, "Зберегти" or `Enter` opens "Скинути пароль?" (node `6:555`), and only its "Скинути пароль" saves; an empty field saves at once. Unchecking "Активний" asks nothing: checking it again undoes it. Until the token layer the dialog has no tone colour and no icon.
- **Narrow screens** scroll the table sideways instead of turning it into cards (section "Narrow screens").
- **Until the token layer:** "Новий обліковий запис" and the back link are plain underlined links without icons; the status is a word, not a badge; the save button is the part 1 button, which is disabled while it saves (the fields stay editable).

## System gaps and overrides

Nothing in the shared components changed. Recorded here, for the token-layer task:

- The copied `Input` master is used for the read-only role line (its disabled look); in code it is a plain `<p>` under a label, not an input.
- The `ButtonLink` primary master lost the white colour of the second stroke of its `plus` icon when pasted between files (the stroke was a variable there); overridden to white inside this frame's instance only.
- The `Select` master has no disabled state (noted while the draft used it; the built screen has no select).
- No logo of the complex: the brand is text until the design team provides one (O3).
- The `SignedInUser` master has a name line the project's component does not render.
