# 02. News media — spec

The written half of the Figma frame "02. Нова публікація — картки «Медіа» і «Зміст» (#5)" in the file "MontrealHouse Admin Panel" (file key `bs0a6atytBSxYsQLIHSq25`, page "Page 1", node `7:3524`). The frame shows the look: the page at 1440 with four photos and seven states. This file holds only what the frame cannot show: behaviour, the save without a database, the keyboard, narrow screens, the strings and the differences from the frame. Together they are the brief for issue #5 (S1-05).

- Route: `/admin/news/new`, for both roles (`Permission.MANAGE_NEWS`). Issue #5.
- Status: **drawn and approved 10 Dec 2026; built 11 Dec 2026** (see "As built"). Rule 14 does not apply: the frame is ours and there is nothing deployed to compare with (`docs/design/README.md`, "Admin screens").
- Style: the admin components of the section "Components" of the same file, with the tokens of that file (the token layer, decision J2; see "As built").
- Scope: the media card and the content card with the title only. Not here: video, the media library, the other fields of a news item, saving to the database, the news list (Sprint 2; the news schema is issue #7).

## The model

- **One ordered list of photos; the first photo is the cover** (the news model, decision B1). There is no separate cover field: the editor changes the cover by moving a photo.
- Up to 25 photos; JPG, PNG or WebP, up to 10 MB each. The screen says "фото", never "зображення".
- A photo is a Cloudinary pointer in the folder `news` and an alt text per locale. The browser uploads the file straight to Cloudinary with a signature from `POST /admin/api/cloudinary/sign`; the server never receives the file.
- **Alt text is optional.** On save the server fills an empty alt text with the title in the same locale; an alt text equal to the previously saved title follows a renamed title; a typed text stays; with no title the alt text stays empty. Until the schema there is no saved title, so only the first and the last rule apply.

## Media card — behaviour

- **Choosing files.** The browser checks the type, the size, the name (a name already in the list is skipped) and the free places (the first files chosen fill them). Every accepted file gets its own row at the end and uploads at once, several at the same time. The skipped files are named in one warning above the list, one paragraph per reason; it closes with its cross and is replaced by the next choice.
- **The counter** counts every row, an uploading one too. At 25 the upload button is disabled and the "full" line is shown.
- **Upload row:** progress with "Скасувати завантаження", which aborts the request and removes the row. **Failed row:** the reason (`role="alert"`) — the upload failure, or "Увійдіть, щоб продовжити." when the signature request answers 401; "Повторити" uploads the same file again. A reply from Cloudinary is never shown as text.
- **Open and closed rows.** A photo uploaded during this visit opens expanded; rows present when the page opens are collapsed (none until the schema). "Згорнути всі / Розгорнути всі" appears from two rows. Opening a row moves nothing in its name line.
- **Order.** Drag by the handle (the browser's drag and drop; `Escape` cancels; a drop on itself changes nothing) or choose "Позиція" — the way from the keyboard and on touch screens, where the handle is hidden. After a move `role="status"` says "Переміщено на позицію {position} з {count}."; "Обкладинка" follows the first place.
- **Replacing a photo.** The button under the thumbnail of an expanded row uploads a new file into the same row: the position and the alt texts stay, only the pointer changes. During the upload "Позиція", the trash, the chevron and the alt fields are disabled. Until the next save the line under the name says "Фото змінено — перевірте alt-текст." instead of the dimensions. A failed replacement keeps the previous photo and shows the failure in that line, with a button to dismiss it.

## Content card — behaviour

The locale tabs come from the locale registry, in its order. The Ukrainian "Заголовок" (the default locale of the registry) is required to save even a draft: "Обов'язкове поле", and an empty one refuses the save with "Введіть заголовок цією мовою." under it (the developer's decision, 17 Dec 2026, as in the previous project; until then a draft saved without any title). Another locale's "Заголовок" is "Обов'язково для публікації": the draft saves without it, but a text in that locale without its title is refused with "Додайте заголовок, щоб зберегти текст цією мовою." A tab with an empty title carries a warning dot and the name "{locale}: не заповнено"; after a refused save a tab with an error carries a warning triangle and "{locale}: є помилки".

## Save without a database

The news schema does not exist yet, so "Зберегти" checks everything and writes nothing:

1. The server validates the form. A refusal shows under its field or row.
2. It fills the empty alt texts with the title of the same locale.
3. It returns the values; the form is drawn again from them, so the filled alt texts are visible.
4. The panel says "Перевірено, помилок немає. Запис у базу з'явиться зі схемою новин." (`role="status"`).

The server refuses: a pointer outside the folder `news` or not shaped like a Cloudinary pointer; the same `publicId` twice (under the second row); more than 25 photos; an alt text over 250 characters; a title over 200. "Зберегти" is disabled while any file uploads, a replacement included. The unsaved-changes warning comes with the rest of the news form in Sprint 2.

## Keyboard and screen reader

- Tab order in a collapsed row: "Позиція", the trash, the chevron. In an expanded row: "Завантажити нове фото", "Позиція", the trash, the chevron, "Alt-текст · UA", "Alt-текст · EN". The handle is not focusable.
- Icon-only buttons are named with the file name and show a tooltip on hover and focus.
- The alt status of a collapsed row is read as a sentence: "Alt-текст: UA і EN написано", "Alt-текст: UA написано; EN бракує".
- The locale tabs are a `tablist` named "Мова змісту"; `←` and `→` move between them.
- "Позиція" is our own listbox: arrows, `Home`/`End`, `Escape`, `Enter`/`Space`, a click outside closes.
- Start/end, for RTL later: the handle at the **start** of a row, the badge and the actions at the **end**; the panel on the **end** side.

## Narrow screens

- **768:** the sidebar stacks above the content; the cards come first, the panel under them at full width.
- **375:** in a photo row the thumbnail sits above the texts; "Позиція", the trash and the chevron go in one row under the name. The alt fields take the full width; inputs stay at 16 px. The page never scrolls sideways.

The widths are checked in the browser after the token layer, as for frame 01.

## Copy — proposed

New strings for `messages/uk.json`; `Admin.form.save`, `.saving` and `Errors.UNAUTHENTICATED` exist. The messages keep the straight `'` of the existing file (the frame writes `’`). `messages/en.json` gets none: the admin is Ukrainian only.

| Key | Text |
| --- | --- |
| `Admin.shell.groups.news` / `Admin.shell.newNews` | Новини / Нова публікація |
| `Admin.news.newTitle` / `.back` | Нова публікація / Огляд |
| `Admin.news.form.content.title` / `.scope` / `.description` | Зміст / Кожною мовою / Заповніть кожну мову на її вкладці. |
| `Admin.news.form.fields.title` / `Admin.form.requiredToPublish` | Заголовок / Потрібно для публікації |
| `Admin.news.form.media.title` / `.scope` / `.count` | Медіа / Усі мови / {count} з {max} |
| `Admin.news.form.media.description` | Перше фото — обкладинка: його видно в списку новин і вгорі публікації. Перетягніть фото за ручку або оберіть позицію, щоб змінити порядок. Alt-текст описує фото для тих, хто його не бачить; порожній alt заповниться заголовком публікації цією мовою. |
| `Admin.news.form.media.images` / `.upload` / `.accepted` | Фото / Завантажити фото / JPG, PNG, WebP, до {maxMebibytes} МБ |
| `Admin.news.form.media.empty` / `.full` | Фото ще немає. Перше додане стане обкладинкою. / Галерея вміщує до {max} фото. Приберіть одне, щоб додати інше. |
| `Admin.news.form.media.rejected` / `.duplicates` / `.notAdded` | Не JPG, PNG чи WebP до {maxMebibytes} МБ — пропущено: {fileNames}. / Уже є в галереї — пропущено: {fileNames}. / Не додано, бо галерея вміщує до {max} фото: {fileNames}. |
| `Admin.news.form.media.cover` / `.position` / `.dimensions` | Обкладинка / Позиція / {width} × {height} |
| `Admin.news.form.media.moved` | Переміщено на позицію {position} з {count}. |
| `Admin.news.form.media.collapseAll` / `.expandAll` | Згорнути всі / Розгорнути всі |
| `Admin.news.form.media.showDetails` / `.hideDetails` | Показати alt-текст: {fileName} / Сховати alt-текст: {fileName} |
| `Admin.news.form.media.altLabel` / `.altPlaceholder` | Alt-текст · {locale} / Опишіть фото або залиште порожнім — візьметься заголовок |
| `Admin.mediaCard.status.alt` / `.written` / `.missing` / `.error` | Alt-текст: {details} / {locales} написано / {locales} бракує / {locales} з помилкою |
| `Admin.news.form.media.retry` | Повторити |
| `Admin.news.panel.title` / `.checked` / `.uploading` | Публікація / Перевірено, помилок немає. Запис у базу з'явиться зі схемою новин. / Зачекайте, поки завершиться завантаження. |
| `Admin.mediaFileField.image.remove` | Прибрати фото: {fileName} |
| `Admin.mediaFileField.uploadNew` / `.uploadNewLabel` | Завантажити нове фото / Завантажити нове фото замість {fileName} |
| `Admin.mediaFileField.imageChanged` | Фото змінено — перевірте alt-текст. |
| `Admin.mediaFileField.cancelUpload` / `.dismissFailedUpload` / `.dismissNotice` | Скасувати завантаження / Прибрати рядок: {fileName} / Закрити повідомлення |
| `Admin.mediaFileField.errors.uploadFailed` | Завантаження не завершилось. Перевірте з'єднання і спробуйте ще раз. |
| `Admin.mediaFileField.image.errors.wrongType` / `.tooLarge` | Цей тип файла не підтримується. Оберіть фото JPG, PNG або WebP. / Файл більший за {maxMebibytes} МБ. Оберіть менше фото. |
| `Admin.mediaCard.type.image` / `Admin.form.optional` | Фото / Необов'язкове |
| `Admin.localeTabs.label` / `.names.incomplete` / `.names.hasErrors` | Мова змісту / {locale}: не заповнено / {locale}: є помилки |
| `Admin.localeTabs.inPreparation` / `.names.inPreparation` / `.names.inPreparationHasErrors` | Готується / {locale}: готується / {locale}: готується, є помилки (a locale switched off in the registry) |
| `Admin.home.description` (changed) | Оберіть розділ у меню. |
| `Errors.fields.titleTooLong` / `.altTooLong` | Не більше {titleMax} символів. / Не більше {altMax} символів. |
| `Errors.fields.imageInvalid` / `.uploadFolderInvalid` | Фото не розпізнано. Завантажте його ще раз. / Це фото не можна додати до цієї публікації. |
| `Errors.fields.imageDuplicate` / `.mediaLimitExceeded` | Це фото вже є в списку. / Не більше {mediaMax} фото. |

## Components and folders — proposed

Without video and the media library: `components/ui/` — `icon/` (over `lucide-react`, decision J1), `badge/`, `select/` (our own listbox), `media-image/`; `components/admin/ui/` — `locale-tabs/`, `locale-text-fields.jsx`, `position/position-select.jsx`, `tooltip.jsx`, `media/` (upload pieces, `media-card/`, `media-list-field/`); `components/admin/news/news-form.jsx`; `lib/cloudinary/`, `lib/media/`, `lib/validation/media/`, `lib/validation/news/`, `lib/news/`; `app/admin/(with-sidebar)/news/new/page.js`; `app/admin/api/cloudinary/sign/route.js` (`Permission.MANAGE_MEDIA`).

## Decisions after approval

Taken by the developer on 10 Dec 2026; the frame is brought in line where it differs.

- **The back link** is "Огляд" → `/admin`, not "Усі новини": there is no news list yet. The news list issue (Sprint 2) changes it.
- **The sidebar's news group** has one link, "Нова публікація"; "Усі новини" and "Типи" come with their issues.
- **The label of the add group** is "Фото", not "Зображення": the screen says "фото" everywhere. It stays visible even though the button under it says "Завантажити фото".
- **The panel after "Зберегти"** shows the checked note; it is not drawn.
- **"Позиція"** is our own listbox, not the native `<select>`: the native menu is drawn by the operating system and cannot match the admin.

## As built

Built on 11 Dec 2026. What differs from the frame and from the proposal above:

- **Styling.** The token layer started with this screen (decision J2): the new components carry the tokens of the admin Figma file with their names and values, listed in `docs/design/design-tokens.md`. The components shared with the accounts screen — the card frame, the input, the save panel, the default button — keep their plain look and gained only new props, so the page mixes the styled media card and tabs with plain cards and fields until the token task restyles them.
- **Badges** are 20 px high (the developer's decision, 11 Dec 2026); the frame draws 32 px.
- **The formats note** sits at the end of the upload button; the frame puts it right after the label.
- **No right-to-left code** (decision E1, `code-conventions.md`): arrows do not mirror, menus are placed from the left edge, icons do not flip; logical CSS properties stay.
- **The signature** uses the `folder` parameter, because the development Cloudinary account is in fixed folder mode; it works the same in dynamic mode (`RUNBOOK.md`, "Media uploads").
- **Strings.** The copy table above is updated to the built keys: the requirement label is the shared `Admin.form.requiredToPublish`; the alt status lives in `Admin.mediaCard.status` because the component is shared; the limits are named `{titleMax}`, `{altMax}` and `{mediaMax}`, because the message values are shared by every form; `Admin.mediaFileField.dismissNotice` names the cross of the skipped-files warning; the locale tabs have texts for a locale switched off in the registry; the overview text lost its "news comes later" sentence.
- **File size.** The limit is counted in mebibytes (10 × 1024 × 1024 bytes) and shown as «МБ», on the upload button and in the progress line: for the editor the number on the button and the number the check uses are the same.
- **Tooltips.** Every icon-only button shows its name as a tooltip on hover and focus: the trash, the chevron, "Завантажити нове фото", the cancel of an upload and the cross of a failed upload.
- **The checked note** stays only while the form is unchanged since the check: any edit after it — a title, an alt text, the order, a new photo — hides the note (the form compares its values with the returned ones).
- **A malformed request.** Every part of the news form schema carries an error key, so no default validation text reaches the screen: a broken media row shows `Errors.fields.imageInvalid` under the row, any other malformed part `Errors.fields.formInvalid` ("Дані форми пошкоджені. Оновіть сторінку й спробуйте ще раз.").
- **The drop line** is placed with `-top-[7px]` and `-bottom-[7px]`, a value bound to geometry: the 2 px line sits in the middle of the 12 px gap between rows — half the gap (6 px) plus half the line (1 px).
- **Secret check.** A build with marker values for `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` set only in the build process found neither value in `.next/static` nor anywhere in `.next`.

## System gaps and overrides

The shared components gained only new props; their look did not change (see "As built"). For the token-layer task:

- Figma does not rotate the chevron inside an instance; the code turns it 180° in an expanded row.
- The thumbnails are placeholder icons in the frame.
- The badge "Фото" is drawn neutral; the code gives it its own variant (`MEDIA_IMAGE`), so the token layer can colour it apart.
- The note "Зачекайте, поки завершиться завантаження." in the panel is not drawn.
