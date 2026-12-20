# MontrealHouse

The website of the Montreal residential complex in Kyiv: a landing page, a news section and an admin where the client's team manages news of the types it manages itself, in Ukrainian and English.

Next.js 16 (App Router), React 19, plain JavaScript, Tailwind CSS 4, Prisma 7 on PostgreSQL, Cloudinary, `next-intl`.

## Release status

Version `0.1.1` is the first published release. See the [release notes](RELEASE_NOTES.md) and [changelog](CHANGELOG.md).

## Run locally

Requirements: Node.js 26 (`.nvmrc`), pnpm 12 (`packageManager` in `package.json`), Docker.

```bash
nvm use
pnpm install
pnpm db:up
pnpm dev
```

`pnpm db:up` starts PostgreSQL and Mailpit in Docker with the settings from `.env.local`; the variable names are in `.env.example`. The site opens at `http://localhost:3000`.

## Where to read next

- [`AGENTS.md`](AGENTS.md) — the entry point for coding agents and the facts that are easy to get wrong.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — commit messages, branches and pull requests.
- [`RUNBOOK.md`](RUNBOOK.md) — environments, configuration and operations.
- [`docs/`](docs/README.md) — the rules, the quality criteria, the decisions and the design procedure.
