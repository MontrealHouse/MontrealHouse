# Sprint context

The current state only. This file is read at the start of every agent session (`AGENTS.md` lists it; Claude Code imports it through a local `CLAUDE.md`), so every word in it is paid for in every session. The previous project's copy grew from about 950 to 15,000 words in two months — handoffs added above each other and sprint task tables — and had to be cut back by hand. The limits below keep that from happening:

- **The whole file: at most 1,000 words.**
- **One "Current handoff" section, at most 250 words.** A new handoff replaces it; it is never added above the previous one. Earlier versions stay in git (`git log -p docs/rules/sprint-context.md`); there is no archive file.
- **No copy of the backlog.** Sprints are GitHub milestones (`docs/issues/milestones.json`), tasks are GitHub issues (drafted locally, never committed), owners and statuses are on the board. This file names the current milestone and, in the handoff, the issues in progress — by number, one line each — but never tables of a sprint's tasks, estimates or statuses. When in doubt, GitHub wins: `gh issue list --milestone "<current sprint>"`.
- **"Waiting on the client": one row per open item;** the row is deleted when the item is answered.
- **"Known facts easy to forget": at most ten, one line each.** A fact that stays true for good moves to `RUNBOOK.md` ("Common issues") or into the rule it belongs to, and leaves this list.

## Current handoff — 6 December 2026

- **State:** the Next.js 16 scaffold with the shared tooling is on `main` and `dev` (CI green); Sprint 1 issues #1–#5 are on GitHub. The Vercel deploy workflow fails until `VERCEL_TOKEN` is added; the Neon project is not created yet, local work runs on Docker.
- **In progress:** #1 on branch `1-feat-logger-errors-wrappers`, gate green, not committed: the logger with its field policy, the error classes, `withRoute` with `GET /api/health`, `instrumentation.js`, the error pages, the locale registry, `LOG_LEVEL` in `.env.example` and `RUNBOOK.md`. The action wrapper, `AuthError`, the result helpers and `zod` moved to #4. Left: the browser check of the error pages, the issue edits and comments on #1 and #4 (the "Development logging" item moves to #4), the commit, the pull request.
- **Next:** #2 and #3 after #1 is merged.

## Where the project is

- Four weekly sprints (`docs/issues/milestones.json`): foundation; home page, forms and admin; the rest of the site; launch. The design arrives in parallel, so the client's response time is the main risk.
- Scope: a landing page, a news section with a publication page, a Ukrainian admin for news, Ukrainian and English versions, forms delivered to the client's CRM and by e-mail, the client's third-party scripts, SEO basics and 301 redirects from the old site. Decided: locales (E1), form delivery (F1), the news model (B1), the admin roles (C1); open: design sources (O3), hosting (O4).
- Team: Lesia and Viktor, as in the previous project; the Vercel test project is on Viktor's account, and he adds its secrets. `docs/` is committed (W1); plain JavaScript (A1); `main` ← `dev` ← work branches (W2); Vercel is the test environment with `dev` as its production branch, `main` deploys to the client's hosting (H1).
- Nothing from the client's contract or specification is quoted in `docs/` — no terms, payment or acceptance dates, approval windows: the repository may be handed to the client with its history. Those live in each developer's `.dev-notes/`.

## Waiting on the client

Drop a row when it is answered.

| What | Blocks |
| --- | --- |
| Confirmation that the client's hosting runs a permanent Node.js 26 LTS process with SSH and TLS | Hosting decision (O4), the deployment |
| English texts of all pages and the date they arrive | The English version |
| The final list of analytics events | Analytics |
| The address of the 3D floor-plan module and how it opens | The "Choose an apartment" block |
| Visual materials, rights and web licences of the brand fonts | The design, every UI task |
| The news items to migrate; confirmation of the locale scheme, of the redirect of old `/ru/*` addresses to the Ukrainian pages and of the news slug map (decision E1) | The redirects issue and the migration |
| The CRM API token, over a secure channel | Switching on the CRM delivery (F1) |
| Phone confirmation for the client's mailbox, to register Neon on the client's account | The Neon project (D1); local work continues on Docker |
| Design approval of the concept and of the home page | The home page, the remaining pages |
| The name of the news section and its types in the design | The schema names and the types screen (B1) |

## Known facts easy to forget

- `gh` needs the `repo` and `project` scopes; without `project`, `gh project item-add` fails and issue queries return an empty project list instead of an error (`gh auth refresh -s project`).
- Exact dependency versions come from `saveExact: true` in `pnpm-workspace.yaml`; `save-exact=true` in `.npmrc` is inert since pnpm 10.
- In PowerShell an unquoted `--` never reaches a script: write `pnpm exec prisma db seed '--' --allow-remote`.
- Prisma 7: `migrate dev` does not regenerate the client (run `pnpm db:generate`), `migrate reset` does not seed (run `pnpm db:seed`), and a running `pnpm dev` keeps the old client until restarted.
- A `DATABASE_URL_UNPOOLED` set in the terminal wins over `.env.local` for the Prisma CLI: before `migrate dev` or `migrate reset` check that the `Datasource` line names the local database, and remove the variable after every command against a remote one.
- `.dev-notes/` is each developer's private folder, ignored globally; shareable material goes to `docs/`.
- Versions are chosen as the current stable of each package on the day of the scaffold: the table and the reasons are in `docs/setup/tooling-checklist.md`, "Versions chosen on 4 December 2026" (Node.js 26 LTS, pnpm 12, Next.js 16.5, Prisma 7.10, ESLint 10).
