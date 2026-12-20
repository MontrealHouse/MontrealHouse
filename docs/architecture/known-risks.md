# Known risks

Risks we know about and live with for now. Each entry says where the risk is, what can happen, what limits it today, what would close it and its status. A finding that is fixed straight away does not come here — only one we decide to keep for a while, or one that waits for a decision outside the code.

How the file is kept:

- **Add** an entry when a review, a check or an incident shows a risk that is not fixed in the same pull request.
- **Status** is `open` (to be closed), `accepted` (kept on purpose, with the reason) or `closed` (the entry is then removed; the pull request that closes it says so in its description).
- **Facts only.** Name the file, the setting or the version and how it was verified. An entry that turns out to be wrong is corrected, not left beside the correction.
- Plain words first; an id (a decision, an open question, a criterion) follows the words in brackets.

## Security

### The client address from `x-forwarded-for` can be forged

- **Where.** `lib/helpers/client-ip.js`, read by the sign-in rate limit of the admin and by the limit of the public callback form (`lib/leads/lead-rate-limit.js`, 10 requests per address in 10 minutes).
- **What can happen.** The limit of 30 sign-in attempts per address in 15 minutes uses the first address in the `x-forwarded-for` request header. A client can send this header itself. If nothing in front of the application overwrites it, each request can claim a new address and the per-address limit never triggers. A request with neither `x-forwarded-for` nor `x-real-ip` counts as `unknown`, so all such requests share one counter. Each forged address also adds a row to the `AttemptWindow` table, and so does each new e-mail tried from an address still under its limit; such rows are removed only at the next successful sign-in, so the size of the table between sign-ins is set by whoever sends the requests. An address that is over its limit adds no e-mail row (`lib/auth/rate-limit.js` counts the address first). An index on `AttemptWindow.resetAt` would not help: by the time of a sign-in most rows have expired, and PostgreSQL then reads the whole table anyway. For the callback form the same forgery lets a sender store any number of requests, each one a `Lead` row and, once delivery exists, a lead in the CRM; and if the host sets neither header, all visitors share the `unknown` counter, so the eleventh real request in 10 minutes is refused. Expired rows are also removed after each stored request.
- **What limits it today.** The limit of 5 attempts per e-mail address in 15 minutes does not depend on the client address, so password guessing against one account stays limited. The callback form also has a hidden trap field that stops simple bots, and occasional spam through the form is accepted.
- **What closes it.** When the hosting of the live site is decided (open question O4), read the address only from the header that the platform or the reverse proxy sets and overwrites, and document which one in `RUNBOOK.md`. To be checked in the security review of the admin sign-in.
- **Status.** Open.

### Anyone who knows an administrator's e-mail can keep that account locked out

- **Where.** `lib/auth/rate-limit.js`, the limit of 5 sign-in attempts per e-mail address in 15 minutes.
- **What can happen.** The per-e-mail counter is checked before the password. Someone who knows the e-mail of an administrator sends five wrong passwords every 15 minutes, from any address and without forged headers. The real administrator, from another address and with the right password, keeps seeing «Забагато спроб» until the attempts stop.
- **What limits it today.** The admin has a handful of accounts and their e-mails are not published; the lockout lasts 15 minutes after the last attempt; the attempts are logged as `login_failed` and `login_rate_limited`, so a pattern is visible in the runtime logs.
- **What closes it.** Counting the per-account limit by the pair "e-mail and address", with a higher overall limit per account or a growing delay instead of a hard refusal. Not done now: it weakens the protection against guessing from many addresses, and the risk is small for an internal admin.
- **Status.** Accepted (the developer's decision, 9 Dec 2026).

### Database TLS depends on the major version of `pg`

- **Where.** The Neon connection strings in `DATABASE_URL` and `DATABASE_URL_UNPOOLED` (`sslmode=require`), parsed by `pg-connection-string` through `@prisma/adapter-pg`.
- **What can happen.** The installed `pg-connection-string` 2.14.1 treats `sslmode=require` as `verify-full`: the connection is encrypted and the server certificate is verified, and the driver prints a one-time "SECURITY WARNING". The next major version (`pg-connection-string` 3, `pg` 9) switches to the libpq meaning, in which `require` encrypts but does not verify the certificate, so a man-in-the-middle could read the traffic. A dependency upgrade would weaken the connection without any change to our configuration.
- **What limits it today.** Verified in `node_modules/pg-connection-string/index.js` (the `sslmode` switch and `deprecatedSslModeWarning`): the current versions verify the certificate. An earlier review note said the opposite; this entry replaces it.
- **What closes it.** Write `sslmode=verify-full` in the Neon connection strings of every environment and in the examples in `RUNBOOK.md`, when the test environment is connected to Neon.
- **Status.** Open.

### Experimental Next.js features

- **Where.** `next.config.mjs`, `experimental.globalNotFound` (the 404 page for addresses outside every locale and the admin) and `experimental.authInterrupts` (`forbidden()`, the 403 page of the admin).
- **What can happen.** An experimental option can change or disappear in a minor release of Next.js. After an upgrade the global 404 page or the admin 403 page could stop working.
- **What limits it today.** `next` is pinned to an exact version, and an upgrade is its own issue. Both options are accepted by the configuration schema of the installed 16.5.0 (`node_modules/next/dist/server/config-schema.js`).
- **What closes it.** Both features becoming stable. Until then, every Next.js upgrade checks the two pages in the browser. If `forbidden()` stops working, the admin guard redirects to an ordinary "No access" page instead.
- **Status.** Accepted.

## Repository and delivery

### The `dev` branch accepts a merge with failing checks

- **Where.** The GitHub repository settings: `dev` has no branch protection (`gh api repos/MontrealHouse/MontrealHouse/branches/dev/protection` answers "Branch not protected").
- **What can happen.** A pull request can be merged while "Quality gate" or "Commit messages and pull request title" is red. This happened with pull request #9: both checks failed on `pnpm install`, the merge went through, CI on `dev` turned red and the deployment of the test environment did not run.
- **What limits it today.** Only the review of the other developer.
- **What closes it.** Branch protection on `dev` and `main` that requires both checks before a merge. A repository administrator sets it.
- **Status.** Open.

### A lockfile can hold releases younger than one day

- **Where.** `pnpm-lock.yaml` and the pnpm setting `minimumReleaseAge` (default 1440 minutes; pnpm docs, "Settings → Dependency resolution → minimumReleaseAge").
- **What can happen.** pnpm refuses a version published less than a day ago, also when it checks an existing lockfile. A lockfile written with that check switched off installs nowhere until its newest versions are one day old: CI fails, the deployment stops, and every `pnpm` script first prints a failed install. This happened with `next-intl` 4.17.1 and four of its packages, published on 8 December 2026.
- **What limits it today.** The rule itself is the protection: most compromised releases are found and removed from the registry within hours.
- **What closes it.** Nothing to close; the procedure is the guard. Do not commit a lockfile that needed `--minimum-release-age 0`; wait until the versions are a day old or pin the previous release. Do not add a package that runs in the application to `minimumReleaseAgeExclude`; an exclusion is for a development tool only and needs a reason.
- **Status.** Accepted.
