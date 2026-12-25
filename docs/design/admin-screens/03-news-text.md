# 03. News text — spec

The written half of the Figma frame "03. Нова публікація — поле «Текст» (#13)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `9:5312`). The frame shows the look: the page at 1440 with the "Text" field filled on the UA tab, and seven states under it. This file holds only what the frame cannot show: the document model, behaviour, the keyboard, narrow screens, the strings, the tokens and the differences from the frame. Together they are the brief for issue #13 (S2-02).

- Route: `/admin/news/new`, for both roles (`Permission.MANAGE_NEWS`). Issue #13.
- Status: **drawn and approved 12 Dec 2026.** Rule 14 does not apply: the frame is ours and there is nothing deployed to compare with (`docs/design/README.md`, "Admin screens"). Drawn by [../admin-design-prompt.md](../admin-design-prompt.md) without the brief gate, at the developer's word: the block repeats the previous project's editor.
- Style: the masters `RichTextEditor`, `ToolbarButton`, `Input`, `Button` and `Tooltip` of the section "Components" of the same file, with the tokens decided under "Token usage".
- Scope: the "Text" field per locale in the content card, the editor's toolbar and link field, the save that checks without a database. Not here: the look of the text on the public site, the rest of the news form, the database write (#7).

## Source check

The formatting set was checked against the news on the current site before it was decided (12 Dec 2026). All ten Ukrainian news pages of `montreal.ua/sitemap.xml` (`/news/info/…`) were read:

| Markup | News items, of 10 | How |
| --- | --- | --- |
| `<p>` | 10 | 3–11 paragraphs, 44–233 words |
| `<strong>` | 6 | the complex's name, a bold paragraph used as a subheading in the construction reports, a footnote asterisk, a phone number |
| `<ul><li>` | 2 | lists of 2 and 4 items |
| `<a>` | 3 | `tel:` in three, `https://` in one |
| `<span style="color:…">` | 1 | a coloured phone number, an editor artefact |

No `h2`–`h6`, `ol`, `blockquote`, italic, image, video or table. No gallery on a news page. The texts contain `&nbsp;` and `&ndash;`, a matter for the canonical form at the migration. The developer chose the previous project's full set rather than only what the current site uses.

## The document

- **Blocks:** paragraph; heading, level 2 or 3; list, bulleted or numbered; quote, one paragraph with an optional attribution line.
- **Text nodes:** `{ text, bold?, href? }`. No italic, underline or strike; no image or video inside the text.
- **Links:** `https://…`, or a site path starting with `/` without a language prefix. Anything else is refused. `tel:` is not allowed now; it is reconsidered with the news migration, where three current news items use one.
- **Canonical form:** edges trimmed, neighbouring nodes with the same marks joined, empty paragraphs, headings, list items, lists and quotes dropped. One content has one stored shape.
- One zod schema in `lib/validation/rich-text/` defines it. It validates on save and again in the public renderer.

## Behaviour

- **Toolbar:** bold, link | heading 2, heading 3 | bulleted list, numbered list, quote, in three groups divided by a line. A pressed button shows the format at the cursor (`aria-pressed`). Every button has a tooltip on hover and focus.
- **Link:** unavailable (`aria-disabled`) until text is selected or the cursor is on a link. It opens a small field under the button (`popover="auto"`, `role="dialog"`). `Enter` or "Застосувати" sets the link on the selected text; `Escape` closes the field and returns focus to "Посилання". "Прибрати посилання" appears only on an existing link. A refused address keeps the field open with the error under it and is not inserted.
- **Quote:** `Enter` in the quote text moves to the attribution; `Enter` in the attribution leaves the quote. An empty attribution shows its placeholder and is not stored. A quote with an attribution and no text shows the hint and disappears after "Зберегти".
- **Lists:** a list item holds one paragraph; a numbered list starts at 1.
- **Locale tab mark:** "Текст" is required to publish, so a tab with an empty text carries the "incomplete" dot, as an empty title does. A draft saves without it.

## Save without a database

As for the title and the media (spec 02):

1. The editor writes our document into a hidden field of the form on every change.
2. "Зберегти" locks the whole form, the editor included (`inert`): `fieldset disabled` does not lock a `contenteditable` element.
3. The server validates the document and returns it in the canonical form. A hidden value that is not a document is refused under the field.
4. The form is reset to the returned values; the editor is rebuilt from the canonical document through the form library's key of the locale row. While the user types, that key does not change and the cursor stays.
5. The panel shows the checked note until the next edit.

## Keyboard and screen reader

- The toolbar is one tab stop (WAI-ARIA Toolbar pattern): `←` `→` move between buttons, `Home` and `End` to the first and last; `Tab` leaves the toolbar for the text. The toolbar is `role="toolbar"`, named "Форматування".
- The text area is named by its label ("Текст") through `aria-labelledby`, has `aria-multiline="true"`, `lang` of its tab, and `aria-describedby` for the helper and the error; `aria-invalid` when refused.
- The placeholder is shown only for one empty paragraph and is `aria-hidden`; the field still has its visible label.
- Start/end: the toolbar groups run from the start; the link field opens under its button at the start edge. No right-to-left code (decision E1).

## Narrow screens

- **768:** the card takes the full width of the column; the toolbar stays on one line.
- **375:** the toolbar wraps onto a second line; the link field is never wider than the screen minus 24 px. The text stays at 14 px inside the editor; the address field of the link stays at 16 px, so iOS does not zoom.

The widths are checked in the browser after the token task, as for frames 01 and 02.

## Copy — proposed

New strings for `messages/uk.json`; `Admin.form.requiredToPublish` exists. `messages/en.json` gets none: the admin is Ukrainian only.

| Key | Text |
| --- | --- |
| `Admin.news.form.fields.body` | Текст |
| `Admin.news.form.fields.bodyHelper` | Лише заголовки, списки, цитати й посилання. Інше форматування під час вставлення прибирається. |
| `Admin.richTextEditor.placeholder` | Напишіть текст публікації. Заголовки, списки, цитати й посилання — на панелі вгорі. |
| `Admin.richTextEditor.toolbarLabel` | Форматування |
| `Admin.richTextEditor.toolbar.bold` / `.link` | Жирний / Посилання |
| `Admin.richTextEditor.toolbar.heading2` / `.heading3` | Заголовок 2 / Заголовок 3 |
| `Admin.richTextEditor.toolbar.bulletList` / `.orderedList` / `.quote` | Маркований список / Нумерований список / Цитата |
| `Admin.richTextEditor.link.label` / `.helper` | Посилання / https:// або адреса сайту, що починається з / |
| `Admin.richTextEditor.link.apply` / `.remove` | Застосувати / Прибрати посилання |
| `Admin.richTextEditor.link.invalid` | Вкажіть посилання, що починається з https:// або /. |
| `Admin.richTextEditor.link.languagePrefix` | Приберіть мовну частину адреси: сайт сам додасть мову читача. |
| `Admin.richTextEditor.quote.attributionPlaceholder` | Хто сказав (необов'язково) |
| `Admin.richTextEditor.quote.emptyHint` | У цитаті немає тексту: при збереженні її буде прибрано |
| `Errors.fields.bodyInvalid` | Текст не вдалося прочитати. Оновіть сторінку й спробуйте ще раз. |
| `Errors.fields.bodyRequiredToPublish` | Напишіть текст, щоб опублікувати. |

The last one is read only by the tab mark until publishing exists.

## Components and folders — proposed

- `components/admin/ui/rich-text-editor/`: `rich-text-editor.jsx`, `rich-text-body-field.jsx`, `editor-toolbar.jsx`, `toolbar-button.jsx`, `link-field.jsx`, `editor-extensions.js`, `quote-attribution.js`, `to-editor-document.js`, `from-editor-document.js`, `editor-node-type.js`, `editor-mark-type.js`, `rich-text-editor.module.css`. The only folder that imports `@tiptap/*`.
- `components/ui/rich-text/`: `rich-text-blocks.jsx`, `rich-text-inline.jsx` — the public renderer; not in `dev`, arrives with the publication task (#24).
- `lib/validation/rich-text/`: `rich-text-block-type.js`, `rich-text-heading-level.js`, `rich-text-href-error-key.js`, `rich-text-href-policy.js`, `rich-text-body-schemas.js`.
- `lib/ui/popover.js`; `lib/news/news-form-values.js`.

## Token usage

| Element | Value in the frame | Token in code |
| --- | --- | --- |
| Editor box | white, border line, radius 8 | `bg-white`, `border-line`, `rounded-8` |
| Toolbar | padding 8, gap 4, bottom border line | `p-brand-8`, `gap-brand-4`, `border-line` |
| Toolbar button | 36 × 36, radius 8, icon 18; hover paper, pressed brand-light | `size-layout-36`, `rounded-8`, `IconSize.SIZE_18`, `bg-paper`, `bg-brand-light` |
| Toolbar divider | 1 × 20, line | `w-px`, `h-icon-20`, `bg-line` |
| Text area | padding 20 | `p-layout-20` — **new**, `--spacing-layout-20: 20px` |
| Text area, empty | minimum height 200 | `min-h-admin-editor` — **new**, `--spacing-admin-editor: 200px` |
| Paragraph, list item, placeholder | 14 / 20 / 400 | `text-admin-body` |
| Heading 2 | 18 / 1.3 / 600 | `var(--text-h3)` — **new** role, 1.125rem / 1.3 / 600 |
| Heading 3, quote text | 16 / 1.45 / 500 | `var(--text-control)` — **new** role, 1rem / 1.45 / 500 |
| Attribution | 14 / 20 / 600, muted | `var(--text-functional)`, `var(--color-muted)` |
| Quote rule | 3 px blue at the start | `border-inline-start: 3px solid var(--color-blue)` in the CSS module, a value bound to geometry |
| Link in the text | blue, underlined | `var(--color-blue)` |
| Link field | width 420, padding 12, gap 12, radius 12, shadow floating | `w-admin-link-field` — **new**, `--spacing-admin-link-field: 420px`; `p-brand-12`, `gap-brand-12`, `rounded-12`, `shadow-floating` |
| Locked while saving | paper, muted text | `inert:bg-paper`, `inert:text-muted` |

Every new token goes into `app/globals.css`, `lib/cn.js` and `design-tokens.md`. The text roles are Tailwind classes, not CSS module properties (see "As fixed (#39)").

## Decisions after approval

Taken by the developer on 12 Dec 2026:

- The helper line under the field is added (`Admin.news.form.fields.bodyHelper`); the plan did not have it.
- The six token decisions in the table above: the padding and the link field width as in the previous project, the minimum height as in the frame (the previous project's code had 240 px, its own frame 200 px), the two text roles as in the previous project, the quote rule as a value in the module.
- **Focus on the toolbar buttons is the browser's default for now**, like every other control of the admin. The frame draws a 3 px blue ring inside the button; it comes with the global focus ring of the token task.

## System gaps and overrides

- The masters were copied from the previous project: their sample texts are English and name that product. Every text on the instances is overridden.
- The master `RichTextEditor` has no state for an empty quote, an attribution placeholder or the empty-quote hint. The state "Цитата без тексту" is built from a copy of the master's layers (no instance was detached).
- The master has no locked state. "Збереження — форма заблокована" overrides the box and toolbar fills to paper and the content texts to muted on its own instance.
- Frame 02 still shows the back link "Усі новини", three links in the news group and the label "Зображення", although the decisions after its approval changed them. The copy of the page in frame 03 shows the built state: "Огляд", one link "Нова публікація", "Фото". Frame 02 itself is not edited.
- The project has no global focus ring yet (`code-conventions.md` asks for one); see "Decisions after approval".
- The locale code in the copied locale tabs uses `#4c545f`, the token `--color-filter-chip-text` (muted 68 % over ink).

## As fixed (#39)

The review findings of the editor, fixed after the editor was merged. The look does not change.

- **Text roles.** The CSS module sets no text property. TipTap renders `h2` and `h3`, so the text area selects them with `[&_h2]:text-h3` and `[&_h3]:text-panel-title`; a quote reads `text-article` from the text area. The attribution node renders with `text-functional`, and the empty-quote hint decoration carries `after:text-fine`. The module keeps the layout, the lists, the quote rule, the colours and the pseudo-element content.
- **Unavailable buttons.** Every toolbar button is available only where its command can run (`editor.can()`): "Жирний" and "Посилання" are unavailable in the attribution; "Цитата" is unavailable on two paragraphs, a heading or a list item, and its tooltip then reads "Цитата: лише з одного абзацу тексту". An unavailable button has `aria-disabled` and does nothing.
- **The link button** has one role: `aria-haspopup` and `aria-expanded`, without `aria-pressed`. A pressed format and the cursor on a link both show through `data-active`.
- **Backspace** at the start of an empty block after a quote removes the block; in a block with text it moves the cursor to the attribution, as before.
- **The link field** closes on `resize` and when an element that contains its button scrolls, through the same function as the select (`lib/ui/popover.js`). A resize does not close it while focus is inside the field, so a phone keyboard that resizes the window does not close it; a scroll that moves its button still does. Its width is limited by the same gap the position uses.
- **Length.** On save and on publish, the text of one language holds at most 100 000 characters, attributions included, and one attribution at most 200. Stored texts are shown as before.
