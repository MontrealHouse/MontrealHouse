---
name: review-branch
description: The three reviews a branch needs before its pull request — /code-review, /security-review and the quality-criteria-review agent — run in a session that did not write the code and merged into one ranked report written to .dev-notes/reviews/<branch>.md. Advisory only; never edits or commits.
disable-model-invocation: true
argument-hint: '[issue number or plan path]'
---

Run the three reviews of the current branch and merge them into one report. Context from me, if any: $ARGUMENTS

Follow `docs/tools/review-branch/prompt.md` in full. In Claude Code the three parts are:

1. **Scope** — as the prompt's step 0; read the plan's "Зміни під час роботи" and the issue before anything else.
2. **Correctness** — invoke the built-in skill `code-review` with the argument `high`. Keep its findings; then walk the prompt's correctness checklist for what the built-in review does not cover (Next.js 16 docs, project rules, dead code).
3. **Security** — invoke the built-in skill `security-review`. Then walk the prompt's security checklist point by point and add what it missed.
4. **Quality criteria** — launch the `quality-criteria-review` agent in branch mode with the branch, the base and the plan path, and tell it not to edit.
5. **Report** — merge, de-duplicate, rank and write as the prompt's section 4 says: `.dev-notes/reviews/<branch>.md` and the chat.

You read and report only: no edits, no `pnpm format`, no git write operation. The developer takes the report to the working session, where fixes become new commits before the pull request.
