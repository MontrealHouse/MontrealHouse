# docs/

Shared working documentation of this project: how we work, how code is written and reviewed, how issues and pull requests are written, the decision register and the design procedure. `AGENTS.md` at the repository root is the entry point for coding agents and points here; `RUNBOOK.md` and `CONTRIBUTING.md` stay at the root as the operational and contribution references (templates for all three: [templates/](templates/)).

**Origin.** This folder was assembled on 3 December 2026 from the shared documentation of the team's previous project (its `docs/` folder and the private `.dev-notes/`). Only the universal part was carried over: rules, quality criteria, templates, the work format, the review tools. Everything bound to the previous client — its architecture, integrations, design sources, backlog, reviews, history — was left behind. Files marked **skeleton** below hold the format and the procedure, and this project's own content is still to be written.

| Folder | What it holds | State |
| --- | --- | --- |
| [rules/](rules/README.md) | How we work: hard rules, work format, boundaries, code conventions, quality criteria, official sources, git flow, verification, sprint context, session handoff, Codex onboarding | Ready. `sprint-context.md` is a skeleton |
| [architecture/](architecture/overview.md) | The overview of the stack, the structure and the data model, the decision register with its open questions, where a new file goes, and the risks we know about | `decisions.md` holds the binding decisions and the open questions; `project-structure.md` is ready; `overview.md` describes the stack, the structure and the data model; `known-risks.md` lists the open and accepted risks |
| [design/](design/README.md) | Where the design lives, the verification procedure before implementing it, the adopted UX standards and the method for settling an open UX question | `README.md` is a skeleton; `ux-standards.md` carries the generic entries of the previous project, each to be confirmed |
| [issues/](issues/README.md) | How issues are written and created: the template, the labels, the milestones, the creation script, the task-code rule | Ready. `milestones.json` is a skeleton; `epics/` and `sprint-N/` are created with the first backlog |
| [tools/](tools/README.md) | Agent and skill definitions shared as text and installed outside git: the quality-criteria reviewer (Claude Code, Codex, universal prompt), the UX practice reviewer, the handoff writer, the weekly report writer | Ready |
| [templates/](templates/) | `pr-writing-template.md` — how to write a pull request description; `dev-notes/` — the README of a private `.dev-notes/` and the templates of the files it holds. The root files (`AGENTS.md`, `CONTRIBUTING.md`, the pull request template) live at their real places; a local `CLAUDE.md` comes from the team's template repository `LesiaUKR/nextjs-js-project-template` | Ready |
| [setup/](setup/tooling-checklist.md) | The tooling of the previous project to port when the Next.js project is scaffolded (ESLint, Prettier, Husky, commitlint, Knip, CI), with what to change in each file | Ready |

## Decisions about this folder itself

Decided on 3 December 2026 (recorded as decision W1 in [architecture/decisions.md](architecture/decisions.md)):

1. **The folder is in git.** Changes travel in pull requests like code; there is no archive and no revision line. The archive procedure of the previous project is not used — the sentences that described it were removed from the rules.
2. **Two developers, Lesia and Viktor**, as in the previous project. Each reviews the other's pull requests (`CODEOWNERS`); the phrase "the other developer" in the rules means them.
3. **Tailwind and this folder.** Tailwind 4 scans every project file that is not listed in a `.gitignore` — a class name quoted in these notes lands in the CSS, and a malformed one (`var(--text-*)`) breaks `pnpm dev`. Because the folder is committed, exclude it in `app/globals.css` with `@source not "../docs";` (Tailwind docs, "Detecting classes in source files", `@source not`) when the project is scaffolded.
4. **Prettier does not touch this folder** (the developer's decision, 4 December 2026, as in the previous project). `docs` is listed in `.prettierignore`: `pnpm format` does not reformat these files and `pnpm format:check` does not check them, so an unaligned table or a long line here never turns the gate red. Keep the house style by hand: one line per paragraph and list item, English.
5. **No proxy for integrations** (decision F1, 4 December 2026). The previous project sent form submissions to the client's proxy because several of their sites fed one CRM. Here one site calls the client's CRM API directly from the `lib/crm/` adapter, after writing every submission to our outbox.

Not here, on purpose: client spreadsheets, commercial terms, meeting notes, tokens and personal working notes. Those live in each developer's `.dev-notes/` (ignored through their global gitignore, never through the repository's; its README and the templates of what it holds are in [templates/dev-notes/](templates/dev-notes/README.md)) and reach this folder only after being sanitised.
