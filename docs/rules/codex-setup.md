# Codex setup

For a developer who drives this project with OpenAI Codex (CLI or IDE extension). A Claude Code user copies `docs/templates/CLAUDE.md` from the team's template repository `LesiaUKR/nextjs-js-project-template` to the repository root as a local, uncommitted file; it imports the same files.

## What Codex reads

- **`AGENTS.md` at the repository root** — automatically, at the start of a session. It is short on purpose and lists the files to read next. Codex opens those files when told to, so until you see it doing so on its own, start a session with: "Read `AGENTS.md` and every file it lists under 'Read these before the first change', then summarise the rules in five lines."
- **`~/.codex/AGENTS.md`** — your personal, global instructions (see below). Both files apply; the repository one carries the shared rules.
- Codex has no `@path` import syntax (Claude Code does). That is why `AGENTS.md` links the rule files instead of importing them.
- Codex reads at most `project_doc_max_bytes` of the project doc. The root `AGENTS.md` is under 10 KB; keep it that way — details belong in `docs/`. Check the default of your version in the configuration reference.

## Configuration — `~/.codex/config.toml`

A baseline that matches the work format (verify key names against the configuration reference of the version you run; the ones below are from the reference as of September 2026):

```toml
approval_policy = "on-request"     # ask before actions outside the sandbox
sandbox_mode    = "workspace-write" # edit inside the repo only; no network
# model = "..."                     # leave unset for the current default
```

- `approval_policy`: `on-request` or `never` (plus a granular form). Use `on-request` here — it is the mechanical side of the plan-gate rule. Never `never` in this repository.
- `sandbox_mode`: `read-only`, `workspace-write` or `danger-full-access`. Use `workspace-write`. Never `danger-full-access` here.
- Project-scoped overrides can live in `.codex/config.toml` inside a repository and are loaded only when the project is trusted (`projects."<path>".trust_level = "trusted"` in your user config). They cannot override provider, auth or profile keys. We do not commit a `.codex/` folder for now; if we ever do, it goes through a pull request like any other shared configuration.
- `project_doc_fallback_filenames` lists other names to try when `AGENTS.md` is missing — not needed here.

## Personal instructions — `~/.codex/AGENTS.md`

This is where your delivery mode and language live, not in the repository:

```text
Language: talk to me in Ukrainian; code, comments, commits and docs in English.
MontrealHouse: after the plan is approved, use Mode B (implement the whole
plan, then report) unless I say "крок за кроком" (Mode A, one step at a time).
Before reporting "done", run pnpm lint, pnpm format:check, pnpm knip, pnpm build
and show the exit codes. Never run git write operations unless I ask.
```

## Optional — the quality-criteria review skill

`docs/tools/quality-criteria-review/SKILL.md` is a Codex skill that reviews the current branch, or the whole `dev` tree part by part, against `docs/rules/quality-criteria.md`, the code conventions, the boundaries and the decisions, and reports by criterion and line without editing anything. Install it in the user scope, `~/.agents/skills/quality-criteria-review/SKILL.md`, and invoke it with `$quality-criteria-review` before a commit. What it checks, its two modes and the sources for the paths: [../tools/README.md](../tools/README.md).

## The reviews before a pull request

`docs/tools/review-branch/SKILL.md` is the Codex skill that runs the three reviews a branch needs before its pull request — correctness, security and the quality criteria (through `$quality-criteria-review`) — and merges them into one ranked report in your private `.dev-notes/reviews/<branch>.md`. Install it in the user scope, `~/.agents/skills/review-branch/SKILL.md`, and run `$review-branch` **in a new session**, not in the one that wrote the code, after the task and its docs are done and the gate is green. Fix the findings in the working session as new commits, then open the pull request (`verification.md`, "Manual checks the gate cannot replace").

## First session checklist

1. `git fetch origin && git switch dev`; `nvm use`; `pnpm install --frozen-lockfile`; create `.env.local` from `.env.example` with values received from the other developer through a secure channel — never from a chat log or a shared document.
2. Add `.dev-notes/` to your **global** gitignore, not to the repository's: `git config --global core.excludesFile ~/.gitignore_global`, then a line `.dev-notes/` in that file. Keep your session notes, handoff messages and client files there. `.dev-notes` is listed in `.prettierignore`, so `pnpm format:check` skips it.
3. `gh auth login` with the `repo` scope — `gh issue view <n> --comments` is part of the work format. Ask the other developer for read access to the design reference repository as well (`docs/design/README.md` says how to check it, and how to work without it).
4. Open Codex in the repository root and run the "read AGENTS.md …" prompt above. Compare the summary with `docs/rules/RULES.md`; if something is missing, the agent did not read the files — ask again before working.
5. Take an issue from the current milestone in GitHub (`docs/rules/sprint-context.md` names it): read it live, ask for a plan, approve it, name the mode, work.

## Session end

Ask for the session-start message (`docs/rules/session-start-template.md`) and keep it in your own git-ignored `.dev-notes/`.

If the shared picture changed — an issue closed, a blocker appeared, a rule proved wrong — update `docs/rules/sprint-context.md` in a pull request, and put anything the other developer must see at once on the GitHub issue as well: an issue comment or the issue body is the record both developers read between merges.
