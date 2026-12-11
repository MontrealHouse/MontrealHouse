# Root tooling

The root-level configuration that enforces the rules in `docs/rules/`: what each file checks and how it is set in this project. Tooling configuration is changed only with an approved plan (`rules/boundaries.md`, "Never modify").

| File | What it enforces | Project setting |
| --- | --- | --- |
| `package.json` — `scripts`, `engines`, `packageManager`, `lint-staged` | The four gate commands (`lint` with `--max-warnings=0`, `format`, `format:check`, `knip --tsConfig jsconfig.json`), the `db:*` Prisma scripts, `commit:check`, `admin:account`, `postinstall: prisma generate`, `prepare: husky`; lint-staged runs ESLint and Prettier on staged JS and Prettier on CSS, JSON, Markdown and YAML | Versions pinned exactly (B32); `engines.node` `>=26.0.0 <27`; `packageManager` `pnpm@12.26.0`; `db:up` and `db:down` start and stop the local Docker services |
| `pnpm-workspace.yaml` | `saveExact: true` (the setting that keeps versions exact — `.npmrc` is inert since pnpm 10); `allowBuilds` for the Prisma engines | Builds allowed only for `prisma` and `@prisma/engines`; ESLint 10 allowed as a peer of the `eslint-config-next` plugins |
| `.npmrc`, `.nvmrc` | `save-exact=true` (kept for older tooling); the Node version | Node `26.14.0` |
| `eslint.config.mjs` | `next/core-web-vitals`; `no-console` except the logger, `scripts/` and `*.config.mjs`; named blocks per criterion — `curly` (B27), `no-magic-numbers` ignoring −1 0 1 2 (B31), `no-warning-comments` (B34), `no-unused-vars` (B34), `eqeqeq`/`no-var`/`prefer-const` (A1), `max-params` 3 (A16), `no-undef` (B1), `perfectionist/sort-imports` and `sort-named-imports` (B28), no barrels, no namespace imports and exports at the bottom outside framework files (B28, B37, B39), `sonarjs/cognitive-complexity` 15 and `no-identical-functions` (A11, A16), `unicorn/filename-case` kebab (B24); library zones through `no-restricted-imports` | `LIBRARY_ZONES`: the rich-text editor, Conform (decision F2), Nodemailer, the Cloudinary SDK and adapter, the media layer, visitor files, the CRM adapter `lib/crm/` (decision F1), `lucide-react` only in `components/ui/icon/icon.jsx` (decision J1). `FRAMEWORK_EXPORT_FILES`: `app/**`, `proxy.js`, `instrumentation.js`, `*.config.mjs`, `lib/i18n/request.js` |
| `.prettierrc`, `.prettierignore` | `printWidth` 80, single quotes, `trailingComma: es5`, `arrowParens: avoid`, `proseWrap: never` for Markdown, the Tailwind plugin reading `./app/globals.css` with `clsx`/`cn` as class functions | Ignores `AGENTS.md`, `CLAUDE.md`, `pnpm-lock.yaml`, `prisma/generated`, `docs`, `.dev-notes`, `.claude` — documentation is not formatted or checked by Prettier (the developer's decision, 4 December 2026) |
| `.husky/pre-commit`, `.husky/commit-msg` | `nvm use` when nvm exists, then `lint-staged --max-arg-length 4000`; `commitlint --edit "$1"` | As described |
| `commitlint.config.mjs` | `config-conventional`; `type-enum` of `feat fix chore docs refactor ci`; `scope-enum` from a list; the local `header-task-code` rule (GitHub's squash suffix stripped, the length rule disabled for a pull request title through `COMMITLINT_PR_TITLE`); header at most 100 characters | Seven scopes, by the large parts of the site: `admin`, `ci`, `core`, `db`, `docs`, `forms`, `site` (the developer's decision, 4 December 2026); the task code at the end of the header matches `s[0-4]-<number>` |
| `knip.json` | Unused files, exports and dependencies | `ignoreDependencies` for `@prisma/client` (used through the generated client); entries are added as configuration-loaded files appear |
| `jsconfig.json` | The `@/*` alias | As described |
| `.gitattributes` | `* text=auto eol=lf` | As described |
| `.gitignore` | Next.js defaults plus `/prisma/generated/`, `.env*` except `.env.example`, `/.pnpm-store/`, the local issue drafts, `/.claude/` | `.dev-notes/` is never listed here (global gitignore only) |
| `.vscode/settings.json`, `.vscode/extensions.json` | LF, final newline, trimmed whitespace, format on save with Prettier, ESLint fix on save; recommends Prettier, ESLint, Tailwind IntelliSense; `tailwindCSS.lint.suggestCanonicalClasses: ignore` | As described |
| `.github/PULL_REQUEST_TEMPLATE.md` | The pull request body: What changed, Key decisions, Validation with the four gate commands, Scope, Screenshots, `Closes #n` | As described |
| `.github/CODEOWNERS` | Review by the other developer on every file | `* @ViktorSvertoka`; the other direction is the required review |
| `.github/workflows/ci.yml` | On pull requests and pushes to `dev` and `main`: install with the frozen lockfile, lint, format check, knip, migrations against a PostgreSQL service, build; `concurrency` cancels superseded runs | The build gets `DATABASE_URL`, `DATABASE_URL_UNPOOLED` and `CLOUDINARY_CLOUD_NAME` for the CI database and build |
| `.github/workflows/commit-messages.yml` | commitlint over every commit of a pull request (`commitlint --from … --to …`) and over its title (`COMMITLINT_PR_TITLE=true`) | As described |
| `.github/workflows/close-issues-on-dev-merge.yml` | Closes the issues named by `Closes #n` in a pull request merged into `dev` (GitHub only closes them on merge into the default branch) | Needed while `dev` is not the default branch |
| `.github/workflows/deploy-vercel.yml` | Deploys `dev` to Vercel after CI passes, only if the branch head has not moved | `dev` is the Vercel project's Production Branch, deployed with `vercel deploy --prod` (decision H1); Vercel's own Git deployments are off, so only CI deploys. `main` deploys to the launch hosting (open question O4) |
| `prisma.config.mjs`, `prisma/schema.prisma`, `docker-compose.db.yml` | Prisma 7 configuration reading `.env.local`; the local PostgreSQL and Mailpit for development | Forms are tested locally without the live CRM or real mail (decision F1) |
| `.env.example` | Variable names only | The names the stack reads: the database, Cloudinary, `CRON_SECRET`, `SITE_URL`, `LOG_LEVEL`, the CRM (set only in the launch production environment, decision F1) and `MAIL_*`; a new variable is added here in the same change |
| `instrumentation.js`, `proxy.js` | Next.js 16 entry points (the proxy replaces `middleware.js`) | The proxy routes locales and checks the admin session cookie |

## Versions chosen on 4 December 2026

Rule: the current stable release of each package, checked against the npm registry and the `engines` and `peerDependencies` ranges of the others on the day of the scaffold; a release candidate is never taken. Node.js 20 reached end of life in April 2026 (Node.js release schedule), so a hosting requirement names the current LTS. Pinned exactly through `saveExact: true` (criterion B32); upgrades go through a pull request that names what changed and why.

| What | Version | Why this one |
| --- | --- | --- |
| Node.js | 26.14.0 (`.nvmrc`); `engines.node` `>=26.0.0 <27` | Active LTS from 28 October 2026 until October 2027, maintained until April 2029; Vercel's default (`26.x`); every tool below allows it. Node.js 24 is already in maintenance |
| pnpm | 12.26.0 (`packageManager`) | Current major (12.0.0 since 26 August 2026). Its breaking changes do not touch us: a deterministic lockfile, hardlinks before cloning, `--no-frozen-lockfile` instead of `--frozen-lockfile false`, stricter `engineStrict`. `saveExact` and `allowBuilds` stay in `pnpm-workspace.yaml` |
| Next.js, `eslint-config-next` | 16.5.0 | Current stable (2 December 2026). If a blocker appears in the first days, the previous minor line is the fallback |
| React, React DOM | 19.3.1 | Current stable; Next.js 16 peer range `^19.0.0` |
| Tailwind CSS, `@tailwindcss/turbopack` | 4.3.5 | Current stable. Next.js 16.5's template loads Tailwind through the Turbopack loader in `next.config.mjs` (`turbopack.rules['*.css']`) instead of PostCSS, so there is no `postcss.config.mjs` |
| `prettier-plugin-tailwindcss` | 0.8.1 | Current; needs Prettier `^3.0` |
| Prisma, `@prisma/client`, `@prisma/adapter-pg` | 7.10.1 | Current stable; Prisma 8 is a release candidate (`8.0.0-rc.40`) and is not taken. `pg` 8.23.1 |
| `next-intl` | 4.16.3 | Current; peer range includes Next.js 16 |
| `zod` | 4.6.7 | Current |
| ESLint | 10.16.0 | Current major, with a flat config; the migration guide's user-facing changes are an updated `eslint:recommended`, JSX references tracked by `no-unused-vars`, and the end of the old config format. Required by `eslint-plugin-unicorn` 80 (`>=10.4`) |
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

Root documents: `AGENTS.md`, `CONTRIBUTING.md`, `README.md`, `RUNBOOK.md` and `.github/PULL_REQUEST_TEMPLATE.md` are in place. `CLAUDE.md` is a local, uncommitted copy for whoever works with Claude Code, taken from the team's template repository `LesiaUKR/nextjs-js-project-template` (the developer's decision, 4 December 2026: the other developer works with Codex). The template repository is also where a new project starts.
