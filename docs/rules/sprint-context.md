# Sprint context

The current state only. This file is read at the start of every agent session (`AGENTS.md` lists it; Claude Code imports it through a local `CLAUDE.md`), so every word in it is paid for in every session. The limits below keep it short:

- **The whole file: at most 1,000 words.**
- **One "Current handoff" section, at most 250 words.** A new handoff replaces it; it is never added above the previous one. Earlier versions stay in git (`git log -p docs/rules/sprint-context.md`); there is no archive file.
- **No copy of the backlog.** Sprints are GitHub milestones (`docs/issues/milestones.json`), tasks are GitHub issues (drafted locally, never committed), owners and statuses are on the board. This file names the current milestone and, in the handoff, the issues in progress — by number, one line each — but never tables of a sprint's tasks, estimates or statuses. When in doubt, GitHub wins: `gh issue list --milestone "<current sprint>"`.
- **"Waiting on the client": one row per open item;** the row is deleted when the item is answered.
- **"Known facts easy to forget": at most ten, one line each.** A fact that stays true for good moves to `RUNBOOK.md` ("Common issues") or into the rule it belongs to, and leaves this list.

## Current handoff — 16 December 2026

- **State:** #1–#5, #13 and #15–#21 are merged into `dev`. #7 is in progress on `7-feat-add-news-schema-and-admin-list`. The renderer of #13 waits on local branch `13-feat-add-rich-text-editor` for #24.
- **Plan:** work runs 15–25 December. Lesia: #7, then #23 (choose the mail library first), #24, #37, #27. Viktor: #22, #25–#26, #31.
- **Decided on 15 December:** one token layer for the site and the admin; site icons from the designers' sprite, admin icons from lucide. The form stops spam with a trap field and a limit per address, without a time check, and checks its fields on submit.
- **Decided on 16 December:** the news types are a dictionary both roles manage (screen in #7), so #7 waits for nothing; marketing also unpublishes and deletes news, accounts stay superadmin-only; no public news list page — the landing slider is the list (#37, Sprint 3); from the admin prototype only the look is taken, carried into Figma on the site's tokens.
- **Check at the start of #7:** autofill leaves the form's trap field empty; a screen reader reads the form errors; an unreachable database shows the general error.
- **Open:** «A React form was unexpectedly submitted» (`site-design-findings.md`, "Open"); the browser check of the editor on `/admin/news/new`; #39; what the admin "Огляд" page shows.
- **Blocked:** the integrations and the launch tasks wait for the client.
- **Before production:** the development Cloudinary account is in fixed folder mode, so uploads are signed with `folder`; check the client's account before connecting it.

## Where the project is

- Four weekly sprints (`docs/issues/milestones.json`): foundation; home page, forms and admin; the rest of the site; launch. The design arrives in parallel, so the client's response time is the main risk.
- Scope: a landing page, a news section with a publication page, a Ukrainian admin for news, Ukrainian and English versions, forms delivered to the client's CRM and by e-mail, the client's third-party scripts, SEO basics and 301 redirects from the old site. Decided: locales (E1), form delivery (F1), the news model (B1), the admin roles (C1); open: design sources (O3), hosting (O4).
- Team: Lesia and Viktor; the Vercel test project is on Viktor's account, and he adds its secrets. `docs/` is committed (W1); plain JavaScript (A1); `main` ← `dev` ← work branches (W2); Vercel is the test environment with `dev` as its production branch, `main` deploys to the client's hosting (H1).
- Nothing from the client's contract or specification is quoted in `docs/`: the repository may be handed to the client with its history (`docs/README.md`, "Not here, on purpose").

## Waiting on the client

Drop a row when it is answered.

| What | Blocks |
| --- | --- |
| Confirmation that the client's hosting runs a permanent Node.js 26 LTS process with SSH and TLS | Hosting decision (O4), the deployment |
| English texts of the legal documents and the news, and the date they arrive | The English legal pages and news |
| The final list of analytics events | Analytics |
| The address of the 3D floor-plan module and how it opens | The "Choose an apartment" block |
| Visual materials, rights and web licences of the brand fonts | The design, every UI task |
| The news items to migrate; confirmation of the locale scheme, of the redirect of old `/ru/*` addresses to the Ukrainian pages and of the news slug map (decision E1) | The redirects issue and the migration |
| The CRM API token, over a secure channel, and the CRM integration document | Switching on the CRM delivery (F1), #40 |
| The Binotel, G+ widget and analytics scripts or identifiers | #28, #29, #30 |
| Design approval of the home page | The home page, the remaining pages |

## Known facts easy to forget

- `gh` needs the `repo` and `project` scopes; without `project`, `gh project item-add` fails and issue queries return an empty project list instead of an error (`gh auth refresh -s project`).
- Exact dependency versions come from `saveExact: true` in `pnpm-workspace.yaml`; `save-exact=true` in `.npmrc` is inert since pnpm 10.
- In PowerShell an unquoted `--` never reaches a script: write `pnpm exec prisma db seed '--' --allow-remote`.
- Prisma 7: `migrate dev` does not regenerate the client (run `pnpm db:generate`), `migrate reset` does not seed (run `pnpm db:seed`), and a running `pnpm dev` keeps the old client until restarted.
- Versions are the current stable of each package on the day of the scaffold; the table and the reasons: `docs/setup/tooling-checklist.md`, "Versions chosen on 4 December 2026".
