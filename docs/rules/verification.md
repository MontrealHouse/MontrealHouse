# Verification

## The gate

From the repository root, before a commit, a pull request or the word "done":

```bash
pnpm lint
pnpm format:check
pnpm knip
pnpm build
```

All four, exit code 0.

| Command | What it proves | What it does not prove |
| --- | --- | --- |
| `pnpm lint` | ESLint (`next/core-web-vitals` plus the project rules, `--max-warnings=0`) finds no problems | Behaviour, accessibility, RTL |
| `pnpm format:check` | Prettier formatting, Tailwind class order | Anything else |
| `pnpm knip` | No unused files, exports or dependencies | That the used code is correct |
| `pnpm build` | The production build compiles every route | That a route renders what it should |

**There is no test runner in this repository.** Never write "tests pass". Lint and build prove style and compile-time contracts; behaviour is checked by a person in the browser, the server log and the database. If a test runner is added, its command joins the gate here, in `RULES.md` rule 3 and in the pull request template, in the same pull request.

Prisma, when the schema changed:

```bash
pnpm db:validate
pnpm db:migrate:dev --name <migration-name>   # on a development database branch only
pnpm db:migrate:status                        # must be clean afterwards
```

Before the first migration exists, `db:migrate:status` exits 1 — expected, not a failure. A migration is not done when it compiles: it is done when it has been applied to a real database and `migrate status` is clean.

## Manual checks the gate cannot replace

Name in the report which of these were done and which were left to the developer.

- **Routes:** the affected pages at 375 / 768 / 1440; no console errors; no server errors in the `pnpm dev` output.
- **Locales:** the default locale at `/`, every enabled locale under its prefix, `<html lang dir>` set from the registry; the switcher keeps the path; an unknown locale is a 404. For an RTL locale, a mirrored layout.
- **Admin:** login, the CRUD flow of the entity touched, validation errors per field, an audit record after a write, a redirect to the login page without a session.
- **Media:** an upload from the admin stores the pointer (`publicId`, `width`, `height`); the sign endpoint returns 401 without a session; after a production build with unique, non-secret control values for the Cloudinary key and secret, searching `.next/static` for each literal value finds no matches (search values, not variable names).
- **Forms:** a submission creates the database row first, then is delivered to the destination in `decisions.md`; with the destination unreachable the visitor still sees the thank-you page and the row records the failure, retried by the scheduled route (when the outbox pattern is adopted).
- **Redirects and SEO:** old URLs land on the new routes (when a site is replaced); `sitemap.xml` and `hreflang` list the enabled locales.
- **The three reviews before the pull request, in a session that did not write the code:** correctness, security (mandatory for auth, uploads, integrations and `proxy.js`) and the quality criteria, findings cited by ID — the `review-branch` tool in [../tools/README.md](../tools/README.md) (Claude Code `/review-branch`, Codex `$review-branch`). The working session stops when the task and its docs are done and the gate is green, and asks for that session; the author fixes the findings in new commits, and only then opens the pull request. Rendered pages through <https://validator.w3.org/nu/> (B3) as part of the QA pass.

## Environment notes

- Node from `.nvmrc` via `nvm use`; pnpm from the `packageManager` field of `package.json` (`corepack enable` if pnpm cannot switch).
- Restart `pnpm dev` after editing `.env.local`.
- `pnpm format:check` runs on `.`; `.dev-notes`, `.claude`, `CLAUDE.md` and `docs` are listed in `.prettierignore`, so a private note, a local agent file or a document cannot turn the gate red; Prettier checks the code and the committed root Markdown files (`README.md`, `RUNBOOK.md`, `CONTRIBUTING.md`).
- If `pnpm build` fails inside PostCSS with `binding to a port: Operation not permitted` (port-restricted environments only), diagnose with `pnpm exec next build --webpack`. That is a diagnostic workaround, not a substitute for the normal build.

## Reporting rules

- List the exact commands run and their exit codes. Non-zero is a failure, not "passing with an explanation".
- If a failure is believed to be pre-existing, prove it (for example, the same command on `dev`) or say plainly that it has not been proven.
- Never mention a check that was not run to completion.
- Name what is not covered: never executed, scaffolded but not wired, untested because there is no runner.
- If a tool returned nothing or an instruction did not apply, say so. A silently skipped instruction is worse than a documented one.
- Never say something works unless the check actually run proves it.
