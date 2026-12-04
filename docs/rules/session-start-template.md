# Session start template

At the **end of a session**, when the developer asks for it, generate a ready-to-paste start message for the next session — in the developer's language, with the actual current state filled in. No placeholders.

The message must contain, in this order:

1. **Where we are and what is left — first, before anything else.** For every task already started: the issue and its branch, the stage reached (the last commit, whether it is pushed, uncommitted changes), what is left to finish it — in order, with the checks still to run — and the first concrete step of the new session. The session starts from the open work, not from the background.
2. **Project** — one line.
3. **Goal and horizon** — the current sprint, the MVP boundary, the nearest date that matters.
4. **Key files to read first** — the static list below, always included.
5. **What is done** — closed issues and merged branches, one line each, with what was actually implemented and verified.
6. **What is next** — the next issue(s) and what has to happen after the started tasks of section 1.
7. **Deferred and open** — known bugs, TODOs postponed, questions waiting on the client (O-IDs).
8. **Work format** — one line: the shared rule plus this developer's delivery mode.

Then update `docs/rules/sprint-context.md` if anything in sections 1 and 5–7 changed the shared picture — the handoff message is personal, the sprint context is shared and travels in the pull request; anything the other developer must not miss goes on the GitHub issue as well.

## Key files (always include)

- `AGENTS.md` — entry point, commands, facts that are easy to get wrong.
- `docs/rules/` — RULES, work format, boundaries, conventions, flow, gate.
- `docs/rules/sprint-context.md` — where the project is now.
- `docs/architecture/overview.md` and `decisions.md` — what we build and why; open questions.
- `docs/issues/README.md` — backlog, MVP boundary, how issues are created.
- `RUNBOOK.md` — environments, secrets, operations.
- `docs/design/README.md` — the design, its catalogue and the reference repository.

## Example

```text
Where we are and what is left:
- #6 S1-05 on 6-feat-add-prisma-schema — plan steps 1–3 done and pushed (schema,
  lib/db.js, seed skeleton); no uncommitted changes. Left: step 4, the first
  migration on the development database, then the gate and the pull request.
  First step of this session: run pnpm db:migrate:dev --name init.

Project: <client> website — Next.js 16 / JavaScript / Tailwind 4 / Prisma 7 /
Cloudinary; <what it replaces>; <locales>; custom admin; <where leads go>.

Goal: Sprint 1 — Foundation. MVP = <sprints> without mvp-deferrable. <the
nearest date that matters>.

Key files to read first: AGENTS.md, docs/rules/ (RULES, work-format,
boundaries, code-conventions, sprint-context), docs/architecture/overview.md +
decisions.md, docs/issues/README.md, RUNBOOK.md.

Done:
- #2 S1-01 tokens — merged into dev; palette from the design-system catalogue;
  gate green; verified bg-<colour> / var(--color-<colour>) in a module.

Next:
- After S1-05: S1-06 auth (depends on S1-05).

Deferred / open:
- O4 hosting — waiting on the client's confirmation.
- O3 design sources — waiting on the client.

Work format: plan → approval, then Mode A (step by step) for this developer; no
git operations unless asked; gate before "done"; conversation in Ukrainian,
repository in English.
```
