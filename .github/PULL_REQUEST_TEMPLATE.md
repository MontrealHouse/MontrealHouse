<!--
Title: <type>(<scope>): <short description> <task-code>
Example: feat(auth): add database-backed admin login s1-06

Remove optional sections that do not help the reviewer. Replace every
placeholder before opening the pull request.

Write for whoever reads the repository after the hand-over: no developer
names or @mentions of the team, no internal ids (decisions, criteria, plan
steps, review findings), no links to docs/ files, nothing about changes to
the team's own rules or tooling. Name every decision in words.
-->

## What changed

<!--
In one short paragraph, explain what was missing or broken, why it mattered,
and what the resulting behavior is.

- Group the meaningful changes by outcome in roughly four to seven bullets.
- Mention files only when their location matters.
- Describe only implemented behavior, not planned work.
-->

## Key decisions

<!-- Optional. Remove this section if there are no non-obvious choices. -->

<!-- - **Choice.** Explain the contract, reason, or migration risk. -->

## Validation

<!--
Copy the relevant acceptance criteria and mark only verified results as [x].
Keep outstanding checks as [ ]. Name the environment when it matters.
-->

<!-- - [ ] Acceptance result. -->

Gate:

- `pnpm lint` — <!-- exit code / not run -->
- `pnpm format:check` — <!-- exit code / not run -->
- `pnpm knip` — <!-- exit code / not run -->
- `pnpm build` — <!-- exit code / not run -->

<!--
Add relevant database checks when the schema changed. State material
limitations and manual checks that were not completed. Do not call the gate
"tests"; this repository has no automated test runner.
-->

## Scope

<!-- Optional. Remove if nothing related was deliberately deferred. -->

<!-- Name deferred work and its owning task or issue. -->

## Screenshots

<!-- Optional for UI changes. Remove if screenshots do not help the review. -->

<!-- Attach relevant states with short captions and no sensitive data. -->

<!-- End with: Closes #<GitHub issue number> -->
