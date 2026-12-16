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

**Status: designed in Figma, not in code yet.** The admin code still has the white sidebar, brown main actions, red errors, filled grey badges and white form cards. What the code has to follow, for the task that restyles the shared admin components:

- the sidebar and its link (rows 1–4), with the logo from the sprite;
- the page title and the card title (rows 6–7) and the transparent form cards and panel (row 5);
- the main action in copper on every screen (row 8);
- the input border, the field error marks and the error alert without red (rows 9–10);
- the `Badge` variants: `neutral` filled `blush-muted`, a new `outline`, the account status on `brand` (row 11 and the status badge);
- the cover mark (row 12), the media type badge, the saved note;
- the data table header and rows;
- the read-only account values as text.

**System gaps** (recorded, not fixed):

- No text role with weight 500 at the body size, so a current sidebar link is not bold as in the prototype.
- No master for a single-select menu: the open Type list of frame 04 is drawn from tokens (white, border `line`, `shadow/floating`, 44 px rows).
- The bold part of the editor's sample paragraph is a SemiBold override over `text/functional`.
- "← Усі новини" above a page title is still the bordered `BackLink` master; the prototype has an underlined text link.
- The `Select` master has no filled error variant: the error state of frame 04 shows the archived value on the placeholder variant.
