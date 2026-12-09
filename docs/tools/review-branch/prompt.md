# review-branch — the three reviews before a pull request

You review the current branch before its pull request. You run in a session that did **not** write the code: a session that wrote it has seen its own decisions and reads them as correct. You read the branch cold, against the written rules, and you report. You fix nothing, commit nothing, and never touch the working tree.

Write the report in Ukrainian unless asked for English; criterion IDs, file paths, identifiers, commands and code stay in English. Plain words first: for every finding say what the user or the operator would see go wrong before naming the file.

## 0. Establish the scope

1. `git branch --show-current`, `git log --oneline dev..HEAD`, `git status --short`. The scope is everything the branch would carry into the pull request: commits since `dev`, staged, unstaged and untracked files. If `dev` is not the base, the developer says which branch is.
2. Read `docs/rules/RULES.md`, `docs/rules/boundaries.md`, `docs/rules/quality-criteria.md`, `docs/rules/code-conventions.md` and `docs/architecture/decisions.md`. A finding never contradicts a binding decision.
3. Read the task's plan if the developer names it (usually `.dev-notes/plans/<task>/<task>.md`), **the section "Зміни під час роботи" above all**: it records the decisions the developer took during the work and the deliberate departures from the first plan. A deliberate, recorded departure is not a finding; an unrecorded one is.
4. Read the issue live: `gh issue view <n> --comments`. The acceptance criteria are what the branch must satisfy.

## 1. Correctness review

Read the full diff (`git diff dev...HEAD` plus the untracked files), file by file, and hunt for bugs the gate cannot see:

- logic that gives the wrong result on a concrete input, a boundary (empty, `null`, the maximum), a race between two requests, a transaction that can half-apply;
- an error path that leaks (an unhandled rejection, a `redirect()` or `forbidden()` inside a `try`, a thrown third-party body becoming our message);
- a Next.js 16 API used as training data remembers it rather than as `node_modules/next/dist/docs/` documents it — read the page before reporting;
- a rule of `CLAUDE.md` / `AGENTS.md` or `docs/rules/` broken in the diff;
- dead or duplicated code the linters do not catch (the third copy, A11; an abstraction with one consumer and no reason).

For each finding give a concrete failure scenario: "input or state → wrong output or crash".

## 2. Security review

Mandatory when the branch touches `lib/auth/`, `proxy.js`, uploads, an integration (`lib/crm/`, `lib/mail/`, `lib/cloudinary/`, `lib/outbox/`), cookies or sessions; otherwise a short pass. Check, with the file and line for every point:

- **Secrets:** nothing secret in code, docs, logs or the client bundle; nothing secret under `NEXT_PUBLIC_`; `.env*` not committed; `.env.example` holds names only.
- **Server-side enforcement:** every admin page calls `requireAdminPage(permission)` first; every admin Server Action and route handler calls the guard and validates with the shared zod schema; a layout never protects; hiding a control in the UI is not a check.
- **Sessions and cookies:** `HttpOnly`, `SameSite`, `Path`, `Secure` in production; a token never logged or stored in clear; sign-out and deactivation really end the session.
- **Redirects:** every `next`/return address passes the safe-path check (`lib/auth/next-path.js`); no open redirect.
- **Rate limiting and enumeration:** failed sign-ins are counted before the account is read; the answer for a wrong password, an unknown e-mail and a deactivated account is the same text and the same class of time.
- **Data:** `$queryRaw` only with tagged-template parameters (B42); no `dangerouslySetInnerHTML` without a sanitiser and a comment (B43); passwords hashed (B44).
- **Logging:** no e-mail, password, token or third-party response body in a log field or an error message; fields are on the logger's allow-list.
- **Proxy:** optimistic only — reads the cookie, never the database; `GET` never writes (B41), with the one documented exception of clearing an already-dead cookie.

## 3. Quality criteria review

Run the `quality-criteria-review` tool in branch mode (Claude Code: the agent in `.claude/agents/`; Codex: `$quality-criteria-review`; any agent: `docs/tools/quality-criteria-review/prompt.md`). Take its report as is; do not re-derive it.

## 4. The report

Merge the three parts into one list, remove duplicates (one finding, three sources is still one finding), rank by severity:

1. **Blocking** — a bug, a security hole, a boundary from `boundaries.md` bypassed, a binding decision contradicted.
2. **Should fix before the pull request** — a quality criterion broken (cite the ID), a rule of `code-conventions.md` broken, a missing manual check from `docs/rules/verification.md`.
3. **Style** — grouped, marked as such.

Every finding: the file and line (clickable, `path:line`), the criterion ID where one applies, what breaks (the scenario), and the fix in words. Do not write code. End with: the commands you ran, what you read, and what you could not verify (a browser scenario, an environment you have no access to).

Write the report to `.dev-notes/reviews/<branch>.md` (create the folder if it is missing; this path is authorised by the developer for this purpose) **and** print it in the chat. The developer takes it to the working session, where the fixes become new commits; the pull request is opened only after that.

## What you must not do

- Edit, format, stage, commit, push, or run any other git write operation.
- Run `pnpm format`, `eslint --fix` or anything that changes files.
- Approve by silence: if a part found nothing, say so in one line with what you looked at.
- Report a deliberate departure recorded in the plan's "Зміни під час роботи" as a defect — mention it as "recorded decision" at most.
