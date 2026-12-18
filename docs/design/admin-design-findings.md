# Admin design findings

Differences between the admin as designed in the Figma file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`) and the design team's admin prototype, each with the decision taken on it and what the code still has to follow. The rules this file applies are in [README.md](README.md), "Admin screens", and decision J2 in [../architecture/decisions.md](../architecture/decisions.md).

## The admin look from the prototype (#7) — 16 December 2026

**Source and check.** The design team's admin prototype `prototype/v3/admin.html` with `admin.css`, `admin.js` and `news-store.js` in `dobzha/montreal`, commit `1a1450c` (15 Dec 2026), read on 16 Dec 2026 against the Figma file and the admin code on `dev`. The prototype gives the look only; the structure and the logic stay ours ([README.md](README.md), "Admin screens"). Every value below is a token of `app/globals.css`; no new token was added.

**The Figma file before the check.** The component masters were bound to 37 variables of the previous project's library (a blue accent, an ink colour, rounded and pill corners, the Manrope font) and the logo master held that project's logo. The file now has its own variables and text styles (design-tokens.md, "Figma"); the masters and the frames 01–03 were rebound to them and no node refers to the old library any more, so the library can be switched off in the file (Assets → Libraries). The logo master holds the Montreal House logo of `public/icons/sprite.svg#logo`.

| # | Place | Prototype (`admin.css`) | Before (Figma = code) | Decision (16 Dec 2026) |
| --- | --- | --- | --- | --- |
| 1 | Sidebar | `.world-dark`: brown surface, blush text, blush-muted secondary text, blush lines at 26 % | white, brown text | `brown` surface, `blush` text and icons, `blush-muted` group labels, lines `blush/25` in the component |
| 2 | Brand | the logo, 152 px | the text «Адмінпанель ЖК «Монреаль»» | the logo from the site sprite, `blush` |
| 3 | Sidebar link | 44 px; hover and current at fg 8 % and 12 %, a 3 px bar on the start side when current, weight 500 | blush surface, 2 px border | hover and current `blush/10`, current with a 3 px `blush` bar on the start side; weight stays 400 (system gap) |
| 4 | Group label | 12 px, 500, 0.12em, uppercase, muted | the same, brown | `text/label` in `blush-muted` |
| 5 | Form cards and the publication panel | no fill, a hairline on the page grey | white cards | no fill, border `line` |
| 6 | Page title | uppercase, 37 px at 1440, 500 | 30 px, sentence case | `text/card-title-large` (36.9 px), uppercase (the `uppercase` class in code) |
| 7 | Card title | 20 px, 500 | 22 px | `text/panel-title` |
| 8 | The main action of a screen | copper (`.btn-main`), hover brown | brown solid | `primary` with `on-primary` text, hover `foreground`; every other button stays brown. In code through `className`, not a new variant |
| 9 | Input border | brown at 55 % | brown at 25 % | `overlay` (brown 55 %) |
| 10 | Errors | no red: a copper edge and a copper square, the words in the text colour | red `error` tokens | a 3 px copper (`primary`) edge on the start side of the field, an 8 px copper square before the message, the message in `foreground`. Copper text on the grey page would be 4.05 : 1, under the 4.5 : 1 of WCAG 2.2, 1.4.3; the marks alone need 3 : 1 (1.4.11) and have 4.05 : 1 |
| 11 | News type badge | a hairline border, no fill, 12 px, sentence case | grey fill, uppercase | a new `outline` variant of `Badge`: border `line`, no fill, `text/fine` |
| 12 | Cover mark on a photo | copper fill, `on-primary` text | blush | `primary` fill, `on-primary` text |

**Decisions taken after the check** (the prototype has nothing to compare with):

| Place | Decision |
| --- | --- |
| Data tables | white body with border and row lines `line`; the header row `blush` with `text/label` in `foreground`; a hovered row `background`. Tried and refused: a transparent table on the page grey (it merges with the page) |
| Account status badge | "Активний" — `brand` (`blush` fill); "Вимкнений" — `neutral`, now `blush-muted` fill with `text/label`. No green in the admin screens |
| Saved note ("Збережено. Зміни вже діють.") | a `blush` note with `foreground` text instead of the green one |
| Media type badge ("Фото") | no fill, no border, `text/label` in `muted` |
| Read-only values (the e-mail and the role of an account) | text, not a disabled field: the label, the value in `text/functional`, the note in `text/fine` `muted` |
| Disabled field | a white field with the `overlay` border, the whole control at 45 % (`disabled:opacity-45`, as the code already does) |
| Upload box and the outline and icon buttons | white fill (`white`), the upload box with a dashed `overlay` border as `.drop`; the row around them stays transparent on the card |
| Media row header ("Завантажити фото", "Згорнути всі") | the row has no fill |
| Sample texts of the masters | Ukrainian, the interface strings taken from `messages/uk.json` |

**Status: in code (#7, 16 Dec 2026).** The shared admin components follow the rows above and the decisions after them; the public site is unchanged — a shared component the site renders (`Button`, `Input` with `UNDERLINE`, `Checkbox` with `SQUARE`, `SiteLogo`) gets an admin class or keeps its site variant, and no token value changed. Checked in Chrome at 1440 against the frames 01–06; 768 and 375 are part of the manual check of #7.

- **Sizes come from the code, colours, borders, text roles and spacing from Figma** (the developer's decision, 16 Dec 2026). Fields and text buttons are 44 (`ButtonSize.SMALL`), icon buttons 46, the sidebar 256, a sidebar link 44, a badge as high as its text with 8 on the sides. The Figma file was fitted to these sizes the same day: the field of the `Input` and `Select` masters 44, the icon variants of `Button` 46, `SidebarLink` 44, `Badge` padding 0/8, every text button in the frames `small`, the aside 256.
- **Sidebar** (rows 1–4): `surface-dark` on the aside, the logo from the sprite linked to the site, a link with an icon, `foreground/10` on hover and for the current page with a 3 px bar; the signed-in block shows the initial, the role and the e-mail and a square sign-out button, without «Ви увійшли як». It stays in place on scroll from `md`.
- **Page title, card title, cards and panel** (rows 5–7): as in the rows; the main area is `background` with `foreground` text; 32 between the blocks of a page, 48 between a form and its panel, 24 inside a card.
- **Main action** (row 8): copper through a class over `SOLID` (`components/admin/ui/action-classes.js`), not a new `Button` variant.
- **Other buttons:** the outline buttons are white with a `line` border; on hover and focus they stay white and the border turns `primary` (the developer's decision, 16 Dec 2026: a grey fill reads as disabled). The text buttons have no underline. Found after the check (the site's `OUTLINE` and `TEXT` differ from the Figma masters); the `outline` hover of the `Button` and `ButtonLink` masters follows.
- **Focus ring:** copper in the admin's main area (the developer's decision, 16 Dec 2026: the ring in the text colour read as black). The global `:focus-visible` rule takes its colour from `--focus-ring-color` and falls back to the text colour, and `Button` and the peer ring fall back to `foreground` as before, so the public site does not change; the admin's main area sets the variable to `primary`, the sidebar keeps its light ring. The text editor takes the ring on its whole box, the toolbar included, as the search field does.
- **Leaving with unsaved changes:** the save panel has no «Скасувати», as in the previous project. While a form has unsaved changes (a news form also while a photo uploads), the back link, a sidebar link, the logo and the sign-out button open «Піти без збереження?» (the `WARNING` tone; «Скасувати» stays, «Піти» goes on), and the browser asks before a reload or a tab close. Links use `onNavigate` with a shared context (`node_modules/next/dist/docs/app/api-reference/components/link.md`, "Blocking navigation"); a Ctrl or Cmd click opens a new tab without the dialog.
- **Dialogs:** centred, white, `shadow-floating`, padding 32, the title `text/panel-title`, the backdrop `overlay` (brown 55 %, the same colour as the site's dialog, without its blur — the developer's decision, 17 Dec 2026, replacing the neutral black 40 % of 16 Dec); the close button turns its border and cross `primary` on hover. A confirmation has a tone, as in the previous project: `ERROR` (an irreversible deletion) — a `circleAlert` icon on `error-surface` and a red confirm button (`error`, hover `button-destructive-hover`); `WARNING` (resetting a password) — `triangleAlert` on `warning-surface` and the copper confirm; `INFO` — `info` on `blush` and the copper confirm. The red confirm and the red hover of the trash buttons (border and icon `error` on white, the developer's decision, 17 Dec 2026) are the exceptions to «no red» (the developer's decision, 16 Dec 2026; the final confirmation of an irreversible deletion is red at rest in GOV.UK «Warning buttons», Atlassian «Danger», Primer and Carbon — a red shown only on hover reaches no touch user). The `Modal` master has a `toneIcon` slot; the deletion dialogs of the frames 05 and 06 and the password dialog of frame 01 show it.
- **Fields, errors, alert** (rows 9–10): as in the rows; the error alert is a new `Alert` variant `ERROR`. An admin field always keeps one line of `text/fine` under it for its error, 4 below the field, so an error never moves the form (the previous project's measure, the developer's decision, 17 Dec 2026); the label and the helper stay 8 from the field. Fields that stand one under another are 8 apart, since the reserved line already gives the space (the developer's decision, 17 Dec 2026; the previous project does it in its translation fields and catalogue forms); two columns stay 24 apart, and a read-only value keeps 20 under it in place of the error line. The public site shows a field error beside the label instead, so these rules do not reach it. On hover the border of a boxed field — an input, a select, the photo upload box, the text editor — turns `primary`, as on the outline buttons (the developer's decision, 17 Dec 2026: the `muted` hover over the `overlay` border had a contrast of 2.2 : 1 on a 1 px line and was hardly visible); focus keeps the `primary` border and adds the ring. An alert has no minimum height: it is as tall as its text with the 20 px padding (the developer's decision, 17 Dec 2026: an 80 px minimum was too large for one sentence).
- **Badges, cover mark, saved note, read-only values, media type badge, upload box:** as in the rows and the table of decisions.
- **Locale marks:** written — the colour of the tab's text, error — `primary`, missing — `warning`; no green.
- **Data table:** the header row in capitals; the result count `muted` on every list, the accounts list included.
- **The label of a field needed only to publish** reads «Обов'язково для публікації» (the developer's decision, 16 Dec 2026); a draft still saves without it.

**Open:**

- The browser's Back and Forward buttons, and the back gesture on a phone, leave a form with unsaved changes without the dialog. The App Router gives no documented hook for them; `next-navigation-guard` handles them, but npm has only 0.2.0, which supports Next.js 14 and 15 (checked on 16 Dec 2026; 0.3.0 with Next.js 16 is on GitHub only). Revisit when a published version supports Next.js 16 and is checked on the installed one.
- Autosave of a news draft — a separate task.
- Red for an irreversible action, widened (17 Dec 2026, frame 09): discarding the saved changes of a published news item cannot be undone, so «Відхилити зміни» in the publication panel turns `error` on hover and its dialog has the error tone, as the delete dialog does. Unpublishing is reversible and keeps the copper hover.
- The media errors stay red (`error`): the upload error texts, the border of a failed upload, the remove buttons of a photo and the error border of «Завантажити фото». The developer decides later.
- The sign-in page follows frame 07 (approved 17 Dec 2026, spec `admin-screens/07-sign-in.md`): a dark page, the logo, a grey card with the copper «Увійти».

**System gaps** (recorded, not fixed):

- No text role with weight 500 at the body size, so a current sidebar link is not bold as in the prototype.
- No master for a single-select menu: the open Type list of frame 04 is drawn from tokens (white, border `line`, `shadow/floating`, 44 px rows).
- The bold part of the editor's sample paragraph is a SemiBold override over `text/functional`.
- "← Усі новини" above a page title is still the bordered `BackLink` master; the prototype has an underlined text link.
- The `Select` master has no filled error variant: the error state of frame 04 shows the archived value on the placeholder variant.
