# Tooling to port when the Next.js project is scaffolded

The root-level configuration of the previous project (`teus-group-website`) that enforces the rules in `docs/rules/`. Port each file when the project is created, with the changes named here; the rest of the content is generic. Tooling configuration is "never modify without an approved plan" (`rules/boundaries.md`), so this list is the plan's checklist, not a licence to copy blindly.

| File | What it enforces | Change for this project |
| --- | --- | --- |
| `package.json` — `scripts`, `engines`, `packageManager`, `lint-staged` | The four gate commands (`lint` with `--max-warnings=0`, `format`, `format:check`, `knip --tsConfig jsconfig.json`), `db:*` Prisma scripts, `commit:check`, `postinstall: prisma generate`, `prepare: husky`; lint-staged runs ESLint and Prettier on staged JS and Prettier on CSS, JSON, Markdown, YAML | Drop the project-specific scripts (`i18n:extract`, `phone:*`, `seo:check-redirects`, `admin:account`, `db:up`/`db:down` unless Docker is used); pin versions exactly (B32); set `name`, reset `version` |
| `pnpm-workspace.yaml` | `saveExact: true` (the setting that keeps versions exact — `.npmrc` is inert since pnpm 10); `allowBuilds` for Prisma engines | Keep; review `allowBuilds` against the dependencies actually installed |
| `.npmrc`, `.nvmrc` | `save-exact=true` (kept for older tooling); the Node version | Set the Node version chosen for the project |
| `eslint.config.mjs` | `next/core-web-vitals`; `no-console` except the logger, `scripts/`, the seed and `*.config.mjs`; named blocks per criterion — `curly` (B27), `no-magic-numbers` ignoring −1 0 1 2 (B31), `no-warning-comments` (B34), `no-unused-vars` (B34), `eqeqeq`/`no-var`/`prefer-const` (A1), `max-params` 3 (A16), `no-undef` (B1), `perfectionist/sort-imports` and `sort-named-imports` (B28), no barrels and no namespace imports and exports at the bottom outside framework files (B28, B37, B39), `sonarjs/cognitive-complexity` 15 and `no-identical-functions` (A11, A16), `unicorn/filename-case` kebab (B24); library zones through `no-restricted-imports` | Keep `LIBRARY_ZONES` for TipTap, Conform (decision F2), Nodemailer, the Cloudinary SDK and adapter and the media layer; add a zone for the CRM adapter `lib/crm/` (decision F1); keep the zone mechanism. Keep `FRAMEWORK_EXPORT_FILES` (`app/**`, `proxy.js`, `instrumentation.js`, `*.config.mjs`, `lib/i18n/request.js`) |
| `.prettierrc`, `.prettierignore` | `printWidth` 80, single quotes, `trailingComma: es5`, `arrowParens: avoid`, `proseWrap: never` for Markdown, the Tailwind plugin reading `./app/globals.css` with `clsx`/`cn` as class functions; ignores `AGENTS.md`, `pnpm-lock.yaml`, `prisma/generated`, `.dev-notes` | Keep `docs` and `.dev-notes` there, as in the previous project (the developer's decision, 4 December 2026: documentation is not formatted or checked by Prettier), and add `.claude`; drop the project-specific `public/…` entries |
| `.husky/pre-commit`, `.husky/commit-msg` | `nvm use` when nvm exists, then `lint-staged --max-arg-length 4000`; `commitlint --edit "$1"` | Keep as is |
| `commitlint.config.mjs` | `config-conventional`; `type-enum` of `feat fix chore docs refactor ci`; `scope-enum` from a list; the local `header-task-code` rule (`\ss[0-5]-\d+$`, GitHub's squash suffix stripped, the length rule disabled for a pull request title through `COMMITLINT_PR_TITLE`); header at most 100 characters | `SCOPES` — seven, by the large parts of the site: `admin`, `ci`, `core`, `db`, `docs`, `forms`, `site` (the developer's decision, 4 December 2026; the previous project had 24, and half of its scoped commits used four of them); `TASK_CODE_AT_END` — `s[0-4]` |
| `knip.json` | `entry` for files Next.js loads by configuration (`lib/i18n/request.js`); `ignoreDependencies` for `@prisma/client` (used through the generated client) | Keep; add entries as configuration-loaded files appear |
| `jsconfig.json` | The `@/*` alias | Keep |
| `.gitattributes` | `* text=auto eol=lf` | Keep; drop the project-specific binary exceptions |
| `.gitignore` | Next.js defaults plus `/prisma/generated/`, `.env*` except `.env.example`, `/.pnpm-store/` | Keep. Never add `.dev-notes/` here (global gitignore only) |
| `.vscode/settings.json`, `.vscode/extensions.json` | LF, final newline, trim whitespace, format on save with Prettier, ESLint fix on save; recommends Prettier, ESLint, Tailwind IntelliSense; `tailwindCSS.lint.suggestCanonicalClasses: ignore` | Keep |
| `.github/PULL_REQUEST_TEMPLATE.md` | The pull request body: What changed, Key decisions, Validation with the four gate commands, Scope, Screenshots, `Closes #n` | Copy from `docs/templates/` |
| `.github/CODEOWNERS` | Review by the other developer on every file | `* @ViktorSvertoka`, as in the previous project (Viktor reviews Lesia's pull requests; Lesia reviews his through the required review) |
| `.github/workflows/ci.yml` | On pull requests and pushes to `dev` and `main`: install with the frozen lockfile, lint, format check, knip, migrations against a PostgreSQL service, build; `concurrency` cancels superseded runs | Keep; set the environment variables the build needs (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, the Cloudinary cloud name) |
| `.github/workflows/commit-messages.yml` | commitlint over every commit of a pull request and over its title (`COMMITLINT_PR_TITLE=true`) | Port only the two final steps (`commitlint --from … --to …` and the title check); the SHA-pinned exceptions for the previous project's first releases are not carried over |
| `.github/workflows/close-issues-on-dev-merge.yml` | Closes the issues named by `Closes #n` in a pull request merged into `dev` (GitHub only closes them on merge into the default branch) | Keep if `dev` is not the default branch |
| `.github/workflows/deploy-vercel.yml` | Deploys `dev` to Vercel after CI passes, only if the branch head has not moved | Port it with `dev` as the Vercel project's Production Branch and `vercel deploy --prod` (decision H1); Vercel's own Git deployments are switched off so that only CI deploys. `main` deploys to the launch hosting (open question O4) |
| `prisma.config.mjs`, `prisma/schema.prisma` skeleton, `docker-compose.db.yml` | Prisma 7 configuration reading `.env.local`, the local PostgreSQL for development | Keep; extend the compose file with Mailpit and the CRM stub (`scripts/crm-stub.js`) so that forms are tested locally without the live CRM or real mail (decision F1) |
| `.env.example` | Variable names only | Start from the names the stack needs: `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `SESSION_SECRET`, `CRON_SECRET`, `SITE_URL`, `CRM_API_URL`, `CRM_ACCOUNT_ID`, `CRM_API_TOKEN` (set only in the launch production environment, decision F1), `MAIL_*` for the e-mail copy; add the rest as decisions land |
| `instrumentation.js`, `proxy.js` | Next.js 16 entry points (the proxy replaces `middleware.js`) | Whether the proxy is needed at all is open (`docs/README.md`); `next-intl` routing usually needs it |

## Versions chosen on 4 December 2026

Rule: the current stable release of each package, checked against the npm registry and the `engines` and `peerDependencies` ranges of the others on the day of the scaffold; a release candidate is never taken. Node.js 20 reached end of life in April 2026 (Node.js release schedule), so a hosting requirement names the current LTS. Pinned exactly through `saveExact: true` (criterion B32); upgrades go through a pull request that names what changed and why.

| What | Version | Why this one |
| --- | --- | --- |
| Node.js | 26.14.0 (`.nvmrc`); `engines.node` `>=26.0.0 <27` | Active LTS from 28 October 2026 until October 2027, maintained until April 2029; Vercel's default (`26.x`); every tool below allows it. Node.js 24 is already in maintenance |
| pnpm | 12.26.0 (`packageManager`) | Current major (12.0.0 since 26 August 2026). Its breaking changes do not touch us: a deterministic lockfile, hardlinks before cloning, `--no-frozen-lockfile` instead of `--frozen-lockfile false`, stricter `engineStrict`. `saveExact` and `allowBuilds` stay in `pnpm-workspace.yaml` |
| Next.js, `eslint-config-next` | 16.5.0 | Current stable (2 December 2026). If a blocker appears in the first days, the previous minor line is the fallback |
| React, React DOM | 19.3.1 | Current stable; Next.js 16 peer range `^19.0.0` |
| Tailwind CSS, `@tailwindcss/turbopack` | 4.3.5 | Current stable. Next.js 16.5's template loads Tailwind through the Turbopack loader in `next.config.mjs` (`turbopack.rules['*.css']`) instead of PostCSS, so there is no `postcss.config.mjs`; the previous project used `@tailwindcss/postcss` |
| `prettier-plugin-tailwindcss` | 0.8.1 | Current; needs Prettier `^3.0` |
| Prisma, `@prisma/client`, `@prisma/adapter-pg` | 7.10.1 | Current stable; Prisma 8 is a release candidate (`8.0.0-rc.40`) and is not taken. `pg` 8.23.1 |
| `next-intl` | 4.16.3 | Current; peer range includes Next.js 16 |
| `zod` | 4.6.7 | Current |
| ESLint | 10.16.0 | Current major. The previous project ran 9.39.5 with a flat config, which ESLint 10 keeps; the migration guide's user-facing changes are an updated `eslint:recommended`, JSX references tracked by `no-unused-vars`, and the end of the old config format. Required by `eslint-plugin-unicorn` 80 (`>=10.4`) |
| `eslint-plugin-unicorn` | 80.0.0 | Current; Node `>=22.13`, ESLint `>=10.4` |
| `eslint-plugin-perfectionist` | 5.14.0 | Current; ESLint 8–10 |
| `eslint-plugin-sonarjs` | 4.2.3 | Current; ESLint 8–10 |
| Prettier | 3.10.2 | Current stable (Prettier 4 is alpha) |
| Knip | 6.51.1 | Current; Node `>=22.12` |
| Husky | 9.1.7 | Current (unchanged since 2024) |
| lint-staged | 17.6.3 | Current; Node `>=22.22.1` |
| `@commitlint/cli`, `@commitlint/config-conventional` | 21.3.0 | Current; Node `>=22.12` |
| Cloudinary SDK | 2.11.0 | Current; Cloudinary is the file store on every hosting (decision K1) |
| `@conform-to/react`, `@conform-to/zod` | 1.21.3 | Current (31 October 2026); peers React `>=18`, zod `^4` (decision F2) |
| Nodemailer | 10.6.3 | Current, if the e-mail copy goes over SMTP; the transport (the hosting's SMTP, or an e-mail API from Vercel) is decided with the hosting (O4) |

Checked on 4 December 2026: `npm view <package> version engines peerDependencies`, <https://nodejs.org/dist/index.json> and the Node.js release schedule, Vercel "Supported Node.js versions", ESLint "Migrate to v10.0.0", the pnpm 12.0.0 release notes.

Root documents to create from `docs/templates/`: `AGENTS.md` and `CONTRIBUTING.md` (committed); `CLAUDE.md` is a local copy for whoever works with Claude Code and is not committed (the developer's decision, 4 December 2026: the other developer works with Codex). `RUNBOOK.md`, `README.md` and `CHANGELOG.md` are written for this project from scratch; the previous project's `RUNBOOK.md` is a reference for structure (environments, secrets, operations, no dates), not for content.
