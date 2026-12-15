# Public site design findings

## Landing skeleton (#18) — 14 December 2026

- Reference: [prototype V3](https://montreal-kohl.vercel.app/v3/), checked against [design commit `e1706bd`](https://github.com/dobzha/montreal/tree/e1706bd3467d4728bc6e355e38dd66a3da1770cc/prototype/v3). The deployed `index.html`, `style.css` and `site.js` match the files at that commit. The prototype has no design-system catalogue.
- The fourteen anchors, their order and the numbered sections match the issue snapshot. The prototype has one H1 in the hero and thirteen H2s. The issue also calls for an H2 in every section. The prototype's news section has a numbered label and a slider, while the skeleton's acceptance criterion calls for the heading alone.
- The HTML contains 230 `data-en` occurrences, 182 of them inside the fourteen sections. The prototype notes list 233 for the earlier copy pass. The 14 December updates cover the About, Location, Apartments and Parking copy. Flag the map and parking scheme captions, placeholder notes, English map labels and English copyright for client review.
- The prototype reveals non-hero H2s once when their top reaches 88% of the viewport (1100 ms, `expo.out`). Labels use a separate entrance at 90% (900 ms, `power3.out`). The issue specifies one observer for the skeleton, with headings rising behind a mask and paragraphs and tiles fading in. Public motion tokens belong to [#16](https://github.com/MontrealHouse/MontrealHouse/issues/16).
- The Location and Contacts links in V3 both redirect to the Google Maps pin for 81 Antonovycha Street. The page copy and the map labels give 83 Antonovycha Street. The skeleton displays the Location action disabled until the destination is confirmed. [Prototype map link](https://goo.gl/maps/xh7qBLX3bcuVZv1e8)
- The apartment layouts in V3 leave floor and status empty. Their placeholder tooltips have Ukrainian text with no English equivalent in the prototype. The English messages translate those two notes for client review.
- The news skeleton renders the localized H2. Its messages retain the block number, label and slider controls for [#37](https://github.com/MontrealHouse/MontrealHouse/issues/37). The five prototype articles account for 15 of the 182 `data-en` occurrences in the fourteen sections. Their titles, dates and tags belong to the news migration and publication work.

### Skeleton verification — 15 December 2026

- The message files cover 167 interface and copy occurrences from `data-en` across the fourteen sections, all 29 image alternatives from `data-alt-en`, and all 15 accessible labels from `data-label-en`. They also carry the skip link and footer copyright. The English copyright, map and parking-scheme captions, and placeholder notes remain on the client review list.
- Chrome rendered all fourteen anchors in order and scrolled to `#parking` on both locale routes at 375, 768 and 1440 px without horizontal overflow. The page also displayed the content with JavaScript disabled, with reduced motion, and without `IntersectionObserver`.
- The shared reveal used a temporary entry-duration value during browser verification. It revealed offscreen blocks once and restored their static state when reduced motion was enabled. The checked-in styles take their duration from `--transition-duration-enter`. The animation remains dormant until an approved token provides that value.

## Public tokens and buttons (#16) — 14–15 December 2026

- Reference: prototype V3, design commit `e1706bd` (`prototype/v3/style.css`, `dock.css`, `news-post.css`, `index.html`, `news-post.html`, `NOTES.md`); the deployed prototype matches that commit. The prototype has no design-system catalogue: it declares 24 variables and writes every other value inline. The resulting tokens and the table "prototype value → token" are in [design-tokens.md](design-tokens.md).
- Differences from the task's snapshot: six breakpoints, not five (the widget dock switches at 1152); 46 font sizes and 24 `clamp()` formulas, not about 40; about 70 transparent colours, not 30; the spacing step `x` is fluid (`clamp(8px, 1.05vw, 16px)`), which the px rule for spacing does not allow; the focus ring is global, so it reaches the admin; both layouts import one stylesheet, so the font and the ring cannot be public-only without extra code.

### Decisions (the developer, 14–15 December 2026)

- Section colours are four roles (background, foreground, muted, line, plus a stronger line for controls), redefined by `surface-blush`, `surface-dark` and `surface-primary`; the prototype's word "world" is not used.
- Spacing is fixed px on breakpoints. The step `x` has three levels, 8 / 12 / 16 px from 0 / 1024 / 1280; the fixed off-grid values 6, 10, 14, 18, 26 px are tied to the step levels; rare multiples are rounded to the ten main ones (0.5 … 8). One spacing scale, `layout-*`.
- Tailwind's default breakpoints, no custom ones: the dock switches at `lg`; the header button at 1800 px is left to the header task.
- Text: fixed roles for small text in even pixels (13 → 14, 17 → 18, 11 → 12, 15 → 16); fluid roles for headings in one form, `clamp()` between the anchors 768 and 1600 px, with the minimum and maximum rounded to multiples of 4 and no rounding in between; thirteen fluid roles grouped by the type of element, not by the prototype's 24 formulas. No phone-only overrides; the button has a small size (12 px, 44 px high) for tight places. Letter spacing: 0.08em for buttons, 0.1em for labels.
- Colours: the palette by name plus the roles `primary` and `on-primary`; one muted shade on dark, `#D8C2C1`; five transparent tokens (`line` 25 %, `line-strong` 40 %, three overlays 45 / 55 / 80 %), everything else in the component on a grid of 5; secondary text by colour, never by opacity; the disabled state 45 % for the site and the admin.
- Motion: `control` 300 ms (the admin's 200 ms raised to it), `spatial` 500 ms, `enter` 1100 ms, `reveal` 800 ms; easing `smooth` (kept, the prototype's `--ease` is visually the same) and `sweep`.
- Spacing roles: page padding, grid gap, section padding, section heading, label → heading, heading → text, button inline padding (symmetric instead of 20 / 18 px), header height 58 / 60 / 68 px (from 768 and 1024).
- The square button stays 46 × 46 px as in the prototype.
- The news article text is fluid, 18 → 20 px.
- The focus ring: one global ring for the site and the admin, 1 px of the text colour at 4 px.
- The admin moves onto the site's tokens (decision J2, 15 December): brown text, mauve secondary text, copper accents, square corners, the site's buttons and font; status colours stay. The admin's article editor shows the news text with the site's roles: `text-article`, a heading 2 as `text-h3`, a heading 3 as `text-panel-title` — to be checked on screen.
- The font: Inter Tight from the Google Fonts repository, cut to the weights 300–600 and the Latin and Cyrillic subsets, served by `next/font/local`.
- `Section` has three spacing variants: `regular`, `media` (no top padding; the page padding at the sides and the bottom from 768 px, none on phones, so the photograph runs edge to edge there — the advantages and the panorama, as in the prototype; the text and the cards over the photograph keep the page padding inside the section) and `none` (the hero). The apartments section (6x bottom) and the terms section on phones (64 px top) take `regular`.

### Deliberate deviations from the prototype

- The apartments section ends with the regular section padding, not 6x; the terms section on phones starts with 56 px, not 64 px. The apartments task checks on screen that the call-to-action tile does not press against the section's end.
- On phones a fluid role keeps its minimum: the section heading is 32 px where the prototype shows 28.8 px at 320 px wide. Headings with long words are checked at 320 px.
- The lines in a blush section are 25 % (the prototype has 26 %); the hairlines of 14–26 % are one `line` token.
- Button variants are named by their look: `SOLID`, `OUTLINE`, `LIGHT`, `TEXT`, `ICON`, `ICON_LIGHT` (the prototype’s `.btn-solid`, `.btn-line`, `.btn-invert`, `.text-link`, `.square-btn`, `.square-btn-light`). The arrow also moves on keyboard focus, not only on hover; the focus ring of a button takes the section’s text colour, so it stays visible on a filled outline button. The admin uses the same buttons.

### Button states — checked 15 December 2026

Every variant on the four section surfaces, at rest, hovered, focused from the keyboard and disabled, in Chrome at 1482 px on a local page that is not committed.

| Variant | Rest (light / dark / primary section) | Hover and keyboard focus | Disabled |
| --- | --- | --- | --- |
| `SOLID` | brown with grey text / blush with brown text / on-primary with copper text; 52 px high, 14 px uppercase | the section background slides in from the left (500 ms), the text takes the section's text colour, the arrow moves 3 px up and right | 45 % opacity, default cursor, no fill |
| `OUTLINE` | a 1 px border and text in the section's text colour | the section's text colour slides in, the text takes the background colour | 45 %, no fill |
| `LIGHT` | a blush plate with brown text on every section | brown slides in, the text turns blush | 45 %, no fill |
| `TEXT` | uppercase text with a 1 px underline in the text colour | the underline retracts to the right, the arrow moves | 45 %, no animation (fixed during the check: the disabled text button had no state) |
| `ICON` | 46 × 46, a border in the section's `line` colour | fills with the section's text colour, the icon takes the background colour | 45 %, no fill |
| `ICON_LIGHT` | 46 × 46, blush border at 45 %, blush icon — for photographs and dark sections; invisible on a light section by design | fills blush, the icon turns brown | 45 %, no fill |

- The focus ring of every variant is the section's text colour, 1 px at 4 px, visible on all four surfaces (measured after the 300 ms colour transition; the ring fades in with it).
- The small size (`ButtonSize.SMALL`) is 44 px high with 12 px text.
- With reduced motion the fill appears at once and the arrow does not move.
- `LinkButton` renders the same classes: an anchor as `<a>`, an external address with `target="_blank"` and `rel="noopener"`.

### Open: "A React form was unexpectedly submitted" — 15 December 2026

- Seen once by the developer in the admin, signed in as the marketing account, after pressing Save (the second screenshot of the session shows `/admin/news/new` with four photographs). The message is React's: the browser submitted a form on its own, which happens when no handler stopped the submit event (a manual `form.submit()`, a `stopPropagation()` in a submit handler, or a submit event that never reached React).
- Not reproduced: Save on an empty news form works; the password-reset dialog on `/admin/accounts/<id>` (the only modal in the admin) submits correctly after "Reset password" — the submit event is stopped by the form's handlers, the server action runs, the panel shows "Saved".
- Not checked: Save on the news form with photographs, because it needs an upload to the development Cloudinary account.
- Nothing in this branch touched the form submission code (`use-app-form.js`, `account-form.jsx`, `news-form.jsx`); only the buttons' look changed, their `type` did not.
- Next time it appears: note the page, what was pressed, and whether photographs were in the form; then reproduce with the submit-event log and fix in a task of its own.

## Callback form (#17) — 15 December 2026

- Reference: design commit `1a1450c` (`prototype/v3/index.html` 581–614, `style.css` 604–635 and 699–715, `site.js` 565–628, `NOTES.md`). The form is unchanged since `e1706bd`, the commit read for #16; the newer commits add the admin news prototype and a footer link only.
- Differences from the issue snapshot: the prototype stores the interest as `flat` and `parking`, the code as `APARTMENT` and `PARKING`; the prototype has a demo note under the button, which is not carried over; the issue wireframe drew a phone placeholder, the prototype has none.

### Decisions (the developer, 15 December 2026)

- A field error stands in the label row after « · », as in the prototype. The consent error is text too; the prototype only underlines the consent label. The admin keeps its errors under the field.
- Errors use the section's text colour, as the prototype's `currentColor` does; the error red cannot be read on the primary colour.
- The fields are checked after submit, as in the prototype, not on leaving a field; each error clears while its field is corrected.
- Chips use `text-functional` (14 px, weight 400) instead of `text-button`; the prototype has 13 px.
- Gaps: the consent box and its label `gap-layout-12` (the prototype's 10 px has no token); the thank-you block `gap-layout-12 lg:gap-layout-18 xl:gap-layout-24` (1.5 steps); the thank-you text at most 30ch.
- The phone field has no placeholder: the prototype has none, and the form accepts numbers of other countries.
- The contacts section takes the primary surface in this task, to compare the form with the prototype; its two-column layout and the drawn frame stay with the contacts section task.
- The parking button selects «Паркомісце» each time it opens the form; the other buttons leave the choice alone, as in the prototype.

### Deliberate deviations from the prototype

- The underline field has no focus ring; the line shows the focus, as the prototype's `outline: none`. The field draws both of its lines itself, as two backgrounds. A focus line on the wrapper over the field's border was rounded differently from the border at 125 % scale and looked twice as thick after the animation.
- The consent box is a separate element, not `::after` on the `<input>`.
- The keyboard ring of a chip and of the consent box uses the section's text colour, so it stays visible on a selected chip.
- Field labels use the label role (0.1em letter spacing, weight 500) and the field text 18 px, as decided for #16; the prototype has 0.06em, weight 400 and 17 px.

### Texts that are ours, not the client's

- «Надсилаємо заявку» / «Sending your request» for screen readers, «підтвердьте згоду», «оберіть варіант зі списку», «не більше 120 символів», and the English field errors other than «required» and «check the number». To confirm with the client.

### Checked — 15 December 2026

- Chrome, production build, on the primary surface: the form at rest, in focus and with errors; at 125 % scale the line takes one device pixel at rest, during and after the focus animation, as in the prototype; no horizontal scroll at 375, 768 and 1440 px; keyboard; reduced motion.
