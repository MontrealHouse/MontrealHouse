# 07. Sign-in — spec

The written half of the Figma frame "07. Вхід до панелі керування — сторінка входу (#7)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `40:7053`; the page at 1440 `40:7057`, the states `40:7103`). This file holds what the frame cannot show.

- Route: `/admin/login`, outside the sidebar layout; a signed-in visitor is sent on to the page they came from. Issue #7.
- Status: **drawn and approved 17 Dec 2026; built the same day** (commit `0c3807a`).
- Style: the admin look of [../admin-design-findings.md](../admin-design-findings.md) on the file's variables and text styles.
- Layout: **PROPOSED LAYOUT — not from a wireframe.** No design exists for this page (neither the design team's prototype nor an earlier frame). The developer asked on 17 Dec 2026 for a page that matches the site and the admin, with a dark background instead of the white one. The patterns come from this file: the dark surface of the sidebar (`Aside`, frames 01–06), the `Logo` master on dark, the card and fields of the admin forms, the main action of a screen in copper.

## Page

- The whole page is dark (`brown`, the colour of the sidebar). One column, centred on the page, 448 px wide; its content is start-aligned.
- The column: the logo in `blush` (the `Logo` master on dark; a link to the site, as in the sidebar), then the card.
- The card: the page grey (`background`), padding 40, gap 32. The heading "Увійдіть до панелі керування" (`text/card-title-large`, uppercase, as the page titles of the admin); the form: "Електронна пошта", "Пароль" and "Увійти" across the full width (the copper main action, its label centred). The fields are 8 apart: the reserved error line under each field gives the space, so the gap of the form does not add to it (as in the previous project's admin forms, the developer's decision, 17 Dec 2026). "Увійти" stands 49 below the password field (the fields are 52 apart): with less the button looked pressed to a filled error line (the developer's review, 17 Dec 2026).
- **Nothing moves when an error appears** (the developer's decision, 17 Dec 2026, after the first version of this frame showed the wrong-credentials error as an alert that pushed the button down). Every field keeps one line of `text/fine` (≈ 17 px) under it for its error, 4 below the field (the previous project's measure, chosen by the developer on 17 Dec 2026). The form error (wrong credentials, too many attempts, a server failure) stands in the middle of the space between the password field and "Увійти", 16 from each, so it reads as the error of the whole form, not of the password (the developer's decision, 17 Dec 2026). It overlaps the reserved line of "Пароль" in that space: it comes only when both fields passed their checks, so the two never meet, and the password field is not marked invalid by it. An error fills its line: the 8 px copper mark and the text in the text colour (`text/fine`), as the field errors of every admin form. The form error is not an `Alert`.
- No "forgot password" link: accounts are reset by the superadmin (spec 01), and the page names no other route.

## Behaviour

- "Увійти" with an empty field shows the field error under it and sends nothing (state 1).
- A wrong e-mail or password fills the line under "Пароль"; the fields keep their values except the password (state 2).
- Too many attempts from one address or for one account fills the same line with the window in minutes (state 3).
- While the request runs, "Увійти" shows the loading state and the status "Вхід…" is announced (state 4).
- Success opens the page the visitor came from (`next`), or the admin overview.

## States in the frame

1. Empty fields after "Увійти" — both fields in the error state.
2. Wrong e-mail or password — the form error line.
3. Too many attempts — the form error line with the window (15 minutes, `ATTEMPT_WINDOW_MINUTES`).
4. Signing in — the loading state of "Увійти".

## Keyboard and screen reader

- Tab order: the logo link, "Електронна пошта", "Пароль", "Увійти". `Enter` in a field submits.
- The page has one H1, the heading of the card. The field and form error lines are `aria-live="polite"` regions that exist before the error does, so the error is announced when it fills them; "Вхід…" is announced through the existing `role="status"` text.
- Autocomplete: `username` on the e-mail, `current-password` on the password, so a password manager fills them.

## Narrow screens

- 768: the same column, centred.
- 375: the column takes the full width minus the page inset of 16; the card keeps its padding of 40 at 768 and uses 24 at 375; fields stay at 16 px text, so iOS Safari does not zoom.

## Copy — proposed

| Key | Text |
| --- | --- |
| `Admin.login.title` | Увійдіть до панелі керування (changed from "Вхід в адмінку" by the developer's decision, 17 Dec 2026; "адмінка" is colloquial and was replaced in every interface string) |

Existing strings reproduced as they are: `Admin.login.email`, `.password`, `.submit`, `.submitting`; `Errors.fields.emailRequired`, `Errors.fields.passwordRequired`, `Errors.INVALID_CREDENTIALS`, `Errors.RATE_LIMITED`.

## Components and folders — proposed

No new component. `app/admin/login/page.js` and `components/admin/auth/login-form.jsx` change: the dark page, the logo link, the card, the copper "Увійти" instead of the outline button, the gap between fields 16. The form error line is `FieldMessages` (`components/ui/field/field-messages.jsx`) with `isErrorSpaceReserved`, the same piece that draws the field errors, placed in the middle of the space under "Пароль" (`absolute inset-x-0 bottom-layout-8` in a `relative pb-layout-20` wrapper); the sign-in form no longer uses `FormErrorAlert`. The label of "Увійти" is centred (`justify-center` over the button's `justify-between`). The other admin forms keep their alert at the top of the form.

## Token usage

| Element | Value | Token in code |
| --- | --- | --- |
| Page | `brown` | `bg-brown` on the page only, not the `surface-dark` utility: that utility redefines `foreground`, `background` and `line` for everything inside, the card included, and no utility brings the light values back |
| Column width | 448 | `--spacing-admin-sign-in`; the Figma variable `spacing/admin-sign-in` |
| Page padding | 96 top and bottom, 16 at the sides | `layout-96`, `layout-16` |
| Column gap, card gap | 32 | `layout-32` |
| Card padding | 40 | `layout-40` |
| Card | `background` (grey) | `bg-background`: the page sets no surface, so the card and its fields keep the light colours |
| Gap between fields | 8 | `layout-8` |
| Password field → "Увійти" | 49: the reserved line, 20 under the field wrapper, the gap of 8 | `pb-layout-20` on the wrapper of "Пароль" |
| Form error | 16 from the password field and 16 from "Увійти" | `absolute inset-x-0 bottom-layout-8` in the wrapper |
| Field → its error line; label → field | 4; 8 | `mt-layout-4`, `min-h-lh`; `mb-layout-8` (`field-messages.jsx`, `field-frame.jsx`) |

## System gaps and overrides

- **The variable `spacing/admin-sign-in` did not exist in the file.** Added on 17 Dec 2026 at the developer's word (448, collection "Tokens", in step with `app/globals.css`) and bound to the column and the four state cards.
- **The `Alert` master had a minimum height of 80 and a fixed height**, while the code has no minimum since 17 Dec 2026 (the developer's decision, `admin-design-findings.md`). At the developer's word the minimum was removed from the four variants and their height hugs the content; the two alerts of frame 02 grew from 80 to 86, as their two lines and the close button had been clipped.
- **The `Input` master reserved no line for the error**, so the card of state 1 was taller than the others while in code they have one height. Changed at the developer's word on 17 Dec 2026, on all 12 variants: an empty error line of `text/fine` in the states without an error, the field 4 above the error line, the label and the helper 8 from the field (the helper moved into a frame "Helper" with a top padding of 4, its visibility now on that frame). The 45 `Input` instances of frames 01–07 grew by one line; the helper texts were checked on four of them.
- **The empty fields show no placeholder.** The `Input` master has no empty content state; the placeholder text of the instances is a space, so the fields look empty, as in code.
- **The sign-in page keeps no outline "Увійти" any more.** `admin-design-findings.md` records that the page kept its outline button because no frame showed it; this frame proposes the copper main action, as on every other admin screen.
