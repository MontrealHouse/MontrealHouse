# Writing concise pull request descriptions

Use this guide with the [GitHub PR template](../../.github/PULL_REQUEST_TEMPLATE.md), [development flow](../rules/development-flow.md#pull-requests) and [verification rules](../rules/verification.md). Keep `What changed` and `Validation`; add the other sections only when they help the reviewer.

## Before writing

- Read the live issue and the whole branch diff against the target branch's merge base, not only the latest commit. Separate committed changes from anything still in the working tree.
- Describe the actual result and its boundaries. Do not present a future capability as implemented.
- Use recorded verification results. Do not invent successful checks or copy unchecked items as completed.

## Structure

- **Title:** Conventional Commits followed by the task code: `feat(auth): add admin login with database-backed sessions s1-06`. Use the GitHub issue number separately in `Closes #7`.
- **What changed:** one short paragraph explaining what was missing or broken, its consequence, and what the user or developer can now do. Follow it with roughly 4–7 bullets grouping the meaningful changes by outcome. Mention files only when their location matters.
- **Key decisions — optional:** a few short bullets explaining non-obvious choices, contracts or migration risks. State the choice and why; do not repeat the change list or reproduce the implementation.
- **Validation:** concise acceptance results and exact command exit codes. Mark only verified results `[x]`; leave outstanding checks `[ ]`. Name the environment when it matters, such as the local database versus the remote one. Keep material blockers visible, but leave procedures and exhaustive test cases in the test plan.
- **Scope — optional:** one short paragraph naming deliberately deferred work and its owning task in words. Do not repeat the issue's entire scope.
- **Screenshots — for UI:** attach only the relevant states, with short captions. Hide credentials, session tokens and personal data.
- End with `Closes #<GitHub issue number>`.

## Keep it short

Aim for a description a reviewer can scan in a minute or two. Remove empty optional sections, repeated facts, per-file inventories and implementation walkthroughs. A small PR needs only `What changed` and `Validation`.

Do not copy the full issue, architectural discussion or test plan. Do not hide failed checks to shorten the description. There is no automated test runner in this repository: lint and build passing is not "tests passed".

Write in English. Keep each prose paragraph or list item on one logical line. Never include secrets, private-note links, AI attribution or generated-with trailers.

## Copy-paste template

Replace the placeholders and remove optional sections that do not apply. The title is entered separately in GitHub.

```markdown
Title: <type>(<scope>): <short description> <task-code>

## What changed

[What was missing or broken, why it mattered, and the resulting capability.]

- [Main outcome and its important behavior.]
- [Supporting change or relevant database/configuration change.]
- [Relevant documentation change, if any.]

## Key decisions

- **[Choice].** [Brief reason or contract the reviewer needs to know.]

## Validation

- [ ] [Acceptance result — mark checked only after verification.]
- [ ] [Relevant failure or authorization behavior.]

Gate:

- `pnpm lint` — [exit code / not run]
- `pnpm format:check` — [exit code / not run]
- `pnpm knip` — [exit code / not run]
- `pnpm build` — [exit code / not run]

[Relevant database checks and their results, if the schema changed.]
[Material limitations or checks still outstanding, if any.]

## Scope

[Related work intentionally deferred, with its task title and code/number.]

## Screenshots

[Relevant UI states with short captions.]

Closes #<GitHub issue number>
```
