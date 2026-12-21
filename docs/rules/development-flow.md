# Development flow

## Branches

- `main` — production. Receives merges from `dev` only, after client approval.
- `dev` — integration branch; the client reviews it on the stable dev deployment. Every feature pull request targets `dev`.
- Work branches start from `dev` and are named `<issue>-<type>-<short-slug>`: `2-feat-add-token-layer`, `6-feat-add-prisma-schema`, `31-fix-locale-switcher-path`. One issue per branch.
  - `<issue>` is the GitHub number without `#`. It goes first so branches group by issue, `git branch --list '6-*'` finds yours, and GitHub links the branch to the issue.
  - `<type>` is one of the commit types, and only these: `feat`, `fix`, `chore`, `docs`, `refactor`, `ci`. Not `feature`, not `bugfix`.
  - `<short-slug>` starts with a verb where there is one to use (`add-`, `fix-`, `remove-`, `rename-`) and stays within five or six words. Do not paste the issue title in full — the number already points at it.
- **A work branch never tracks `dev` or `main`.** Create it from an up-to-date local `dev` — `git switch dev`, `git pull`, `git switch -c <branch>` — never from `origin/dev` or `origin/main`: a branch started from a remote branch tracks it by default (`branch.autoSetupMerge`, default `true`, `git help config`), and a push from GitHub Desktop or the editor's Sync, or `git push` with `push.default=upstream`, then lands straight in `dev` or `main` (with the default `push.default=simple` a plain `git push` refuses, because the names differ). Right after creating the branch run `git status -sb`: the first line shows the branch name alone, without `...origin/dev` or `...origin/main`. If it shows one, run `git branch --unset-upstream` before anything else. The first push sets the branch's own upstream: `git push -u origin <branch>`. Each developer also sets `git config --global branch.autoSetupMerge simple`, so a new branch tracks a remote branch only when the names match.
- **A branch without an issue number** is allowed only for `chore` and `docs` work that has no ticket and never will: `chore-pin-devdeps`, `docs-fix-runbook-typo`. Anything a reviewer might need context for gets an issue first — the number is what makes the work findable six weeks later.
- If an issue builds on another issue's unmerged branch, base on that branch and say so in the pull request — never wait for a merge. If the dependency merged meanwhile, merge `dev` into your branch (no rebase of shared branches).
- Branch protection and CI on `main`/`dev` are set up in the first sprint. Until then the rules above are discipline, not enforcement.

First local setup: `git fetch origin && git switch dev` — a fresh checkout may have only `main` locally. `dev` is created from `main` right after the first commit of the repository (decision W2). Put `.dev-notes/` in your global gitignore (`git config --global core.excludesFile`), not in the repository's.

## Commits

Conventional Commits 1.0.0 (`CONTRIBUTING.md`), enforced by commitlint: `<type>(<scope>)[!]: <description> <task code>`.

- The type is one of `feat`, `fix`, `chore`, `docs`, `refactor`, `ci` — the same six as in branch names.
- Scopes: seven, by the large parts of the site, in `commitlint.config.mjs` — `site` (public pages, layout, locales, SEO), `admin` (admin, sign-in and roles, news, media), `forms` (forms, outbox, CRM, mail), `db` (schema, migrations, seed), `core` (logger, errors, wrappers, shared `lib/` modules), `ci` (workflows, deployment, tooling), `docs` (`docs/`, `README`, `RUNBOOK`, `AGENTS.md`). The scope is optional: a change that spans several parts goes without one. A new scope is added through a pull request only when none of the seven fits.
- The header ends with the task code (`s1-12`; `s0-0` for work without a task), checked by the local `header-task-code` rule in `commitlint.config.mjs`. The rule accepts a bounded range of sprints; a new sprint beyond it widens the range first (see `docs/issues/README.md`, "Creating issues").
- The header is at most 100 characters; a pull request title has the same shape and no length limit.
- Small, self-contained commits, and **every commit is a working state on its own**: at that commit the four gate commands exit 0 and the app starts. A commit is a slice together with its consumer — a helper with the code that imports it, a dependency with the code that reads it — never a layer cut out for a tidy history; a slice that cannot pass alone goes into the next commit. Before an agent proposes a series of commits, it checks the state of each one in a temporary worktree with the full gate. No `wip` commits on a branch that will be reviewed without squashing.
- **Size.** A commit is one logical change (Git, SubmittingPatches, "Make separate commits for logically separate changes"). The numbers are a check, not a hard limit (Google Engineering Practices, "Small CLs", "What is Small?"): about 100 changed lines is a good size; a commit over about **15 files or 400 changed lines of code** is split, or the plan says why it cannot be. A refactoring goes in its own commit before the feature that needs it ("Separate Out Refactorings"). Not counted: deleted files, generated files (`pnpm-lock.yaml`, migration SQL), and a mechanical rename or move made by a tool, which goes in a commit of its own with nothing else in it. The plan lists its commits with their files, and before the handover the agent checks the staged size with `git diff --cached --stat`.
- **The body is a bullet list**, never a prose paragraph: one item per change, with its visible result; a decision, a rule or a criterion is named in words, without its id — a commit outlives `docs/`, as a pull request does. Written by the method of [simplified-technical-english.md](simplified-technical-english.md) — plain words, the active voice, one idea per item, no item longer than about 20 words and never over 100 characters (commitlint refuses a longer body line). Example: `- ids come from the database: uuid with DEFAULT uuidv7() on PostgreSQL 18`. A one-line change may go without a body.
- **Trailers: none.** Do not add AI co-author lines, "generated with" lines or tool signatures to commits or pull request descriptions in this repository.
- Hooks are never bypassed (`--no-verify`).
- **How an agent hands over git work.** The developer runs every git command themselves. The agent gives each command in its own code block (`git add` with all the files of the commit on one line, `git push` separately), so each can be copied on its own; the commit message is given as plain text in a block of its own for the commit window of the editor, never as a `git commit -m` command. The full message — header and body — is printed in the same reply as the commands, every time the handover is given or changed; a reference to an earlier reply is not a handover.

## Pull requests

- Title: conventional, same format as a commit, task code included (checked by `.github/workflows/commit-messages.yml`, together with every commit of the pull request).
- Body: the template in `.github/PULL_REQUEST_TEMPLATE.md` — what changed, and under **Validation** the gate commands run with their result, the manual checks done, and what is not covered. Add `Closes #<issue>` (`Part of #<issue>` for one pull request of several).
- **The body is written for whoever reads the repository later**, the client's technical contact after the hand-over included; `docs/` may not travel with the code, the pull request does. So the body carries:
  - no names of developers, no `@` mentions of team members, no "for <name>" notes;
  - no internal ids — decisions, open questions, quality criteria, plan steps, review findings — and no references to files under `docs/`; every decision and rule is named in words;
  - nothing about changes to the team's own rules or agent tooling that travel in the same pull request — the product and the code only.

  The task code stays in the title (the title check requires it), and the GitHub issue reference stays at the end.
- Target `dev`. Squash-merge; the final title stays conventional.
- **A pull request with a migration** is not done at the merge. The test database on Neon gets no migration from CI or from the Vercel deployment: after the merge into `dev` and the green deployment, the developer applies it with `pnpm db:migrate:deploy` against the `dev` database and checks `pnpm db:migrate:status` (`RUNBOOK.md`, "Deployment and rollback"). A migration that removes or renames a column waits for the deployment; one that only adds is safe in either order. The pull request body names the migration and this step, and the agent reminds the developer of it before the push, at the merge and in the handoff of any branch that adds a migration.
- Nothing foreign travels in a pull request: work that belongs to another issue is left out and raised as a follow-up issue.
- Review by the other developer before merge (`CODEOWNERS` applies). The review checks the diff against `quality-criteria.md` and cites the ID in each finding. Address findings with new commits, not force-pushes, while the review is open.
- `AGENTS.md` churn from `next dev` is committed with the work.

## Issue lifecycle

1. Read the live issue: `gh issue view <n> --comments`. Before creation the file in `docs/issues/` is the source and is edited freely; after creation GitHub is the source of truth and the file is kept in sync with it (point 6).
2. Check `Depends on` and `Blocked by` in the issue footer, and the O-IDs in `docs/architecture/decisions.md`. An issue labelled `blocked` is not started without the answer.
3. If the issue reproduces the design, verify it against the deployed reference pages and the reference's design-system page, record the result as RULES 14 says (in the plan and in `docs/design/`, never as an issue comment), and let the developer decide every style or token difference (RULES 14, `docs/design/README.md`).
4. Plan (`work-format.md`) → approval → branch → implement → gate → pull request.
5. Acceptance criteria are ticked one by one in the pull request's Validation section.
6. When scope changes during the work, rewrite the issue body to the current contract (`gh issue edit <n> --body-file`) and update the matching file in `docs/issues/` in the same change. Align the pull request title when one exists, and explain in the pull request body what changed in the issue scope and why, whether the pull request already exists or is created later. GitHub's issue-description edit history shows the previous text while available; the pull request explains the reason. The diff must not drift from the ticket silently, and a stale body misleads every reader. Agents never post issue comments: what an issue must carry goes into its body, everything else into the plan or `docs/`.

## Definition of done

- Every acceptance criterion of the issue is met and stated as verified in the pull request.
- The four gate commands pass; a Prisma change has a committed migration and `pnpm db:migrate:status` is clean on the development database.
- The diff meets `quality-criteria.md`; no review finding is left open.
- `RUNBOOK.md` and `.env.example` are updated in the pull request where the change touches environment or services. `docs/architecture/overview.md` is updated in the same pull request where the schema or the structure moved; `docs/` is committed, so the change reaches the other developer with the merge.
- No secret, no `.dev-notes/`, no unrelated file in the diff.
- Merged into `dev` and visible on the dev deployment.
