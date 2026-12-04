# Rules — how we work in this repository

This folder is the working contract between the developers and the coding agents they use (Claude Code, Codex, or any other). `AGENTS.md` at the repository root is the entry point every agent loads; it points here. The rules are tool-neutral: nothing in this folder assumes a particular assistant.

| File | What it holds | When to read |
| --- | --- | --- |
| [RULES.md](RULES.md) | The hard rules — short and non-negotiable | Every session, first |
| [work-format.md](work-format.md) | Task intake → plan → approval → delivery; the three delivery modes; overrides; how to communicate | Every task |
| [boundaries.md](boundaries.md) | Never modify / never bypass / always do / ask before | Before any edit |
| [code-conventions.md](code-conventions.md) | JavaScript, Next.js 16, React 19, Tailwind 4, Prisma and i18n conventions | Before writing code |
| [quality-criteria.md](quality-criteria.md) | The BSA JavaScript quality criteria adapted to this stack, with IDs to cite | Before writing and when reviewing code |
| [official-sources.md](official-sources.md) | Which documentation an explanation or an argument may be grounded in | Whenever you explain or justify something |
| [development-flow.md](development-flow.md) | Branches, commits, pull requests, issue lifecycle, definition of done | Before starting an issue and before a commit |
| [verification.md](verification.md) | The quality gate, what proves what, reporting rules | Before calling anything done |
| [simplified-technical-english.md](simplified-technical-english.md) | The method behind every explanation and every instruction for the client | When writing an explanation, a plan or a guide |
| [sprint-context.md](sprint-context.md) | Where the project is now: the current sprint, blockers, what waits on the client, facts easy to forget; at most 1,000 words, issues live in GitHub | At session start |
| [session-start-template.md](session-start-template.md) | How to write the handoff message for the next session | At session end |
| [codex-setup.md](codex-setup.md) | Onboarding for a developer who drives the project with Codex | Once, when setting up |

Precedence when two documents disagree: `RULES.md` → `boundaries.md` → `work-format.md` → `quality-criteria.md` → the rest. A decision recorded in [docs/architecture/decisions.md](../architecture/decisions.md) beats any convention here; the design sources are described in [docs/design/](../design/README.md).

If a rule turns out to be wrong, do not work around it silently: change the file in a pull request and say in its description which rule changed and why (editing `docs/rules/` is an "ask before" item in `boundaries.md`).

Personal preferences (which delivery mode you like, the language you talk to your agent in, your own notes) do not belong here. Keep them in your tool's own configuration and in your `.dev-notes/`, ignored through your global gitignore.
