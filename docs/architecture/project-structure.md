# Project structure

Where a new file goes. The rule decides by **who imports the file**, not by what kind of file it is.

Next.js leaves the organisation of project files to the team: "Next.js is unopinionated about how you organize and colocate your project files" (installed guide `node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`, section "Organizing your project"). This project follows the strategy "Store project files outside of `app`": `app/` holds routes only.

## Top level

```text
app/          routes only: page, layout, route, error, not-found, loading; plus globals.css and fonts
components/   React components and the client-side hooks and helpers that belong to them
  ui/           primitives shared by the public site and the admin (Button, Input, Select, Modal…),
                and site blocks that more than one public page renders (ui/contacts/, ui/reveal/)
  layout/       the public site shell: header, footer, locale switcher
  forms/        public forms
  home/         the homepage: one folder per section plus shared/
  <page>/ …     one folder per public page, the same shape as home/
  admin/        admin screens; admin/ui/ for blocks only the admin uses
lib/          shared logic and all server code, grouped by topic
messages/     UI strings per locale
prisma/       schema, migrations, seed; prisma/generated/ is tool output
public/       static files
scripts/      one-off Node scripts
```

## Where a file goes

| Who imports it | Where it lives | Example |
| --- | --- | --- |
| One component | Next to it, in the same folder | `components/home/metrics/box-tiles.js` used by `metric-visual.jsx` |
| Several components of one section | That section's folder | `components/home/stories/story-filter.js` |
| Several sections of one page | `components/<page>/shared/` | `components/home/shared/home-media.js` |
| Several pages, UI code | `components/ui/` | `components/ui/use-control-id.js` |
| Several areas, logic without UI | A topic folder in `lib/` | `lib/ui/focus.js`, `lib/site/navigation.js` |
| Server code (database, session, Server Action, `server-only`, `next/headers`) | Always `lib/<domain>/`, even with one consumer | `lib/auth/session.js`, `lib/auth/login-action.js` |

When a second consumer appears outside the folder, the file moves up one level in the same pull request. Server code never sits under `components/`.

## When to create a folder

- **A page folder** (`home`, `about`, `projects`): one subfolder per section, always, named after the section's `messages` namespace (`Home.whyUs` → `why-us/`). No loose files at the page root; shared files go to `shared/`.
- **A library folder** (`components/ui`, `components/admin/ui`): a component gets its own folder when it has any companion — its CSS Module, a hook, a helper, an enum or data file, or a private sub-component (`components/ui/select/`, `components/ui/icon/`). Components that are the same thing in different forms, or a thing and a collection of it, share one folder even when each has consumers of its own (the card variants in `components/ui/card/`; a card and its grid). A component that only uses another one (a button with an icon) does not make them a family. In `components/ui` every base component has its own folder from its first file (`components/ui/button/button.jsx`): the design tokens bring a style module or an enum of variants to nearly each of them, and the folder is then already there. In `components/admin/ui` a component that is a single file stays flat.
- **Inside a component or section folder:** no `hooks/`, `helpers/` or `lib/` subfolders while the folder has up to about eight files. When it grows past that, split by part of the unit (`metrics/visuals/`), not by kind of file.
- **A folder with many files of one kind is fine** when every name says what it belongs to (`components/ui/icon/`, `prisma/migrations/`). Split on mixed kinds, not on count.
- **A component's style module may serve a sibling that is the same control in another element** (`components/ui/button/button-classes.js` imported by `components/ui/link-button/link-button.jsx`). The module stays in the folder of the component it belongs to. So do the enums of a component's props, which its consumers import from its folder (`components/ui/icon/icon-name.js`). Any other file with a consumer outside its folder still moves up one level.

## The root of `lib/`

Only the app-wide files: `cn.js`, `db.js`, `env.js`, `fonts.js`. Everything else sits in a topic folder: `admin/` (the shared admin chain: create, update with the version check, publication, delete, positions — an entity folder only configures it), `auth/`, `errors/`, `helpers/`, `i18n/`, `logging/`, `server/` (only the wrappers of the server entry points — `withAction`, `withFormAction`, `withRoute`), `site/` (public-site configuration), `ui/` (browser helpers used by several areas), `validation/` (zod schemas, the field-name enums and the rules built on them — shared by the browser and the server, no `server-only` code), `media/` and `cloudinary/` (the media layer and the one adapter that knows the provider), `mail/` (the one module that knows the transport), and one folder per content entity (`lib/<entity>/` — the queries, the entity configuration, one Server Action per file). An entity folder may hold a module the browser imports too — then it has no `server-only`.

## Names

- Files and folders are kebab-case; a file is named after what it exports (`site-header.jsx` → `SiteHeader`).
- No `index.js` and no barrel re-exports: import from the file that defines the thing.
- Hooks are `use-*.js`, data files `*-data.js`, an enum file is named after the enum.
- A file in `lib/validation/<area>/` says in its name what kind of module it is: `-field.js`, `-error-key.js`, `<form>-form-schema.js` or `-schemas.js`, `-limits.js`, `-policy.js` (`docs/rules/code-conventions.md`, "Validation and errors").
- No `lib/` folder inside `components/`: in `lib/` the name means shared logic and server code.

## Moving files

A move is its own commit: `git mv` plus import rewrites, no other change. Check besides the imports:

- **`@reference` in CSS Modules** is a relative path to `app/globals.css` (`@reference '../../../app/globals.css'`); one folder deeper needs one more `../`.
- **Paths in tool configuration:** `eslint.config.mjs` (library zones, `no-console` exceptions, complexity caps), `knip.json` (entries), `next.config.mjs` (`lib/i18n/request.js`).
- **Paths in docs:** `docs/design/*-findings.md`, open issues. Dated reviews in `docs/reviews/` stay as written.
- A commit with many files needs the pre-commit hook's `--max-arg-length` (`RUNBOOK.md`, the paragraph on Husky and lint-staged).

## Private folders and Tailwind

Tailwind 4 scans every project file except those listed in a `.gitignore`; it does not read the global gitignore or `.git/info/exclude`. A class quoted in notes or docs therefore lands in the CSS, and a malformed one (`var(--text-*)`) breaks `pnpm dev`. Each developer keeps a `.gitignore` containing `*` inside `.dev-notes/`. `docs/` is committed, so it is excluded in `app/globals.css` with `@source not "../docs";`.

## Examples

| New file | Where |
| --- | --- |
| A new section on a public page with a card and a data file | `components/<page>/<section>/` — the section component, its CSS Module, `<section>-data.js`, the card |
| A hook used by two sections of the same page | `components/<page>/shared/use-….js` |
| A `ui` primitive with its own hook (`Combobox`) | `components/ui/combobox/combobox.jsx`, `use-combobox.js` |
| The blocks every admin list uses (`DataTable`, `TableToolbar`, `TablePagination`) | `components/admin/ui/table/` — one topic folder; inside it a component with companions has its own folder (`table/row-actions-menu/`) |
| The admin screens of one entity | `components/admin/<entity>/` — the form and its cards, the columns, the row actions |
| A form piece or hook several admin entities use | `components/admin/ui/` — `publication-form/`, `locale-tabs/`, `use-slug-from-title.js` |
| A zod schema shared by a form and its Server Action | `lib/validation/<entity>/<entity>-schemas.js`, with `-field.js`, `-error-key.js`, `-limits.js` beside it; shared by several entities — the `lib/validation/` root |
| A server helper used only by the auth code | `lib/auth/<name>.js` |
| The public queries of one entity and the modules beside them | `lib/<entity>/published-queries.js`, `revalidate-public-<entity>-paths.js` |
| Seed data of one entity | `prisma/seed-<entity>.js`, called by `prisma/seed.js`; relative imports with `.js` only, because the seed runs in plain Node |
| The one module that talks to an outside service | `lib/mail/transport.js`, `lib/cloudinary/sign-upload.js` — and an ESLint zone that refuses the library anywhere else |
| A request check several scheduled routes share | `lib/server/cron-request.js` (`isCronRequest`: the `CRON_SECRET` bearer header) |
| Static files a script copies from a package | `public/<folder>/`, copied by `scripts/<copy-script>.js` and committed; the package stays a dev dependency |
