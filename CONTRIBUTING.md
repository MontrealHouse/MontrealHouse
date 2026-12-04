# Contributing

Use [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) for commit messages and pull request titles.

```text
<type>[optional scope][!]: <short description> <task code>
```

The type is one of `feat`, `fix`, `chore`, `docs`, `refactor` and `ci`. The scope is optional and comes from the list in `commitlint.config.mjs`, one of `site`, `admin`, `forms`, `db`, `core`, `ci`, `docs`; leave it out when a change spans several parts. The header ends with the task code — `s1-12`, or `s0-0` for work that has no task — and is at most 100 characters. Write the type in lowercase and describe the resulting change.

```text
feat(admin): add signed image uploads s1-08
fix(site): keep the language switcher on the current page s2-02
docs: explain database connection settings s0-0
feat(forms)!: change the lead payload sent to the CRM s3-02
```

For a breaking change, use `!` before the colon or add a `BREAKING CHANGE:` footer with an explanation. The commit message body and other footers are optional.

Husky checks staged files in `pre-commit` and validates the message in `commit-msg`. For a quick manual check:

```bash
printf '%s\n' 'feat(admin): add image uploads s1-08' | pnpm commit:check
```

Give each pull request a conventional title with the same header format, task code included; a title has no length limit. Describe the resulting behavior and how it was validated in the PR body. Update the title when the implementation scope changes. If the PR is squash merged, keep its final title in conventional format for the merge commit.

## Branch and pull request flow

`main` is the production branch. It receives changes from `dev` only after client approval. `dev` is the integration branch and the base for feature work. Every feature, fix, or ticketed chore targets `dev` through a pull request.

Create work branches from the latest `dev` using `<issue>-<type>-<short-slug>`, for example `10-chore-add-ci-delivery`. Use one issue per branch. A branch without an issue number is reserved for a small `chore` or `docs` change that will not have a ticket.

Do not push directly to `main` or `dev`, force-push either branch, or bypass hooks and checks. Each pull request requires the four quality commands, review by the other developer, and resolution of review findings before it is merged. Squash-merge feature pull requests into `dev`; promote `dev` to `main` only as an approved release.

If GitHub branch protection is not available on the repository's plan, the direct-push, review, status-check, no-force-push, and linear-history requirements above are team policy rather than platform-enforced rules. The CI workflow still reports the quality gate on pull requests and pushes to `dev` and `main`.
