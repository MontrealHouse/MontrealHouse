# Sprint context

The current state only. This file is read at the start of every agent session (`AGENTS.md` lists it; Claude Code imports it through a local `CLAUDE.md`), so every word in it is paid for in every session. The previous project's copy grew from about 950 to 15,000 words in two months — handoffs added above each other and sprint task tables — and had to be cut back by hand. The limits below keep that from happening:

- **The whole file: at most 1,000 words.**
- **One "Current handoff" section, at most 250 words.** A new handoff replaces it; it is never added above the previous one. Earlier versions stay in git (`git log -p docs/rules/sprint-context.md`); there is no archive file.
- **No copy of the backlog.** Sprints are GitHub milestones (`docs/issues/milestones.json`), tasks are GitHub issues (drafted locally, never committed), owners and statuses are on the board. This file names the current milestone and, in the handoff, the issues in progress — by number, one line each — but never tables of a sprint's tasks, estimates or statuses. When in doubt, GitHub wins: `gh issue list --milestone "<current sprint>"`.
- **"Waiting on the client": one row per open item;** the row is deleted when the item is answered.
- **"Known facts easy to forget": at most ten, one line each.** A fact that stays true for good moves to `RUNBOOK.md` ("Common issues") or into the rule it belongs to, and leaves this list.

## Current handoff — 10 December 2026

- **State:** #1–#4 are merged into `dev`; #4 is closed. Its check at 375, 768 and 1440 px waits for the token layer. #7 (`blocked`) waits for the client's names of the news section and its types.
- **In progress — #5** on `5-feat-add-signed-image-upload`: the signed upload endpoint, the `Icon` and `Badge` components, the locale tabs and the page `/admin/news/new` with the Media and Content cards. Without the news schema, «Зберегти» validates, fills empty alt texts and writes nothing. Frame 02 of the admin Figma file is approved; its spec is `docs/design/admin-screens/02-news-media.md`.
- **Decided for #5:** the media of a news item is one ordered list of up to 25 photos, the first is the cover, no separate cover field (the news model, B1, updated); an empty alt text is filled with the title in the same locale on save; unused Cloudinary files go in a daily sweep, only where the account serves one database (K2), a separate issue; the `cloudinary` SDK signs uploads; icons come from `lucide-react` behind our `Icon` registry; development uses its own Cloudinary account (K1).
- **Reuse:** `components/admin/ui/`, `components/ui/field/`, `components/ui/modal/`, `lib/i18n/date-time-format.js`. `messages/en.json` gets the new `Errors.*` keys with the public forms.
- **Next:** finish #5, reviews in a separate session, the pull request; #7 after the client answers; the cleanup issue after the schema.

## Where the project is

- Four weekly sprints (`docs/issues/milestones.json`): foundation; home page, forms and admin; the rest of the site; launch. The design arrives in parallel, so the client's response time is the main risk.
- Scope: a landing page, a news section with a publication page, a Ukrainian admin for news, Ukrainian and English versions, forms delivered to the client's CRM and by e-mail, the client's third-party scripts, SEO basics and 301 redirects from the old site. Decided: locales (E1), form delivery (F1), the news model (B1), the admin roles (C1); open: design sources (O3), hosting (O4).
- Team: Lesia and Viktor, as in the previous project; the Vercel test project is on Viktor's account, and he adds its secrets. `docs/` is committed (W1); plain JavaScript (A1); `main` ← `dev` ← work branches (W2); Vercel is the test environment with `dev` as its production branch, `main` deploys to the client's hosting (H1).
- Nothing from the client's contract or specification is quoted in `docs/`: the repository may be handed to the client with its history (`docs/README.md`, "Not here, on purpose").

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
| Design approval of the concept and of the home page | The home page, the remaining pages |
| The name of the news section and its types in the design | The schema names and the types screen (B1) |

## Known facts easy to forget

- `gh` needs the `repo` and `project` scopes; without `project`, `gh project item-add` fails and issue queries return an empty project list instead of an error (`gh auth refresh -s project`).
- Exact dependency versions come from `saveExact: true` in `pnpm-workspace.yaml`; `save-exact=true` in `.npmrc` is inert since pnpm 10.
- In PowerShell an unquoted `--` never reaches a script: write `pnpm exec prisma db seed '--' --allow-remote`.
- Prisma 7: `migrate dev` does not regenerate the client (run `pnpm db:generate`), `migrate reset` does not seed (run `pnpm db:seed`), and a running `pnpm dev` keeps the old client until restarted.
- Versions are the current stable of each package on the day of the scaffold; the table and the reasons: `docs/setup/tooling-checklist.md`, "Versions chosen on 4 December 2026".
