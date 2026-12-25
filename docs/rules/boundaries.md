# Boundaries

Project-specific names in this file (environment variables, integration modules) are the ones the stack brings with it; when a decision in `docs/architecture/decisions.md` adds an integration, add its boundary here in the same change.

## NEVER modify

- The managed Next.js block in `AGENTS.md` between `<!-- BEGIN:nextjs-agent-rules -->` and `<!-- END:nextjs-agent-rules -->`. `next dev` rewrites it; edit around it. `AGENTS.md` stays in `.prettierignore` for the same reason.
- `pnpm-lock.yaml` by hand — only through `pnpm add`, `pnpm remove`, `pnpm install`.
- Committed migrations in `prisma/migrations/`. A schema change is a new migration, never an edit of an applied one.
- `.env`, `.env.local` and any file holding secret values. `.env.example` may gain variable **names**.
- Tooling configuration without an approved plan: `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `jsconfig.json`, `commitlint.config.mjs`, `.husky/*`, `.github/workflows/*`, Knip configuration, the `engines` and `packageManager` fields of `package.json`.
- `docs/issues/created.json` — written by `docs/issues/create-issues.py`.
- `node_modules/`.

## NEVER bypass

- **The quality gate** (`verification.md`). No `--no-verify`, no skipping a failing check "because it is unrelated".
- **Server secrets on the client.** `DATABASE_URL`, `CLOUDINARY_API_SECRET`, `CRON_SECRET`, mail passwords and every other secret are server-only. Nothing secret gets a `NEXT_PUBLIC_` prefix. The Cloudinary cloud name may be public. The Cloudinary API key may be returned only by the signing endpoint to a signed-in administrator and sent from the browser to Cloudinary in a signed upload; it must not be exposed through `NEXT_PUBLIC_` or embedded in the static client bundle. The API secret never leaves the server.
- **Signed uploads only.** No unsigned Cloudinary upload presets. The signing endpoint checks admin authorization before issuing a signature.
- **Guarded admin mutations.** Every Server Action and route handler that reads or writes admin data calls the auth guard and validates its input on the server with the shared zod schema.
- **Public form submissions are written to our database first**, then delivered to the destinations recorded in `decisions.md` (decision F1: the client's CRM through its API from the `lib/crm/` adapter, and an e-mail copy). No fire-and-forget call from a form, no third-party form service, no destination that `decisions.md` does not name. (The outbox — `pending → sent | failed`, retried by a scheduled `POST` route — is decision F1.)
- **Locale codes** live only in `lib/i18n/locales.js`. Nothing else hardcodes a locale code or a list of locales. The only exceptions are fixed records of data: the SQL of a migration that inserts translated reference rows, and seed data keyed by locale — and the seed checks its keys against the registry before writing. One exception is code: `app/global-error.js` imports the messages of the default locale statically, because it renders when the root layout has failed and cannot load messages through `next-intl`; its `lang` still comes from the registry.
- **Integration configuration stays out of code.** Endpoint URLs, recipient addresses, external ids and tokens come from environment variables, never from code or docs.
- **Styling rules** (`code-conventions.md`, "Styling"): no `@apply`; no colour literals (hex, rgb, hsl) outside `app/globals.css`, except the named colour constants of the e-mail HTML in `lib/mail/`, which carry the values of the `globals.css` tokens because mail clients do not read CSS variables; no physical direction properties (`margin-left`, `padding-right`, `left:`, `text-align: left`) — logical properties and their Tailwind forms only (`ms-*`, `pe-*`, `start-*`, `text-start`); no page-level stylesheets.
- **No TypeScript files, no separate backend, no `middleware.js`** — Next.js 16 uses `proxy.js`.
- **No `.dev-notes/` in git**, including via `git add -f`.

## ALWAYS do

- Run the four gate commands before a commit, a pull request or "done", and report their exit codes.
- Read `node_modules/next/dist/docs/` before using a Next.js API you are not certain about — this Next.js differs from training data.
- Keep `RUNBOOK.md` true: a new environment variable, service, script or workflow is documented in the same pull request, and nothing is described as available before it is implemented and verified. `RUNBOOK.md` carries no dates — no "checked on", "decided on", "last updated" or release dates: it states the current facts and procedures, and their history lives in git, `CHANGELOG.md` and the release notes. `RUNBOOK.md` is written for whoever receives the repository — the client's technical contact after the hand-over as much as the team today — so it holds only what stays true for them: how the system is built, configured and operated. Not in it: names of team members, whose personal account hosts an environment, who decided what and when, and interim arrangements that end at the hand-over. Those belong in `docs/rules/sprint-context.md` (the current state) or in a developer's `.dev-notes/`. The same test applies to `README.md`, `CONTRIBUTING.md` and `AGENTS.md`.
- Add every new environment variable name to `.env.example`.
- After a schema change: `pnpm db:validate`, a new migration via `pnpm db:migrate:dev --name <name>` on a development database branch, and the entity list in `docs/architecture/overview.md` brought up to date in the same pull request. The pull request itself says in one line what the schema change was.
- Use the admin guard (`lib/auth/guard.js`) in every admin page (`requireAdminPage()`), Server Action, route handler and data access function (`requireAdmin()`). A layout does not protect: it is not re-rendered on navigation, so it may read the session for display only.
- Import Prisma through the singleton `lib/db.js`.
- Put user-visible strings in the i18n messages, never inline in components.
- Leave the tree clean: `AGENTS.md` churn from `next dev` is committed with your work, not reverted.

## ASK before

- Adding, upgrading or removing a dependency.
- Any change to `prisma/schema.prisma` beyond what the current issue specifies.
- Touching `lib/auth/*`, `proxy.js`, session or cookie behaviour.
- Changing `next.config.mjs` (redirects, images, headers, CSP).
- Adding a locale, changing the default locale or the prefix strategy.
- Anything covered by an open question (O-ID) in `docs/architecture/decisions.md`, or an issue labelled `blocked`.
- Renaming or moving files that other issues reference.
- Editing `docs/rules/` or `docs/architecture/decisions.md`.
- Creating or editing a file under `.dev-notes/`. It is allowed only when the developer explicitly names the exact target path and requested operation in the current message. Permission is path-specific and applies only to that request. Never inspect, edit, move or delete other `.dev-notes/` content.
- Deleting anything.
