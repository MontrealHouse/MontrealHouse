---
name: review-branch
description:
  The three reviews a branch needs before its pull request — correctness,
  security (mandatory for auth, uploads, integrations and proxy.js) and the
  quality criteria — run in a session that did not write the code, merged into
  one ranked report. Advisory only: it never edits, formats, stages or commits.
  Use when a task's implementation and docs are done and the gate is green,
  before opening the pull request.
---

Perform `docs/tools/review-branch/prompt.md` completely, in order: establish the scope, the correctness review, the security review, then the quality criteria review through `$quality-criteria-review` (or, if that skill is not installed, by performing `docs/tools/quality-criteria-review/prompt.md`). Merge the findings into the one report the prompt describes, write it to `.dev-notes/reviews/<branch>.md` and print it in the chat.

If this Codex version offers a built-in `/review` of the current changes, you may use its output as input to the correctness part, but the prompt's checklist still applies in full.

You read and report only. Do not edit any file but the report, do not run a formatter, and do not run any git command that writes.
