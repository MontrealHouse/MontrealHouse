# Code conventions

Stack: Next.js 16 (App Router), React 19, plain JavaScript, Tailwind CSS 4, Prisma 7 on PostgreSQL, Cloudinary, `next-intl`. Formatting is decided by Prettier and ESLint (`pnpm format`, `pnpm lint`) — do not argue with them and do not hand-format.

The quality standard for every line of code is [quality-criteria.md](quality-criteria.md) — the Binary Studio Academy JavaScript criteria adapted to this stack, with their IDs (`B24`, `A10`). This file restates the criteria that shape file layout and naming and adds what is specific to this stack. A review cites the ID; where the two files disagree, `quality-criteria.md` wins. Project-specific values (token names, component variants, the exact list of library zones) are recorded where they are decided — `docs/design/design-tokens.md`, `eslint.config.mjs` — and this file names the rule, not the value.

## Language and files

- `.js` for modules and route files, `.jsx` for files containing JSX. No `.ts`/`.tsx`, no `tsconfig.json`, no JSDoc-typed pseudo-TypeScript.
- **Files and folders are `kebab-case`** (B24): `components/ui/button/button.jsx`, `components/layout/site-header.jsx`, `button.module.css`, `lib/auth/session.js`. The component itself is `PascalCase` (B21) and the file is named after what it exports (B38): `site-header.jsx` → `SiteHeader`. Next.js reserved names stay as they are (`page.js`, `layout.js`, `route.js`, `loading.js`, `error.js`, `not-found.js`, `sitemap.js`, `proxy.js`, `[slug]`, `[locale]`). An issue text that names a file in `PascalCase` does not override the rule.
- One logical unit per file, one component per file (B38). No `index` files and no barrel re-exports (B39): import from the file that defines the thing, `@/components/ui/button/button`, never `@/components/ui` or `@/components/ui/button`.
- File order (B28): imports → constants and enums → module-level values → functions and components → exports grouped at the bottom (`export { SiteHeader };`). Framework-required exports stay as Next.js documents them (`export default` in route files, `metadata`, route segment config). `'use client'` is the first line when present.
- Import order (B28, `perfectionist/sort-imports`): side-effect imports, Node built-ins, packages, `@/…`, relative paths, styles — one blank line between groups, alphabetical inside a group. The lint autofix keeps it; do not sort by hand.
- Imports through the alias: `@/components/ui/button/button`, `@/lib/db`. No deep relative chains (`../../..`).
- Directory layout: `docs/architecture/project-structure.md`. `app/` holds routes and global styles only. A module lives next to the one that imports it; code shared by a page's sections goes to `<page>/shared/`, by several pages to `components/ui/`, by several areas to a topic folder in `lib/`. Server code lives in `lib/<domain>/`. UI strings under `messages/`, one-off scripts under `scripts/`.

## Naming

Criteria B15–B25, A5, A7, A9, A10 in full; the short form:

- `camelCase` for variables, parameters, properties and functions; functions start with a verb (`getProjectBySlug`, `createLead`); booleans start with `is` / `has` / `can` and are never negated (`isPublished`, not `isNotPublished`); arrays are plural nouns; no data type in a name (`images`, not `imagesArray`).
- A prop that mirrors a native HTML attribute keeps the attribute's name (`disabled`, `required`, `multiple`, `indeterminate`), so the component reads like the element it renders; a component's own boolean takes the B19 prefix (`isLoading`, `isOpen`).
- Constants are `UPPER_SNAKE_CASE` (`MAX_FILE_BYTES`); enums are `PascalCase` const objects with `UPPER_SNAKE_CASE` keys (`SubmissionStatus.PENDING === 'pending'`). Prisma enums use `@map` so the generated client matches (`PENDING @map("pending")`).
- Components and classes are `PascalCase` nouns; a leading acronym stays uppercase (`HTMLPreview`).
- Callback props are `on…` (`onClose`); handlers inside a component are `handle…` (`handleSubmit`); React refs end in `Ref`; zod schemas end in `Schema`; Server Actions end in `Action` (`createPostAction`).
- A member does not repeat its owner (`modal.open()`, `project.name`); a module does not repeat its folder in what it exports (`lib/mail/transport.js` exports `createTransport`).
- English only; no transliteration; no abbreviations beyond the common ones (`err`, `evt`, `src`, `id`, `i`).

## Server first

- Server Components by default. `'use client'` only on the leaf that needs state, effects or browser APIs, and the directive is the first line.
- Data access only in Server Components, Server Actions and route handlers, through `@/lib/db`. Never import Prisma into a client module.
- Admin mutations are Server Actions. Public form submissions are Server Actions (or route handlers where a file upload requires it) that validate with the shared zod schema, write the row to our database and return a result the form can render; delivery to the destination recorded in `decisions.md` happens after the row exists.
- `GET` never writes (B41), with no exception. A scheduled job is a `POST` route guarded by a `CRON_SECRET` bearer header and called by the host's cron with `curl -X POST`.
- Secrets are read from `process.env` on the server only.

## React hooks

A custom hook gathers React logic with one clear purpose and either removes real repetition or isolates complex behaviour. The number of hooks, the length of a component or a possible future reuse is not a reason on its own ([Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks), "When to use custom Hooks").

- **Reuse first.** Before writing a hook, look for one that already does the job: the same behaviour has one implementation (one style for one thing, A3; repeated code extracted into one module, A11 — a third copy is a defect). The same `useState` call in unrelated components is not such repetition.
- **One consumer is fine** when the hook isolates a whole piece of complex behaviour — a dialog, an upload queue, an animation, the publication flow. Splitting a long component (long functions are split, A16) must make it easier to read; one logical unit per file (B38) does not mean a file for every few lines.
- **Every layer earns its place.** A hook that only passes its arguments on to another hook needs a reason — it sets shared validation rules or narrows the operations it exposes. No parameters, modes or abstractions for a future case (same page, "Keep your custom Hooks focused on concrete high-level use cases").
- **A hook calls hooks.** Its name says the behaviour (`useMediaUpload`, `useDialog`). A function that calls no hook — a calculation, a formatter, a mapping — is a plain function without the `use` prefix (same page, "Hook names always start with `use`").
- **No needless state or effect, in a hook or out of it.** A value derived from props or state is calculated during render; logic caused by one interaction runs in its event handler; an effect only synchronises with an external system ([You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), "How to remove unnecessary Effects").
- **Rules of Hooks and cleanup.** Hooks are called at the top level of a component or another hook, before any early return ([Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)); an effect lists every reactive value it reads as a dependency, and its cleanup stops what it started — listeners, timers, subscriptions ([Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects); listeners removed on unmount, B40). Enforced by ESLint through `eslint-config-next/core-web-vitals`: `react-hooks/rules-of-hooks`, `react-hooks/set-state-in-effect` and `react-hooks/exhaustive-deps` (a warning, blocking under `--max-warnings=0`); no rule is disabled in source (B26).
- **Files.** A hook file is `use-*.js` and lives where its consumers are ([project-structure.md](../architecture/project-structure.md), "Where a file goes" and "Names").
- **In review**, the author says in one sentence what behaviour the hook gathers and what repetition or complexity it removes; every wrapper over a hook is checked the same way.

## Styling (criteria B8–B12)

Tailwind-first styling with one token layer is decision J2 in `docs/architecture/decisions.md`.

- Tailwind utilities first. Every token is declared once in `@theme static` in `app/globals.css` and read either as a utility (`bg-<colour>`, `pt-<spacing>`, `rounded-<radius>`, `text-<role>`, `shadow-<level>`) or as a variable in a CSS Module (`var(--color-<name>)`, `var(--spacing-<name>)`). Only `--font-sans` sits in `@theme inline`; layers, the page padding and the focus ring sit in `:root`. Durations are theme tokens in the `--transition-duration-*` namespace with role names (`duration-control`, `duration-spatial`, `duration-enter`), never Tailwind's numeric steps — the reduced-motion rule zeroes the tokens, not the steps. Tailwind Preflight is imported there once; component styles do not repeat its element resets. What exists and how to map a new page: `docs/design/design-tokens.md` (written with the token layer).
- No arbitrary values and no Tailwind default steps where a token kind exists: `pt-layout-80`, not `pt-[80px]` or `pt-20`; `text-h2`, not `text-[27px]` or `text-2xl`. Exact values stay only where they are bound to geometry (room for a close button, a shadow bleed). A missing token is added after the whole screen is inventoried, not one value at a time; until the design system arrives, each screen adds the tokens it uses (decision J2).
- Spacing between sections is one shared `Section` component (`components/ui/section/section.jsx`, `spacing="regular" | "media" | "none"`, `surface="light" | "blush" | "dark" | "primary"`), never a pair of `section-*` utilities on a `<section>`.
- Naming: scales by value (`--spacing-layout-24`, `--spacing-icon-20`), roles by role (`--spacing-section`, `--spacing-eyebrow-heading`, `--shadow-floating`, `--text-functional`). Units: spacing, radii and shadows in px; text roles and breakpoints in rem. A token never carries a page or section name (`--color-careers-*`, `--text-about-*`); an exception is recorded in `design-tokens.md` when it is made.
- Text is one role class: `text-<role>` sets size, line height, weight and, where the role has one, letter spacing — no separate `leading-*`, `font-*` or `tracking-*` beside it. A size that differs from a role by 8px or 20% or more is a named variant (`text-section-title`). An element takes the role its counterpart reads in the design; a CSS Module sets no text property (`font-size`, `line-height`, `font-weight`, `letter-spacing`).
- Icons take enums: `name={IconName.CLOSE}` and `size={IconSize.SIZE_20}` on the site's `Icon` (the design team's sprite, `components/ui/icon/`), `name={AdminIconName.TRASH}` on the admin's `AdminIcon` (lucide, `components/ui/admin-icon/`); both take `IconSize` (`components/ui/icon/icon-size.js`).
- Interaction states are Tailwind variants on the element: `hover:`, `focus-visible:`, `group-hover:` / `group-focus-visible:` for a child, `aria-pressed:`, `disabled:`, with `transition-colors duration-control ease-smooth` (or `transition-[…]` when more than colours change). Tailwind 4 applies `hover:` only where hover exists, so no `@media (hover: hover)` wrapper. A colour with transparency that one component reads is written in that component — an opacity modifier in the class (`bg-brown/45`) or `color-mix` in its CSS Module, on a grid of 5; only a mix several components read is a role token in `globals.css`.
- A CSS Module only when the styles are driven by animation (opacity, transform, `clip-path`, staged transitions with delays), scroll, a pointer position computed in JavaScript, heavy pseudo-elements, or an exact cascade. A plain colour change on hover or focus is not "pointer state" and goes to Tailwind. An element is styled in one place: a resting state set in a CSS Module beats every Tailwind utility (module rules are outside any cascade layer, utilities are in `@layer utilities`), so its hover cannot live in Tailwind — move the element whole or leave it whole. A pseudo-element whose motion needs a module may take its colour from Tailwind (`before:bg-<role>`) when the module sets no colour on it: the module owns the motion, Tailwind the colour (the button fill, `components/ui/button/`). It sits next to its component (`site-header.module.css`), uses class selectors only, nests nothing (flat selectors, at most two levels in a compound selector). Exception: a module that styles markup a library renders and we cannot class selects its tags and data attributes under one own class, at most two levels (`.content h2`, `.content [data-attribution]`), with values through `var()`. A module never touches a tag globally — `body`, `img`, `:focus-visible` live in the base layer of `globals.css` and nowhere else. No page-level stylesheets.
- No `@apply`. No `!important` except to override a library. No colour literals outside `globals.css` — with one exception: the HTML of an e-mail built in `lib/mail/` sets its colours as named constants with the values of the `globals.css` tokens, because mail clients do not read CSS variables. No physical direction properties — logical only: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `border-s`, `rounded-s-*`; in CSS `margin-inline-start`, `inset-inline-end`, `padding-block`. The rule holds even though no RTL locale is in scope (decision E1): it costs nothing. Code that exists only for right-to-left layouts (mirrored icons or arrow keys, direction-aware positioning) is not written.
- Layout with `flex` and `grid`; no wrapper elements that exist only for decoration (B4); hover, focus and loading states never shift layout (B12).
- Class composition with `clsx`/`cn` (Prettier sorts classes inside them). `cn` is `tailwind-merge` over `clsx`, and `tailwind-merge` knows only Tailwind's default scales: every named theme token that is used as a utility (`px-control-inline`, `gap-gutter`, `text-label`) is also listed in `lib/cn.js`, per scale. A token missing there is not merged against its conflicts (`px-0` no longer cancels `px-control-inline`) and, for `text-*`, is mistaken for a colour.
- Buttons and chips follow the design-system catalogue: `Button` variants are the catalogue's set, named in `components/ui/button/`; a page overrides the resting look through `className`, not a new variant.
- Mobile-first; verify at 375, 768 and 1440.

## Internationalisation

- `lib/i18n/locales.js` is the only list of locales (`{ code, label, shortLabel, dir, isEnabled }`). Every consumer — proxy, switcher, admin tabs, `hreflang`, sitemap — reads it.
- UI strings come from `messages/<locale>.json` via `next-intl`. No inline user-facing text in components.
- Content comes from translation tables with **no fallback**: a public query requires the translation of the requested locale, so an item is shown complete or not shown. Publishing needs every enabled locale complete (the guard is one shared helper, called by every publish action). A locale with `isEnabled: false` is editable in the admin and not served. (A candidate decision; confirm it in `decisions.md`.)
- `<html lang dir>` is set from the locale configuration in the locale layout.

## Data (Prisma)

- Translations are separate tables (`PostTranslation(locale, …)`), not per-language columns and not JSON.
- Slugs are shared across locales and unique per entity; `(entityId, locale)` is the composite primary key of every translation table. `locale` is a `String` column holding a code from the registry, not an enum; the shared zod schema validates it.
- A draft may be incomplete: in a translation row only the primary text (`name`, `title`, `label`, `alt`) is required; other text columns and parent fields filled later are nullable, lists default to empty. An empty input is written as `null`, never as `""` — the form schema normalises it — so "missing" is one condition.
- Inside Next, Prisma is imported only through `lib/db.js`. CLI scripts that run outside Next (`prisma/seed.js`, `scripts/*.js`) are the documented exception: they build their own client on `DATABASE_URL_UNPOOLED` and `$disconnect()`, because `lib/db.js` imports `server-only`. Enums generated by Prisma may be imported directly from `@/prisma/generated/enums`: that module holds plain constants and no client. The generated client in `prisma/generated/` is tool output (TypeScript, git-ignored, rebuilt on install) and is never edited.
- **A module that a CLI script loads imports by relative path only, with the `.js` extension.** `prisma/seed.js` runs in plain Node, which does not know the `@/*` alias of `jsconfig.json`, so everything it reaches uses `../` paths, and so does every module those files import. Inside Next the same files are still imported through the alias. A module that gains a seed consumer switches its imports in the same pull request.
- Files are never stored in the database — only pointers (`publicId` for Cloudinary, an external id for a third-party store).
- A column that holds a Cloudinary pointer is named `publicId` or ends in `PublicId`, and a new one is added to the list the media clean-up reads (`lib/media/media-references.js`); the clean-up stops on a column it does not know.
- Outbox pattern for deliveries to an outside system: `pending → sent | failed`, with `lastError` and cron-driven retry (candidate decision; see `decisions.md`).
- Every admin write goes through the `audit()` helper.
- Queries go through Prisma's query API; `$queryRaw` only with tagged-template parameters (B42). A migration is verified as described under B45.

## Validation and errors

- zod schemas live in `lib/validation/` and are shared by the client form and the server action. The server always re-validates.
- **A file in `lib/validation/<area>/` says in its name what kind of module it is:** a field-name enum ends in `-field.js` (`login-field.js`); an enum of error keys in `-error-key.js` (`field-error-key.js`); an enum of allowed values is named after the values (`form-type.js`, `media-type.js`); a zod schema of one form in `<form>-form-schema.js`, named after the form, not after the table it writes to (`contact-form-schema.js`), or `-schemas.js` for several shared pieces (`shared-schemas.js`); constants and rules in `-limits.js` or `-policy.js` (`character-limits.js`, `file-policy.js`). A helper that builds a schema (`toNullable`) lives in the schema file it serves, not in a file of its own.
- Fail loudly on the server (an error a developer can act on), gracefully for the visitor (a form that keeps its values and shows field errors). No unhandled errors reach the console or the server log (B1).
- **A third-party response body never becomes the message of one of our errors.** An upload or delivery reply can contain personal data, and error messages are logged. Wrap it: a code, a status and an opaque id, never the raw text.
- No magic values (B31): file sizes, rate limits and timeouts are named constants next to the code that uses them, or environment-driven where the environment differs.
- **Logging goes through `lib/logging/logger.js`.** It is the only file in `app/` and `lib/` allowed to call `console`, and ESLint enforces that. A call is `log.info({ event, statusCode }, 'message')` — structured fields first, a short message second — and the fields are named, non-personal values only.

## Formatting and language features

- The linters decide; **no rule is disabled in source** — no `eslint-disable`, no `prettier-ignore` (B26). A wrong rule is changed in the configuration through a pull request.
- Curly braces everywhere a block is implied, even for one line; the only exception is a single-expression arrow function (B27).
- Modern syntax (A1): `?.`, `??`, `toSorted()` / `toReversed()`, `Object.hasOwn`, top-level `await` in scripts.
- A ternary for a value assignment, never nested (A12), and a conditional JSX prop value named in a `const` first, never inline in the prop; return the boolean expression itself (A13); `for…of` or array methods, never an index loop unless the index matters (A15, A17); `map` only when its result is used (B36).
- Modules export `const` bindings only (B37).
- Markdown (`AGENTS.md`, `RUNBOOK.md`, `docs/`) is not hard-wrapped: one line per paragraph and list item. Prettier keeps it so in the files it formats (`proseWrap: never`); `docs/` and `AGENTS.md` are outside Prettier, so there it is kept by hand.

## Comments

- English, only where the logic is not obvious from the code: an invariant, a workaround with its reason, a link to the spec. Do not narrate the code.
- No commented-out code (B34). No `TODO`, `FIXME` or `XXX` comment at all — the lint refuses them (`no-warning-comments`); the work goes into an issue.

## Accessibility

- Every input has a label (visible or `sr-only`); every icon-only button or link has text or `aria-label` (A2); every interactive element is reachable and operable by keyboard; `:focus-visible` is styled once, globally.
- Modal: focus trap, `Escape` closes, focus returns to the trigger. Listeners added in an effect are removed in its cleanup (B40).
- Images have `alt` (translated where it is content); decorative images use `alt=""` (B5); inline `<svg>` carries `width` and `height` (B6); icons and logos are SVG (B7).

## Dependencies

- Adding one is a plan-level decision (ask first). Prefer the platform: `crypto.scrypt` over bcrypt, `fetch` over an HTTP client, Node built-ins over utility packages. One API per job across the codebase (A8); an exception is recorded under A8 in `quality-criteria.md` when it is made.
- A third-party library with a wrapper is imported only inside that wrapper — an ESLint library zone (`no-restricted-imports`) refuses it anywhere else; the zones are listed in `eslint.config.mjs`.
- Versions are exact in `package.json` — no `^`, `~`, `*` (B32); nothing unused stays (B33, enforced by `knip`).
