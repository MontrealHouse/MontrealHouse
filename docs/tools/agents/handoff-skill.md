---
name: handoff
description: Write the start message for the next session to .dev-notes/plans/handoff.md, following docs/rules/session-start-template.md and the real current state of the repository, GitHub and the working tree.
disable-model-invocation: true
argument-hint: '[extra notes to include]'
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash(git status *)
  - Bash(git branch *)
  - Bash(git log *)
  - Bash(git diff *)
  - Bash(gh issue list *)
  - Bash(gh issue view *)
  - Bash(gh pr list *)
---

Write the next session's start message. Extra notes from me, if any: $ARGUMENTS

## Rules

- The template is `docs/rules/session-start-template.md`. Read it first and follow its eight sections and its static "Key files" list. If the template has changed since the last handoff, the template wins.
- **Output language: English**, like everything else in the repository — either developer may read the file. Your reply to me in the chat stays Ukrainian.
- **No placeholders and nothing invented.** Every claim comes from something you read this turn. If you could not establish a fact, write that it is unknown rather than guessing.
- Write the file to `.dev-notes/plans/handoff.md`, replacing what is there. Read the existing file first: what it says is the previous session's starting point, and the diff between it and reality is most of what the new message has to say.
- Keep it to what the next session cannot reconstruct on its own. Do not restate the rules — they live in `docs/`, and the message links to them.

## Gather the state before writing

Run these, and use only what they return:

1. `git status --short`, `git branch --show-current`, and `git log --oneline -8` — uncommitted work, the branch, what landed.
2. `gh issue list --milestone "<current sprint>" --state all --json number,title,state,assignees` — real issue numbers and what is closed. Never carry issue numbers over from the old handoff without checking them.
3. `gh pr list --state all --limit 5` — open or recently merged pull requests.
4. `docs/rules/sprint-context.md` — the sprint, the split, what is waiting on the client.
5. `docs/architecture/decisions.md` — open O-IDs, for the "Deferred and open" section.

## After writing

- If the shared picture changed — an issue closed, a blocker appeared, an estimate moved — update `docs/rules/sprint-context.md` too, and say in your reply that it changed. That file is what the other developer reads; the handoff message is only mine.
- `docs/rules/sprint-context.md` holds the current state only and keeps the limits written at its top: the whole file at most 1,000 words, the "Current handoff" section at most 250 words, no copy of the backlog (the issues in progress by number, one line each; never a sprint's task tables), at most ten known facts of one line each. Replace the "Current handoff" section instead of adding a new one above it; the replaced text stays in git, there is no archive file. Delete a "Waiting on the client" row that was answered and a known fact that is no longer true; move a fact that stays true for good to `RUNBOOK.md` or to its rule. Check the word count before you finish (`(Get-Content docs/rules/sprint-context.md -Raw).Split().Count` in PowerShell, `wc -w` in a POSIX shell).
- If anything under `docs/` changed this session, remind me that it travels in a pull request and has to be committed with the work.
- Reply with the path to the file and a five-line summary of what changed since the previous handoff. Do not paste the whole message into the reply.
