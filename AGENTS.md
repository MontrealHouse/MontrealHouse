<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# MontrealHouse — instructions for coding agents

This file is the shared entry point for every coding agent working in this repository. Codex reads it directly; Claude Code loads it through a local `CLAUDE.md`. It is deliberately short: the rules, the architecture and the backlog live in `docs/`, and this file says where. The block above (once `next dev` has written it) is owned by `next dev` and is never edited by hand.

## Read these before the first change of a session

1. `docs/rules/RULES.md` — the hard rules.
2. `docs/rules/work-format.md` — plan → approval → delivery in the developer's chosen mode.
3. `docs/rules/boundaries.md` — never modify / never bypass / always / ask.
4. `docs/rules/code-conventions.md` and `docs/rules/quality-criteria.md` — how code is written and reviewed: files, naming, styling, security, with the IDs a review cites.
5. `docs/architecture/decisions.md` — binding decisions and open questions (O-IDs). An open question is never answered by guessing.
6. `docs/rules/sprint-context.md` — where the project is right now.

Read on demand: `docs/rules/official-sources.md` before explaining or justifying anything — an argument names its source; `docs/rules/development-flow.md` (branches, commits, pull requests) and `docs/rules/verification.md` (the gate) before a commit or a pull request; `docs/design/README.md` before any UI work; `docs/architecture/overview.md` for the structure and the data model; `docs/architecture/project-structure.md` before creating a file or a folder; `docs/issues/README.md` for the backlog; `RUNBOOK.md` for environments, secrets and operations.

## The project in one paragraph

The website of the Montreal residential complex in Kyiv (`montreal.ua`): a landing page of ten blocks, a news section (a publication page, with the latest items in a slider on the landing page) and an admin in Ukrainian where the client's team manages news with types it manages itself, with an ordered photo list (the first photo is the cover) and Ukrainian and English text (decision B1). Two locales, Ukrainian by default and English (decision E1). Form submissions are stored in our database first and then delivered to the client's CRM and by e-mail (decision F1). Two developers, Lesia and Viktor, four sprints (`docs/issues/milestones.json`). The public design comes from the client's designers in parallel with the development; the admin follows the admin design in the Figma file "MontrealHouse Admin Panel" (`docs/design/README.md`).

## Stack and commands

Next.js 16 App Router, React 19, **plain JavaScript** (no `.ts`/`.tsx`, no `tsconfig.json`; `jsconfig.json` gives the `@/*` alias), Tailwind CSS 4 through the Turbopack loader (`@tailwindcss/turbopack`), Prisma 7 on PostgreSQL (Neon; locally in Docker), Cloudinary, `next-intl`. pnpm 12.26.0 (`packageManager`), Node 26.14.0 (`.nvmrc`, `nvm use`).

```bash
pnpm install --frozen-lockfile
pnpm db:up               # local PostgreSQL and Mailpit in Docker, settings from .env.local
pnpm db:migrate:deploy   # apply the committed migrations to the local database (also what CI runs)
pnpm dev                 # http://localhost:3000

pnpm lint                # the gate: all four, exit 0, before a commit or PR
pnpm format:check        # `pnpm format` writes
pnpm knip
pnpm build

pnpm db:validate
pnpm db:migrate:status   # 0 and «up to date» once the migrations are applied; 1 while one is pending — run db:migrate:deploy first
pnpm db:migrate:dev --name <migration-name>
pnpm db:seed             # create the reference rows the admin needs (the news types); a rerun changes nothing
pnpm admin:account       # create an administrator or set a new password; refuses a non-local database without --allow-remote
```

There is no test framework. Verification is the gate plus a manual check at `http://localhost:3000`; never claim tests passed.

## Facts that are easy to get wrong

- Next.js 16 renamed `middleware.js` to `proxy.js` (`export function proxy`). Read `node_modules/next/dist/docs/` before using an API you are unsure of.
- Tailwind 4 has no `tailwind.config.js`; tokens live in `app/globals.css` under `@theme static` and `:root`. Prettier sorts classes, reads that file, and treats `clsx`/`cn` as class functions. Styling rules: `docs/rules/code-conventions.md`, "Styling" — no `@apply`, no colour literals outside `globals.css`, logical CSS properties only.
- `prisma/schema.prisma` holds the datasource and the models, with translations in separate tables; the generated client in `prisma/generated/` is tool output. Prisma CLI reads `.env.local` through `prisma.config.mjs`. Locally the database runs in Docker on the port given by `DB_PORT` in `.env.local`, and both `DATABASE_URL` and `DATABASE_URL_UNPOOLED` point to it. On Neon, `DATABASE_URL` is the pooled host for the app and `DATABASE_URL_UNPOOLED` the direct host the CLI uses, both with `sslmode=require`.
- Cloudinary: everything that knows Cloudinary lives in `lib/cloudinary/`, and an ESLint rule keeps it there. Admin uploads go from the browser straight to Cloudinary with a signature from the admin signing endpoint; the API key reaches the browser only in that response to a signed-in administrator; the secret never leaves the server. Unsigned presets are forbidden.
- `dev` is the test environment: after a green CI run, a workflow deploys it to Vercel as that project's production deployment (decision H1). `main` receives `dev` for a release and deploys to the client's hosting, which is not set up yet (open question O4). Work branches have no deployments.
- Locales are `uk` (the default, without a prefix) and `en` (under `/en`); there is no RTL (decision E1). The admin interface is Ukrainian only, with two roles, `superadmin` and `marketing`, checked as permissions rather than role names (decision C1).
- The CRM is reached only through `lib/crm/`, and only from `lib/outbox/deliver-to-crm.js` (an ESLint zone). Its credentials exist only in the production environment; locally a stub answers instead, and on the Vercel test environment the CRM variables stay unset, so submissions stay `pending` (decision F1).
- `AGENTS.md` is in `.prettierignore` because `next dev` rewrites the managed block at the top. `CLAUDE.md` is not committed: a developer who works with Claude Code copies `docs/templates/CLAUDE.md` from the team's template repository `LesiaUKR/nextjs-js-project-template` to the root, where it stays local (it is also in `.prettierignore`, so a local file never changes the gate).
- `.dev-notes/` is an optional, per-developer private folder and may not exist in every checkout. When present, it is ignored through that developer's global gitignore. Agents do not create, enumerate or modify it by default; they may create or edit only an exact path explicitly authorized in the developer's current message. It is never listed in the repository's `.gitignore`, committed or treated as a shared source of truth.
- Commits follow Conventional Commits (Husky + commitlint); pull request titles are checked by a workflow. `RUNBOOK.md` is the operational source of truth and must stay accurate: never describe an endpoint or integration as available before it is implemented and verified.

## Non-negotiables (the full list is `docs/rules/RULES.md`)

- No implementation without a plan the developer approved.
- The four gate commands pass before a commit, a pull request or "done".
- No git write operations unless asked in that message; never force-push `main` or `dev`; never `--no-verify`; no AI attribution trailers.
- Secrets stay server-side and out of the repository, docs and chat; nothing secret under `NEXT_PUBLIC_`.
- Decisions in `docs/architecture/decisions.md` are binding; open questions are asked, not guessed.
- English in the repository; the developer's language in the conversation.
- Code meets `docs/rules/quality-criteria.md`; a review finding cites the ID.

## Work format in one line

A task starts with a plan the developer approves; after approval the developer's mode applies — step by step with confirmation, or the agent implements the whole plan and reports; the gate runs before "done"; git write operations only when asked; the repository is written in English, the conversation happens in the developer's language.
