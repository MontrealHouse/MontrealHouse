# Architecture overview

What the project is, what it is built with, how the code is laid out and what the database holds. The decisions behind each choice are in [decisions.md](decisions.md); where a file goes is in [project-structure.md](project-structure.md); environments and operations are in `RUNBOOK.md` at the repository root. This file is updated in the same pull request as a schema change or a structural move (`docs/rules/boundaries.md`, "Always do").

## What we build

The website of the Montreal residential complex in Kyiv: a landing page of ten blocks, a news section (a publication page, with the latest items in a slider on the landing page) and an admin in Ukrainian where the client's team manages news with types it manages itself, with a cover, a gallery and Ukrainian and English text (the news model, decision B1). Two locales, Ukrainian by default without a prefix and English under `/en` (decision E1). Form submissions are written to our database first and then delivered to the client's CRM and by e-mail (decision F1). The admin has two roles checked as permissions (decision C1).

## Stack

| Layer | Choice | Decision |
| --- | --- | --- |
| Framework | Next.js 16 App Router, React 19, **plain JavaScript** (no `.ts`/`.tsx`), `jsconfig.json` gives the `@/*` alias | plain JavaScript inside Next.js (A1) |
| Styling | Tailwind CSS 4 through the Turbopack loader; tokens in `app/globals.css` | styling rules in `docs/rules/code-conventions.md` |
| Database | PostgreSQL 18 through Prisma 7 with the `pg` driver adapter; locally in Docker, hosted on Neon with a `production` and a `dev` branch | one Neon project, two branches (D1) |
| Media | Cloudinary, signed uploads only | `docs/rules/boundaries.md` |
| Localisation | `next-intl`; the locale registry is `lib/i18n/locales.js` | locales `uk` and `en` (E1) |
| Test environment | Vercel deploys `dev`; `main` deploys to the client's hosting | Vercel as the test environment (H1) |

Commands and the facts that are easy to get wrong are in `AGENTS.md`.

## Structure

`app/` holds routes only; every piece of server code lives in `lib/<domain>/`, and components live under `components/`. The full rule and its examples: [project-structure.md](project-structure.md).

Public pages live under `app/[locale]/`. The proxy sends unprefixed public requests to the default locale and leaves the admin and API outside locale routing. The locale layout sets the document language and direction, and the request configuration loads its dictionary from `messages/`. Public navigation uses the locale-aware link in `lib/i18n/navigation.js`. Absolute addresses — the language alternates of a page and the address a visitor shares — come from `lib/i18n/site-url.js` on the origin of `SITE_URL`. The site's own date format (`30.11.2026`, `30 Nov 2026`) is `formatSiteDate` in `lib/i18n/site-date.js`; each locale's format is the `siteDate` field of its entry in the locale registry.

The news page is `app/[locale]/news/[slug]/page.js`. `generateStaticParams` returns an empty list, so a page is rendered on its first request and kept until a publication action revalidates it; the locale layout therefore leaves `dynamicParams` at its default. The page reads `lib/news/published-queries.js`: a published item with the translation of the requested locale, or 404 — there is no fallback to another locale — and the previous and next published items in the order of the lists. The address of an item is `toNewsHref` (`lib/news/news-href.js`).

The landing page's news block reads the first page of `getLatestPublishedNews` from the same module — ten published items with the locale's translation, newest first, and whether older items remain. The next pages come from `GET /api/news/latest` (`app/api/news/latest/route.js`): a public, read-only route handler, not cached, whose query is the locale and the last card shown (its publication date, creation time and id), validated by `lib/validation/news/latest-news-query-schema.js`. The cursor follows the order of the previous and next links, so a publication while a visitor scrolls neither repeats nor skips a card. The proxy leaves `/api` outside locale routing, so the locale is a query parameter.

The root of `lib/` holds the app-wide modules. `lib/db.js` is the only module that constructs the Prisma client: it reads `DATABASE_URL` through `requireEnv` (`lib/env.js`), connects through the `pg` adapter (`@prisma/adapter-pg`), is `server-only`, keeps one instance per process outside production (hot reload re-evaluates modules) and forwards Prisma's `warn` and `error` events to the logger with the operation name only — never the message, which can carry SQL with data. Everything else imports `db` from `@/lib/db`. The command-line tools (`prisma migrate`, `prisma db seed`) do not use it: they read `DATABASE_URL_UNPOOLED` through `prisma.config.mjs`.

## Data model

### Principles

The full list is in `docs/rules/code-conventions.md`, "Data (Prisma)". The ones a reader of the schema needs first:

- **Keys are generated by the database.** An entity id is a `uuid` column with `DEFAULT uuidv7()` — a time-ordered UUID, so new rows land at the end of the primary-key index like a sequence would, while the id stays safe to show in an address and unique across environments. `uuidv7()` is built into PostgreSQL 18 ([UUID Functions](https://www.postgresql.org/docs/18/functions-uuid.html)); the local Docker image, CI and Neon all run 18. In the Prisma schema this is `@default(dbgenerated("uuidv7()")) @db.Uuid`; Prisma's own `uuid()` is not used, because it generates the value in the application and leaves the column without a `DEFAULT`.
- **Time is `timestamptz(3)`.** Every `DateTime` column carries the time zone and millisecond precision.
- **Enums are mapped.** A Prisma enum declares `UPPER_SNAKE_CASE` keys with `@map` to lower-case values, so the code reads `AdminRole.SUPERADMIN` and the database stores `superadmin`.
- **Translations are separate tables**, keyed `(entityId, locale)`; `locale` is a `String` holding a code from the locale registry, not a database enum. Nothing in this first migration is translated yet; the rule shapes how the audit log is written (below).
- **Files are never stored in the database** — only pointers (a Cloudinary `publicId`).
- **The audit log names its subject by a string, not a foreign key.** `AuditLog.entity` and `entityId` identify what changed, so a new table joins the audit without a change to the log. One admin action writes one record for the whole item; a change of a translation sits in `diff` under its locale (`translations.<locale>.<field>`).
- **Every admin write goes through one `audit()` helper**, and every schema change is a new migration, never an edit of an applied one.

### Entities of the first migration

The migration `admin_schema` enables the `citext` extension and creates the administrator part of the model. The news tables and the leads table have their own migrations (below). Neither changes these four.

| Table | Purpose | Columns and rules |
| --- | --- | --- |
| `AdminUser` | An administrator account | `id` (uuid, database default), `email` (`citext`, unique — the database refuses the same address in another case), `passwordHash`, `role` (`AdminRole`: `superadmin`, `marketing`), `isActive` (default `true`), `lastLoginAt` (nullable), `createdAt`, `updatedAt` |
| `Session` | A signed-in session | `id` is a hash of the session token — the token itself never reaches the database; `userId`, `expiresAt`, `createdAt`; indexes on `userId` and `expiresAt`; deleting the user deletes the sessions (`onDelete: Cascade`) |
| `AttemptWindow` | A rate-limit counter | `key` (a hash of the e-mail or the address being limited), `count` (default `0`), `resetAt` |
| `AuditLog` | Who changed what | `id` (uuid, database default), `userId`, `entity`, `entityId`, `action` (`AuditAction`: `create`, `update`, `delete`), `diff` (`jsonb`, nullable), `createdAt`; indexes on `(entity, entityId)` and `userId`; an administrator with audit records cannot be deleted (`onDelete: Restrict`) |

Enum types: `AdminRole` and `AuditAction`, both stored lower-case.

### Entities of the leads migration

The migration `add_lead` creates the table that stores a visitor's callback request before it is delivered anywhere (decision F1). It adds no foreign key and does not change the administrator tables.

| Table | Purpose | Columns and rules |
| --- | --- | --- |
| `Lead` | A visitor's callback request, stored before any delivery | `id` (uuid, database default). Form fields: `firstName`, `lastName` (nullable), `phone` (E.164, `+380…`), `callTime` (`LeadCallTime`), `purpose` (`LeadPurpose`), `interest` (`LeadInterest`, which picks the CRM lead source at delivery). Context: `entry` (`LeadEntry`, the button that opened the form), `locale` (`varchar(8)`), `pageUrl` and `utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm` (all nullable). Delivery, one set per destination: `crmStatus` / `mailStatus` (`DeliveryStatus`, default `pending`), `crmAttempts` / `mailAttempts` (default `0`), `crmAttemptedAt` / `mailAttemptedAt` (nullable), `crmLastError` / `mailLastError` (nullable; a code, a status and an opaque id, never a response body). `createdAt`, `updatedAt`. An empty optional input is stored as `null`. Both statuses start as `pending`; only the delivery changes them. Indexes on `crmStatus` and `mailStatus` |

Enum types, all stored lower-case: `LeadInterest` (`apartment`, `parking`), `LeadEntry` (`callback`, `consultation`, `offer`, `parking`), `LeadPurpose` (`living`, `investment`), `LeadCallTime` (`any`, `09-12`, `12-15`, `15-19`), `DeliveryStatus` (`pending`, `sending`, `sent`, `failed`).

### Entities of the news migration

The migration `add_news` creates the news, the dictionary of news types, the ordered media list and their translation tables (decision B1). It adds foreign keys to `AdminUser` from the new tables and changes no earlier table.

| Table | Purpose | Columns and rules |
| --- | --- | --- |
| `NewsType` | A news type, managed in the admin by both roles | `id` (uuid, database default), `slug` (unique, kept when the type is renamed), `order` (required; the seed sets 1–3, a new type takes the next number), `isActive` (default `true`; `false` archives the type), `createdById` / `updatedById` (nullable, `AdminUser`, `onDelete: Restrict`), `createdAt`, `updatedAt` |
| `NewsTypeTranslation` | The name of a type in one locale | Key `(typeId, locale)`; `name` (`citext`); unique `(locale, name)` — the database refuses the same name in the same locale in another case, Cyrillic included, and allows the same name in another locale; deleted with its type (`onDelete: Cascade`) |
| `News` | A news item | `id` (uuid, database default), `slug` (nullable until publication, unique — any number of drafts have none), `status` (`PublishStatus`, default `draft`), `typeId` (nullable in a draft; `onDelete: Restrict` — a type that has news cannot be deleted, only archived), `publishedOn` (`date`, nullable in a draft; the date the site shows and the order of every list), `draft` (`jsonb`, nullable; the unpublished changes of a published item), `version` (default `0`; guards concurrent edits), `firstPublishedAt` and `publishedAt` (nullable; set by publication), `createdById` / `updatedById` (as in `NewsType`), `createdAt`, `updatedAt` |
| `NewsTranslation` | The texts of a news item in one locale | Key `(newsId, locale)`; `title` (required in the row) and `body` (nullable; the JSON document of the text format); deleted with the news item |
| `NewsMedia` | One photo of a news item | `id` (uuid, database default), `newsId`, `order` (default `0`; the position in the list — **the first item is the cover**, there is no cover column), `publicId` (the Cloudinary pointer), `width`, `height`; deleted with the news item |
| `NewsMediaTranslation` | The alt text of one photo in one locale | Key `(mediaId, locale)`; `accessibleText` (required): a row exists only with a text, so a locale without an alt text has no row; deleted with the photo |

Enum type: `PublishStatus` (`draft`, `published`), stored lower-case.

News have no manual position: lists order them by `publishedOn`, newest first, and an item without a date comes first by `createdAt`. The types are data, not schema: a renamed or added type is a change of data, never a migration, and `pnpm db:seed` creates the three types the design labels (construction progress, offer, news) with Ukrainian and English names, leaving an existing type alone (`RUNBOOK.md`, "Local database and mail"). No column carries an index beyond the primary and unique keys.

### The migration `remove_unused_columns`

It drops two columns no code wrote: `NewsTranslation.excerpt`, carried over from the previous project's model while the design has no excerpt, and `AuditLog.locale`, as the audit log records a translation change inside `diff`. Both were empty. The application code that no longer reads them is deployed before the migration is applied, because the previous code writes and reads these tables without a `select` and Prisma then names every column.

## Admin authentication

What the schema fixes, independent of the screens built on it (decision C1):

- A password is stored only as a hash with a per-user salt, never in clear.
- A session is a random token held by the browser and only its hash in `Session.id`, with an absolute expiry in `expiresAt`.
- Two roles, `superadmin` and `marketing`, read from `AdminUser.role` in the database, never from the cookie. A check names a permission, not a role; one module maps roles to permissions, so a moved right changes one line.
- Repeated sign-in attempts are counted in `AttemptWindow` by a hashed key.
- Every account action taken in the admin is written to `AuditLog`. The command-line script `pnpm admin:account` is an operator's tool and writes none (decision C1).

How the code applies it:

- **Sign-in.** `lib/auth/login-action.js` counts the attempt before it reads the account (thirty per address and five per e-mail in fifteen minutes, `lib/auth/rate-limit.js`; the address is counted first, and an address over its limit adds no e-mail counter), checks the password against a throwaway hash when the account is missing, so the answer takes the same time, and in one transaction records `lastLoginAt`, creates the session, resets the e-mail counter, writes the audit row and deletes every session and attempt counter that has already expired. The browser receives the cookie `montreal_admin` (`HttpOnly`, `SameSite=Lax`, `Path=/admin`, `Secure` in production) with the token only; the session lasts 24 hours and is not extended.
- **Proxy.** `proxy.js` hands `/admin/*` to `lib/auth/admin-proxy.js`, which only checks that the cookie exists — the proxy does not open the database. A page request without it is redirected to `/admin/login?next=…`, an `/admin/api/*` request gets JSON 401, and other methods (a Server Action's `POST`) pass through.
- **Guard.** The real check is `requireAdminPage(permission)` in `lib/auth/guard.js`, called first in every admin page: no live session — a redirect to `/admin/session-expired`, which clears the cookie and sends the user to sign in; a missing permission — the 403 page (`forbidden()`). Called without a permission it checks only that the user is signed in and active. Server Actions call `requireAdmin(permission)` from the same file instead: it throws `AuthError` (`UNAUTHENTICATED` or `FORBIDDEN`) rather than redirecting, and the action wrapper turns it into a refusal the form shows. Layouts read the session for display only and never protect. `lib/auth/permissions.js` is the only table of who may do what; `next` is accepted only for paths under `/admin` (`lib/auth/next-path.js`).
- **Actions without the guard.** Sign-in and sign-out are the two admin Server Actions that do not call a guard: sign-in runs before there is a session, and sign-out acts only on the caller's own cookie and must work when the session has already ended. Every other admin action names its permission.
- **Forms.** Admin forms use Conform through `components/ui/form/` (`useAppForm`, `FormField`) and the server wrapper `lib/server/with-form-action.js`: one zod schema validates in the browser and again on the server, and a refusal comes back as field or form errors with the typed values kept and the password hidden.
- **Accounts screen.** `/admin/accounts` (`app/admin/(with-sidebar)/accounts/`) requires `Permission.MANAGE_ACCOUNTS` on its three pages and in both actions (`lib/accounts/create-account-action.js`, `lib/accounts/update-account-action.js`). It manages `marketing` accounts only: create sets the role on the server, and the update action refuses a `superadmin` record with `FORBIDDEN` whatever the form sent, so a superadmin changes only from the command line. An update that deactivates an account or sets a new password deletes that account's sessions in the same transaction, writes an audit row with only the changed fields (`password: true`, never the value) and returns the record without `passwordHash` (`ACCOUNT_SELECT` in `lib/accounts/queries.js`). The pages are built from the shared admin blocks in `components/admin/ui/` and the field layer in `components/ui/field/`; dates go through `next-intl` with the named formats of `lib/i18n/date-time-format.js` and the `Europe/Kyiv` time zone of `lib/i18n/time-zone.js`, which `lib/i18n/request.js` sets for every request.
- **Accounts from the command line.** `scripts/admin-account.js` (`pnpm admin:account`) creates an administrator of either role — the only way to create a `superadmin` — or sets a new password, which ends that account's sessions. It connects through `prisma/cli-client.js` on `DATABASE_URL_UNPOOLED` and refuses a database that is not local unless `--allow-remote` is passed.

## Public forms

The site has one callback form, in the contacts section of the landing page (decision F1). Its Server Action, `lib/leads/submit-lead-action.js`, works with and without JavaScript and checks a submission in this order:

- **The locale** must be one of the enabled locales.
- **The trap field** `dayOfWeek`, hidden from people, must be empty. A filled one gets the same thank-you answer as a real request and writes nothing.
- **The shared zod schema** `lib/validation/leads/lead-form-schema.js` validates the fields, in the browser after submit and again on the server. The phone is parsed with `libphonenumber-js` (Ukrainian by default, any country with `+`) and stored as E.164; control characters are removed; an empty optional value becomes `null`.
- **The limit per network address**, 10 requests in 10 minutes, counts only valid requests, in `AttemptWindow` like the sign-in attempts. Over the limit the visitor sees a message and nothing is written.

Then the action stores one `Lead` row with both delivery statuses `pending` and shows the thank-you state. Under it a text button, «Надіслати ще одну заявку», returns an empty form. After the response, `after()` starts the first CRM attempt for the new row and, separately, removes expired `AttemptWindow` rows; the visitor never waits for the CRM.

The page address and the five UTM tags come from one source as a set, never mixed. With JavaScript, the browser keeps the tags of the page where the visit entered the site in `sessionStorage` (`lib/leads/visit-entry.js`, recorded on every public page) and the form sends them with the current page address in hidden fields. Without JavaScript the server takes both from the `Referer` header. A page address that is not `http` or `https` is stored as `null`.

A malformed request — arguments that are not a form, or a broken Conform service field — is refused as invalid by the form wrapper `lib/server/with-form-action.js`, and only the event and the code reach the log.

### Lead delivery

A stored lead goes to two destinations, the CRM and an e-mail copy, each with its own status, attempts and error on the row; a failure of one never stops the other (decision F1). Each destination goes out through two layers:

- **`lib/crm/`** is the only module that knows the G+ API: `config.js` reads the six CRM variables and treats the destination as not configured until all are set; `lead-payload.js` builds the form-encoded parameters (the first name with the surname, the phone, the form id of the chosen interest, the G+ language code from the locale registry, a Ukrainian note with the call time, the purpose, the interest and the page address, and the UTM tags the row has); `create-lead.js` sends one `POST` with a 15-second timeout and no redirects, and reads only the `success` flag of the answer. An ESLint zone allows only `lib/outbox/deliver-to-crm.js` to import it.
- **`lib/mail/`** is the only module that knows Nodemailer (a library zone enforced by ESLint): `config.js` reads the six `MAIL_*` variables and returns either the settings or the name of the first missing one; `lead-message.js` builds the Ukrainian plain-text and HTML copy (the form fields, the receive time in Kyiv time, the page, the site language and the UTM tags, every value HTML-escaped) with a `Message-ID` and a `Date` taken from the lead and a `Resend-Idempotency-Key` header; `send-mail.js` keeps one transport per process — implicit TLS on port 465, TLS required for any host other than a local one, short connection, greeting, DNS and socket timeouts and a 45-second deadline for one send — and turns a failure into our own code with the SMTP reply code, never the server's text.
- **`lib/outbox/`** owns the row. `delivery-attempt.js` holds what both destinations share: the lead fields they read, the conditional update that takes a row (`pending`, `failed`, or `sending` older than 10 minutes, at the attempt count it read) to `sending` and adds one attempt, the write of the result only for its own attempt, and the filter of rows due for a retry — each parameterised by the destination's columns. `deliver-to-crm.js` and `deliver-by-mail.js` each describe one destination (its columns, its time reserve, whether its variables are complete, its delivery); `send-submission.js` lists the destinations, runs the first attempt of both in parallel after the response and isolates a crash of one; `retry-submissions.js` serves the retry route.

| `crmStatus` | Meaning | Next |
| --- | --- | --- |
| `pending` | Stored; no attempt yet, or the CRM variables are incomplete | The first attempt after the response; otherwise the retry takes it after 5 minutes |
| `sending` | An attempt is running | `sent` or `failed` within seconds; after 10 minutes the retry takes it again, unless it was the eighth attempt — then a person decides (`RUNBOOK.md`, "CRM delivery") |
| `sent` | HTTP 2xx with `success: true` | Final |
| `failed` | Any other answer, a redirect, a timeout or no connection; `crmLastError` holds `{ code, status, attemptId }` | The next retry run, up to 8 attempts |

| `mailStatus` | Meaning | Next |
| --- | --- | --- |
| `pending` | Stored; no attempt yet, or the mail variables are incomplete | The first attempt after the response; otherwise the retry takes it after 5 minutes |
| `sending` | An attempt is running | `sent` or `failed` within 45 seconds; after 10 minutes the retry takes it again, unless it was the eighth attempt — then a person decides (`RUNBOOK.md`, "Mail delivery") |
| `sent` | The SMTP server accepted the message | Final |
| `failed` | A refused login, a refusal, a timeout or the 45-second deadline, no connection; `mailLastError` holds `{ code, status, attemptId }` | The next retry run, up to 8 attempts |

The retry is `POST /api/outbox/retry`, guarded by `CRON_SECRET` as a bearer token (`lib/server/cron-request.js`); `GET` answers 405. A run selects rows separately for each destination whose variables are complete — up to 10 rows due for that destination, with fewer than 8 of its attempts, oldest first — so a destination without settings never fills a run. It merges them by `createdAt`, sends each row only to the destinations due for it (the CRM first, then mail), starts an attempt only while its time budget under the route's `maxDuration` leaves the destination's reserve, and answers with counts only: `selected` and, per destination, `sent`, `failed`, `skipped`, `deferred`. Two runs at once never send one row twice to one destination.

## Media

What the decisions fix (the news model B1, one Cloudinary account per environment K1, the clean-up sweep K2, the `cloudinary` SDK K3):

- Files live in Cloudinary; the database keeps only pointers (`publicId`, width, height) and an alt text per locale. A news item has one ordered list of photos, and the first is the cover.
- The code reads the cloud name, the key and the secret from the environment and nothing else; there is no folder per environment.

How the code applies it:

- **Signing.** `POST /admin/api/cloudinary/sign` (`app/admin/api/cloudinary/sign/route.js`) requires `Permission.MANAGE_MEDIA`, accepts only a folder from `UploadFolder` (`lib/media/upload-folder.js`, today `news`) and returns the cloud name, the API key, a SHA-256 signature and the signed parameters (`timestamp`, `folder`, `allowed_formats`, `use_filename`, `unique_filename`) from `lib/cloudinary/sign-upload.js`. The secret never leaves the server. The `folder` parameter places the file and prefixes its `publicId` the same way in both Cloudinary folder modes; the development account uses fixed folders.
- **Direct upload.** The browser sends the file straight to Cloudinary (`lib/cloudinary/direct-upload.js`): the signature request through `fetch`, the file through `XMLHttpRequest` for its progress (the exception recorded under quality criterion A8), one `AbortSignal` for both. The reply becomes a pointer through `imagePointerSchema`; its text never becomes an error message.
- **File policy.** `lib/validation/media/media-file-policy.js` is the one source of the accepted types (JPG, PNG, WebP), the 10 MB limit and the `accept` attribute: the browser checks a file with `imageFileSchema` before the upload, and the signature carries the same formats as `allowed_formats`.
- **Library zones.** The `cloudinary` SDK is imported only by the server adapter files in `lib/cloudinary/`, and `lib/cloudinary/` only by the media layer (`lib/media/`, `components/ui/media-image/`, `components/admin/ui/media/`, `app/admin/api/`); ESLint enforces both.
- **Showing a photo.** `MediaImage` (`components/ui/media-image/`) renders `next/image` with a Cloudinary loader (`f_auto,q_auto,c_limit,w_<width>`); the admin layout and the public site shell pass the cloud name through `MediaConfigProvider`. `getMediaUrl` (`lib/media/media-delivery.js`) builds the same address for a page's Open Graph image. Without `CLOUDINARY_CLOUD_NAME` a placeholder is shown and `getMediaConfig` logs a warning.
- **The media list.** `components/admin/ui/media/media-list-field/` is the list of the news form (`/admin/news/new`, `/admin/news/[id]`): a queue of uploads (the limit, duplicate names, refused files), drag and drop and "Позиція" for the order, rows that open and close, a photo replaced in place, alt fields per locale. The form state is Conform's list (`insert`, `remove`, `reorder`, `update`).
- **Saving the list.** The news form sends the list with the rest of the item ("News in the admin" below); the server rewrites the item's `NewsMedia` rows in the order of the list (`lib/news/write-news-media.js`: `order` is the position, the first is the cover) and keeps an alt text row only for a locale that has a text. An empty alt text takes the title of its locale (`lib/news/news-media-default-texts.js`).
- **Clean-up.** `POST /api/media/cleanup` (`app/api/media/cleanup/route.js`), guarded by `CRON_SECRET` as a bearer token, lists the files under the upload folders that nothing in the database points to and that are older than 7 days, and with `{"apply": true}` deletes them when `MEDIA_CLEANUP_DELETE_ENABLED=true`; nothing runs on its own (decision K2). `lib/media/media-references.js` is the registry of pointer columns (`NewsMedia.publicId` and the photos inside `News.draft`); a column named `publicId`, ending in `PublicId` or named `draft` that the registry does not list, or a database with no pointer at all, stops the run before any deletion. `lib/media/cleanup-unused-files.js` runs it within the route's `maxDuration`: the SDK calls are `lib/cloudinary/library-search.js` (Admin API `resources` by prefix, 500 per page) and `lib/cloudinary/delete-library-file.js` (`uploader.destroy`), each bounded by an overall deadline (`lib/helpers/with-deadline.js`, 15 s per page, 20 s per delete) because the SDK timeout measures only an idle socket. How to run it: `RUNBOOK.md`, "Media clean-up".

## News in the admin

How the code writes, reads and deletes news (the news model, decision B1; the pages `/admin/news`, `/admin/news/new`, `/admin/news/[id]` and the overview `/admin`).

- **One write chain for every entity.** `lib/admin/entity/` holds the steps the news item and the news type share: `create-entity.js` (insert the record, its translation rows and its lists, write the audit row in one serializable transaction), `run-mutation.js` (read the current record, compare it with the new content, update only on a difference, guarded by `version` where the record has one — 0 updated rows is `CONFLICT`), `delete-entity.js` (delete only what the entity's `deleteGuard` allows — for news the version the list showed and a status other than published; an item already gone counts as done), `translation-rows.js` and `content-diff.js`. An entity describes itself in one object (`lib/news/news-entity.js`, `lib/news-types/news-type-entity.js`): its model, audit name, translation rows, lists, the delete guard and the paths to revalidate. The redirect after a create is the action's last step, after any retry of the write (`redirectAfterCreate`), so it never runs inside a `try`.
- **The content of an item.** `lib/news/news-content.js` turns the form value into one canonical shape — the type, the date, the ordered photos with their alt texts, the translations of the locales that have a title — so a save compares like with like and a save without changes writes nothing. The text is stored as the JSON document of the text format; an empty text is stored as SQL `NULL`.
- **What a draft needs.** The Ukrainian title (the default locale); a text in another locale needs its title in that locale. The type and the date are optional in a draft; a type that is archived after the item chose it stays, another archived type is refused (`lib/news-types/refuse-unavailable-type.js`).
- **The list.** `lib/news/get-news-rows.js` returns with each row its address, its last publication and whether it has unpublished changes; it searches the titles, filters by type and by complete translations, orders by `publishedOn` (an item without a date first), pages in the database and returns the `version` of each row for the delete dialog. Each row still selects the full text of its translations only to tell an empty text from a written one; a leaner select is a follow-up once published items make the texts large; the same for `draft`, which each row selects whole only to tell whether unpublished changes exist. The types screen counts the news of a type in the database, one `count` per type over the row and the unpublished changes.
- **Delete.** `lib/news/delete-news-action.js` (`Permission.DELETE_NEWS`, both roles) deletes a draft with its translations and photo rows through the database's cascade; the Cloudinary files stay until the clean-up sweep (decision K2).
- **The overview.** `lib/admin/overview-counts.js` counts in the database (`groupBy` on the status, and on the type and the status): all news with the number on the site and the drafts; per type with `Permission.VIEW_NEWS_BY_TYPE` (marketing only), active types always and an archived type while it has news; the accounts and the active ones with `Permission.MANAGE_ACCOUNTS`. Each card links to its section; a type card opens the list filtered by that type.
- **Publication.** The decisions are shared in `lib/admin/publication-mutations.js`, as the write chain is: `updateEntity`, `publishEntity`, `publishEntityChanges`, `discardEntityChanges`, `unpublishEntity`; the news item configures them in `NEWS_ENTITY` (its publication schema, its refusals, the source of its address), and the four actions in `lib/news/` are thin. Publishing, publishing changes and discarding need `Permission.MANAGE_NEWS`; unpublishing needs `Permission.UNPUBLISH_NEWS` (both roles).
- **What publication needs.** The publication schema of the news form, read by the browser and the server alike: a title and a valid text in every enabled locale, a type named in every enabled locale, the date, at least one photo, and an English title that gives an address. A refusal comes back as field errors; nothing is written.
- **The address.** On the first publication the server builds the slug from the English title by the rule of the types (`lib/helpers/slug.js`, at most 80 characters, cut at a word boundary), adds `-2`, `-3` when it is taken (`lib/admin/free-slug.js`) and repeats the write on a unique conflict (`lib/admin/entity/retry-on-unique-conflict.js`). The slug never changes afterwards, unpublishing included.
- **A published item.** Saving writes the content to `draft` and leaves the published columns alone; saving back to the published content clears `draft`. "Publish changes" moves `draft` into the tables and sets `publishedAt`; "Discard changes" clears it. Unpublishing sets the status to draft; with saved changes the editor chooses which version stays (`keptVersion`: the saved changes or the published version). `firstPublishedAt` is set once.
- **Revalidation.** An action that changes what the site shows returns `hasPublicChanges`, and `run-mutation.js` then calls the entity's `revalidatePublicPaths`: the landing page and every news page (`lib/news/revalidate-public-news-paths.js`), since the previous and next items of other pages change too. A renamed news type revalidates the same paths, because the type is the hashtag on the pages.
- **The panel.** `components/admin/ui/publication-form/` holds the form with its publication panel, shared by any publishable entity: one action state per action and one current record (`use-publication-actions.js`), a note that gives the one reason "Publish" is unavailable, the result line, the dates, and "Discard changes" and "Unpublish" with their dialogs. A refused hidden action form passes its errors to the main form without values, so the typed content stays; a successful action that changes the content resets the form to the new record. The panel's states and texts: `docs/design/admin-screens/09-publication-panel.md`.
