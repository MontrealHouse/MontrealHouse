# Quality criteria

Adapted from the Binary Studio Academy quality criteria for JavaScript (<https://github.com/BinaryStudioAcademy/quality-criteria/blob/production/src/javascript.md>). The numbering is kept so a review can cite an ID ("B19", "A10"). Where this project's stack changes how a criterion applies, a **Project:** note says how. Criteria that only make sense with TypeScript are listed at the end as not applicable — they are not silently dropped.

Both developers and their agents apply this list when writing code and when reviewing a pull request. `code-conventions.md` restates the criteria that shape file layout and naming; when the two disagree, this file wins. "Enforced by" names the tool that already checks a criterion; everything else is checked in review, by ID.

## Base

### Objective

- **B1.** No unhandled errors while the code runs: no errors in the browser console or in the `pnpm dev` output; the app does not break while loading data or interacting. **Project:** a form whose delivery fails still shows the thank-you page (the row is stored first); an item without a translation for the requested locale is left out of that locale, never rendered half-empty and never thrown on (the no-fallback rule: publishing needs every enabled locale).
- **B2.** Cross-browser and cross-platform: the latest Chrome, Firefox and Safari on desktop, iOS Safari and Android Chrome on mobile; Node 24 LTS on Windows, Linux and macOS.

### Markup

- **B3.** No markup errors — validate rendered pages with <https://validator.w3.org/nu/> (warnings allowed). **Project:** part of the QA pass over every route before a release.
- **B4.** The minimum number of HTML elements: no wrapper that exists only for decoration and could be a pseudo-element or a utility on the parent.
- **B5.** Content images have a filled `alt`; decorative images have `alt=""`. **Project:** `alt` is translated content and lives in the translation table of the image.
- **B6.** Inline `<svg>` declares `width` and `height`.
- **B7.** Vector graphics where the design provides them: icons and logos are SVG, never PNG.

### Styles

- **B8.** Layout is `flex` and/or `grid` (Tailwind `flex`, `grid`, `gap-*`) — no floats, no tables for layout.
- **B9.** `!important` is forbidden in our styles; allowed only to override a third-party library.
- **B10.** No global tag selectors outside the global stylesheet. `app/globals.css` (base layer) is the only place for `body`, `img`, `:focus-visible` rules; a CSS Module uses class selectors only; `id` selectors only to override a library.
- **B11.** Selector nesting at most two levels. **Project:** no CSS nesting syntax at all (A3 — one style throughout): flat class selectors in modules.
- **B12.** Interaction states (hover, focus, active, loading) do not move the element or its neighbours — reserve the space, change colour or transform, never layout.

### Fonts

- **B13.** Non-standard fonts are served from our origin. **Project:** `next/font/google` downloads the project font at build time and self-hosts it — no runtime request to Google, so the criterion is met. `next/font/local` with committed `.woff2` files is the alternative if the licence requires it.
- **B14.** Fallbacks are declared in order: main font, safe font, generic family (`<Font>, Arial, sans-serif`). `next/font` adds the fallback; `--font-sans` in `globals.css` keeps the order.

### Naming

- **B15.** Variables, parameters, properties and functions are `camelCase`, starting lowercase.
- **B16.** English nouns for variables and properties; no abbreviations except the common ones (`err`, `evt`, `src`, `id`, `i`).
- **B17.** No data type in a name: `filters`, not `filtersArray`; `project`, not `projectObject`.
- **B18.** Arrays are plural nouns: `images`, `locales`, `translations`.
- **B19.** Booleans start with a prefix that answers "yes": `isPublished`, `hasTranslation`, `canRetry`. No negated names (`isNotFound`).
- **B20.** Functions and methods start with a verb: `getProjectBySlug`, `createLead`, `sendSubmission`. Exception: event handlers and callbacks (A10).
- **B21.** Classes and React components are English nouns in `PascalCase`; a leading acronym stays uppercase (`HTMLPreview`, not `HtmlPreview`).
- **B22.** Constants are `UPPER_SNAKE_CASE`: `MAX_CV_BYTES`, `SESSION_TTL_DAYS`.
- **B23.** Enums are `PascalCase` const objects with `UPPER_SNAKE_CASE` keys: `const OutboxStatus = { PENDING: 'pending', SENT: 'sent', FAILED: 'failed' }`. **Project:** Prisma enums declare values with `@map` so that the generated client has uppercase keys while the database keeps lowercase values (`PENDING @map("pending")`).
- **B24.** Files and folders are `kebab-case`: `components/ui/button/button.jsx`, `components/layout/site-header.jsx`, `button.module.css`, `lib/auth/session.js`. Exception: names Next.js requires (`page.js`, `layout.js`, `route.js`, `proxy.js`, `[slug]`, `[locale]`). **Project:** an issue text that names a file in `PascalCase` (`MediaPicker.jsx`) does not override the rule: `media-picker.jsx`.
- **B25.** No transliteration anywhere — file names, identifiers, slugs in code.

### Formatting

- **B26.** The code passes the project linters (`pnpm lint`, `pnpm format:check`) and **no rule is disabled in source**: no `eslint-disable`, no `prettier-ignore`. If a rule is wrong for the project, change the configuration in a pull request. Enforced by: the gate.
- **B27.** Curly braces everywhere a block is implied — `if`, `for`, `while`, `switch` cases — even for one line. Exception: single-expression arrow functions.
- **B28.** Every source file follows one order: imports → constants and enums → module-level values → functions and components → program code → exports at the bottom (`export { Button };`). **Project:** framework-required forms stay as Next.js documents them (`export default` in route files, `metadata`, route segment config); `'use client'` is the first line when present.
- **B29.** Constants of one kind are grouped in an enum (B23); constants with different purposes are not mixed into one object.
- **B30.** Class members declare their access. **Project:** plain JavaScript — private members use `#name`; classes are rare here (modules of functions are the norm), so this mostly concerns error classes.
- **B31.** No magic values: every literal with meaning is a named constant (`MAX_CV_BYTES`, `LOGIN_ATTEMPT_LIMIT`, `SESSION_TTL_DAYS`) next to the code that uses it, or an environment variable where the value differs per environment.

### Rubbish

- **B32.** Dependency versions are exact in `package.json` — no `^`, `~`, `*`. **Project:** both `dependencies` and `devDependencies` are pinned. What stops a caret from creeping back is `saveExact: true` in `pnpm-workspace.yaml`, **not** `.npmrc`: from pnpm 10 only auth and registry settings are read from `.npmrc`, so the `save-exact=true` there is inert (it let a caret through once in the previous project). `pnpm-lock.yaml` is committed and freezes the whole tree, including transitive dependencies.
- **B33.** No unused dependencies. Enforced by: `pnpm knip`.
- **B34.** No unused files, exports, modules or commented-out code. Enforced by: `pnpm knip` (files, exports, dependencies) and review (commented-out code).

### Correctness

- **B35.** Constants and enums are never reassigned or redefined.
- **B36.** No potentially incorrect operations: no arithmetic on mixed types (`Number(date) + ms`, not `date + ms`); `Math.trunc`, not `~~`; APIs called with the arguments their specification defines; `map` only when the result is used, otherwise `forEach` or `for…of`.

### Modules

- **B37.** A module never exports a mutable binding (`let`). Exported values are `const`; state lives in the database or in React state.
- **B38.** A module's name matches its content: `site-header.jsx` exports `SiteHeader`; `password.js` holds password hashing and nothing else. One logical unit per file.
- **B39.** No `index` files and no barrel re-exports. Import from the file that defines the thing: `@/components/ui/button/button`, not `@/components/ui` or `@/components/ui/button`. This is also what keeps `knip` and tree-shaking honest.

### Security

- **B40.** Event listeners are added when the element mounts and removed when it unmounts — in React, every `addEventListener` inside an effect returns a cleanup.
- **B41.** `GET` never writes data. Mutations are Server Actions or `POST`/`PUT`/`DELETE` handlers. **Project:** no exception. A scheduled job (the retry of failed deliveries, a clean-up) is a `POST` route guarded by a `CRON_SECRET` bearer header, linked from nowhere and called by the host's cron with `curl -X POST` (Render cron runs a command, not an HTTP request: <https://render.com/docs/cronjobs>). Vercel Cron issues only `GET` (<https://vercel.com/docs/cron-jobs>, "How cron jobs work"), so a Vercel-hosted job needs another trigger — never a `GET` that writes.
- **B42.** No SQL injection: all queries go through Prisma's query API; `$queryRaw` only with tagged-template parameters, never string concatenation.
- **B43.** No XSS: user- and admin-entered content is rendered as text (React escapes by default); `dangerouslySetInnerHTML` only for content that passed a sanitiser, with the reason in a comment.
- **B44.** Passwords are always hashed — `crypto.scrypt` with a per-user salt and constant-time comparison; a plain password is never logged or stored.
- **B45.** Migrations apply cleanly and preserve data. **Project:** Prisma Migrate has no down migrations; the equivalent check is: the migration applies to a fresh development database (a provider branch or a local database), `pnpm db:migrate:status` is clean, `prisma migrate reset` re-applies the whole history without error, and a destructive change is split into expand → migrate data → contract steps so the previous app version still finds a compatible schema.

## Advanced

### Objective

- **A1.** Modern syntax: optional chaining `?.`, nullish coalescing `??`, `toReversed()` / `toSorted()` instead of copy-then-mutate, top-level `await` in scripts, `structuredClone`, `Object.hasOwn`. Node 24 and the Next.js compile target support all of them.

### Markup

- **A2.** Every interactive element has an accessible name: a `<label>` for every input (visible or visually hidden), text or `aria-label` on icon-only buttons and links. **Project:** the visually-hidden pattern is Tailwind's `sr-only`.

### Naming and uniformity

- **A3.** One style for one thing across the whole codebase: no CSS nesting anywhere; one enum shape (B23); one form-handling pattern in every form; one fetch wrapper per outside service.
- **A4.** Abstractions have generic names without implementation details (`storage`, not `cloudinaryStorage`, when the caller must not care).
- **A5.** A member does not repeat its owner's name: `modal.open()`, not `modal.openModal()`; `project.name`, not `project.projectName`. A module does not repeat its folder's name in what it exports: `lib/mail/transport.js` exports `createTransport`, not `createMailTransport`.
- **A7.** One naming convention per kind of thing, chosen when the first one is written and then followed everywhere: React refs end in `Ref` (`dialogRef`), zod schemas end in `Schema` (`leadSchema`), Server Actions end in `Action` (`createPostAction`).
- **A8.** One API where several exist: `fetch` for HTTP requests; `next/link` and `next/image` for internal routes and images, never raw `<a>` or `<img>` for them; `document.querySelector`, never `getElementById` beside it. **Project exception, on record:** a direct image or video upload that shows its progress uses `XMLHttpRequest.upload` progress events, only in the Cloudinary upload adapter `lib/cloudinary/direct-upload.js`; the signing request beside it still uses `fetch`, with the same abort signal.
- **A9.** Callback props are named `on…`: `onClose`, `onSelect`, `onSubmit`.
- **A10.** Handler functions inside a component are named `handle…`: `const handleSubmit = …; <form onSubmit={handleSubmit}>`.

### Modules

- **A11.** Code repeated in several modules is extracted into one. The admin patterns (`data-table`, `form-field`, `locale-tabs`) exist for this reason; a third copy of anything is a defect.

### Redundancy

- **A12.** A ternary for a value assignment instead of `if/else`; never nested ternaries. **Project:** a conditional value passed to a JSX prop is named in a `const` before the `return` (`const ariaCurrent = isCurrent ? 'page' : undefined;` → `aria-current={ariaCurrent}`), never written inline in the prop. Conditional rendering (`{error ? <p>…</p> : null}`) stays inline.
- **A13.** Conditions are simplified: return the boolean expression itself, no `if (x) { return true; } else { return false; }`, no `=== true`.

### Optimality

- **A15.** `for…of` to iterate when the index is not needed; array methods for transformations (A17). No classic `for (let i …)` unless the index matters.

### Complexity and readability

- **A16.** Long functions are split. Rule of thumb: a Server Action reads as validate → persist → side effect → respond, each step a named function.
- **A17.** Array iterators (`map`, `filter`, `find`, `some`, `reduce`, `forEach`) over manual loops for collections; `map` only for a used result (B36).

## Not applicable in this project

| ID           | Why                                                                         |
| ------------ | --------------------------------------------------------------------------- |
| A6           | TypeScript interfaces — the project is plain JavaScript by decision.        |
| A14          | `any` / `unknown` are TypeScript types.                                     |
| B30 (partly) | `public` / `protected` do not exist in JavaScript; only `#private` applies. |

## Enforcement map

| Criteria                                                | Checked by                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B26 (formatting, lint)                                  | ESLint (`next/core-web-vitals` plus the rules below) and Prettier — the gate                                                                                                                                                                                                                         |
| B33, B34 (files, exports, dependencies)                 | `pnpm knip` — the gate                                                                                                                                                                                                                                                                               |
| B1 (undefined names), B24, B27, B28 (import order, exports at the bottom), B31, B34 (`TODO`, unused imports and variables), B37 and B39 (no default export, no `export *`, no re-export, no namespace import — outside the files Next.js and next-intl own), A1 (`eqeqeq`, `prefer-const`, `no-var`), A11, A16 | ESLint — the gate: `no-undef`, `unicorn/filename-case`, `curly`, `perfectionist/sort-imports` and `sort-named-imports`, `no-restricted-syntax`, `no-magic-numbers` (ignoring −1, 0, 1, 2), `no-warning-comments`, `no-unused-vars`, `sonarjs/no-identical-functions`, `sonarjs/cognitive-complexity` (limit 15), with `--max-warnings=0`. Each block in `eslint.config.mjs` is named after its criterion |
| B36, A12, A13, A15, the `eslint-disable` ban of B26     | Review — no lint rule covers them yet                                                                                                                                                                                                                                                                |
| Everything else                                         | Pull request review, citing the ID                                                                                                                                                                                                                                                                   |
