# Sprint context

The current state only. This file is read at the start of every agent session (`AGENTS.md` lists it; Claude Code imports it through a local `CLAUDE.md`), so every word in it is paid for in every session. The limits below keep it short:

- **The whole file: at most 1,000 words.**
- **One "Current handoff" section, at most 250 words.** A new handoff replaces it; it is never added above the previous one. Earlier versions stay in git (`git log -p docs/rules/sprint-context.md`); there is no archive file.
- **No copy of the backlog.** Sprints are GitHub milestones (`docs/issues/milestones.json`), tasks are GitHub issues (drafted locally, never committed), owners and statuses are on the board. This file names the current milestone and, in the handoff, the issues in progress — by number, one line each — but never tables of a sprint's tasks, estimates or statuses. When in doubt, GitHub wins: `gh issue list --milestone "<current sprint>"`.
- **"Waiting on the client": one row per open item;** the row is deleted when the item is answered.
- **"Known facts easy to forget": at most ten, one line each.** A fact that stays true for good moves to `RUNBOOK.md` ("Common issues") or into the rule it belongs to, and leaves this list.

## Current handoff — 22 December 2026

- **State:** #23 and #34 are merged; `dev` is released to `main` as v0.1.1. Open: #28 and #30 (the client's checks), #32, #36, #39, #40, #41, #60. #60 (the e-mail copy) is on `60-feat-deliver-leads-by-mail`, plan approved; next: the shared attempt logic as a refactoring commit.
- **Plan:** work runs until 25 December. Lesia: #60, then #39. Viktor: the client's checks of #28 and #30, #32.
- **Decided on 22 December:** the e-mail copy goes over SMTP (port 465) through Resend from `website@notifications.montreal.ua`; the recipient comes from the environment. Lesia holds the Resend account until the hand-over. The live site will run on the client's own server; the hosting records and the retry schedule are a separate task.
- **Open:** «A React form was unexpectedly submitted» (`site-design-findings.md`, "Open"); #39; the #17 checks — autofill and the trap field, a screen reader on the form errors, an unreachable database; the pg warning «client.query() when the client is already executing a query», source not found; the landing on the Vercel test environment with Neon `dev` data is not checked yet (#37); «Deploy to Vercel» fails on `dev`. `dev` has no branch protection; local branches are deleted by hand.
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
| The two CRM lead-source codes (form ids), the building id, and one checked delivery with the client's developer | Switching on the CRM delivery (F1), #40 |
| DNS records for `notifications.montreal.ua` and consent to the sender | Sending the e-mail copy from the live site, #60 |
| The Binotel and analytics checks on the test domain | #28, #30 |
| Design approval of the home page | The home page, the remaining pages |

## Known facts easy to forget

- `gh` needs the `repo` and `project` scopes; without `project`, `gh project item-add` fails and issue queries return an empty project list instead of an error (`gh auth refresh -s project`).
- Exact dependency versions come from `saveExact: true` in `pnpm-workspace.yaml`; `save-exact=true` in `.npmrc` is inert since pnpm 10.
- In PowerShell an unquoted `--` never reaches a script: write `pnpm exec prisma db seed '--' --allow-remote`.
- Prisma 7: `migrate dev` does not regenerate the client (run `pnpm db:generate`), `migrate reset` does not seed (run `pnpm db:seed`), and a running `pnpm dev` keeps the old client until restarted.
- Versions are the current stable of each package on the day of the scaffold; the table and the reasons: `docs/setup/tooling-checklist.md`, "Versions chosen on 4 December 2026".
