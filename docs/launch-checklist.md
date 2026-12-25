# Montreal House launch checklist

Track the launch in [#36](https://github.com/MontrealHouse/MontrealHouse/issues/36). For each launch check, record the environment, release commit, date, result and evidence. Mark anything waiting on an access grant or a client confirmation as pending and record the reason.

## Local evidence

### Homepage and lead form

[PR #67](https://github.com/MontrealHouse/MontrealHouse/pull/67) verified the local production build:

- [x] `/` and `/en` returned HTTP 200 in Chrome at 375, 768 and 1440 px.
- [x] Nu Validator errors dropped from 8 to 0 on each homepage and from 2 to 0 on each localized fixture article.
- [x] Keyboard navigation opened news cards in the selected language at all three widths. The parking diagram retained its SVG geometry with normal and reduced motion.
- [x] Eight local form scenarios covered the homepages and fixture articles with and without JavaScript. Invalid inputs showed errors. Each valid submission saved one record with its locale and UTM source.
- [x] 4/4 retries without JavaScript kept the UTM source after a validation error.

### Articles and legal pages

Local production build from `dev` at `ac1b9f2`, Chrome, 25 December 2026. The article was published in an isolated PostgreSQL database with both translations and a sample cover. Each width cell covers HTTP status, page layout and keyboard navigation. Nu Validator checks the server-rendered HTML once per URL.

| Page | URL | 375 px | 768 px | 1440 px | Nu errors | Nu warnings |
| --- | --- | --- | --- | --- | ---: | ---: |
| Article, UA | `/news/launch-qa-article` | Pass | Pass | Pass | 0 | 1 |
| Article, EN | `/en/news/launch-qa-article` | Pass | Pass | Pass | 0 | 1 |
| Privacy policy, UA | `/privacy` | Pass | Pass | Pass | 0 | 2 |
| Privacy policy, EN | `/en/privacy` | Pass | Pass | Pass | 0 | 2 |
| Personal data consent, UA | `/personal-data-consent` | Pass | Pass | Pass | 0 | 2 |
| Personal data consent, EN | `/en/personal-data-consent` | Pass | Pass | Pass | 0 | 2 |

- [x] All 18 combinations returned HTTP 200. The page had no horizontal overflow or browser console errors. The main heading fit within the viewport, and the footer linked to both legal pages in the current language.
- [x] The language switcher could be reached and activated with the keyboard at every width. It kept the same article or legal document in the other language. On legal pages, the contents link showed focus and jumped to the requested section.
- [x] The article rendered the localized cover alt text and the date as `14.12.2026` in Ukrainian and `14 Dec 2026` in English.
- [x] All six pages had the expected document language and canonical URL. Their HTML and sitemap entries had reciprocal `uk` and `en` alternates and Ukrainian `x-default`.
- [x] `/news` and `/en/news` returned 301 to `/#news` and `/en#news`. Validate the destination HTML and verify the redirect separately.

The 10 Nu warnings identify explicit `role="list"` attributes on native lists. This run used one bilingual fixture. Repeat article checks with migrated content and real media on the launch build.

### Local launch preflight

Production-mode local build of `dev` at `eba941e`, 25 December 2026. The database contained one bilingual fixture article. The check used localhost as the site origin and left client integrations and Cloudinary delivery unconfigured.

- [x] **119/119** addresses from the landing redirect map matched the expected HTTP statuses and `Location` headers, with zero failures. The local run used the repository's landing-map checks. The separate migrated-article target checks await a populated release database.
- [x] `/robots.txt` returned HTTP 200, allowed public crawling, disallowed `/admin` and `/admin/`, and advertised the local sitemap URL.
- [x] `/sitemap.xml` returned HTTP 200. All eight unique URLs returned direct HTTP 200. The four language pairs covered the homepages, policy, consent and fixture article, each with reciprocal `uk` and `en` alternates and Ukrainian `x-default`.
- [x] Both homepages returned direct HTTP 200. Canonical URLs and language alternates matched the sitemap. Open Graph had the expected URL, title, description, image, image alt text and reciprocal `uk_UA` and `en_GB` locales. The image URL returned an image.
- [x] Both homepages had valid JSON-LD syntax with Schema.org `WebSite`, `Organization` and `ApartmentComplex` nodes. Verified the locale, canonical page URL, publisher reference, sales contact, postal address and coordinates.
- [x] All four Chrome measurements were under the 1,000,000-byte initial-transfer budget. Each run used a fresh context with cache disabled, DPR 1, no throttling and no interaction. The total excludes video and services outside the base load.

| Route | Viewport | Transferred bytes | Requests | Script bytes | Font requests | First Hero image |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 375 × 812 | 774,538 | 31 | 330,343 | 1 | 1600 px |
| `/en` | 375 × 812 | 749,514 | 31 | 330,343 | 1 | 1600 px |
| `/` | 1440 × 900 | 855,495 | 31 | 330,343 | 1 | 1600 px |
| `/en` | 1440 × 900 | 830,083 | 31 | 330,343 | 1 | 1600 px |

### Rollback point

On the current Vercel project, the production alias resolved to the Ready deployment `dpl_F91Fmxkhn5Y1Rf43qgEXAYyoQ8zh`. The [production workflow](https://github.com/MontrealHouse/MontrealHouse/actions/runs/51779834956) ties that deployment to [`v0.1.5`](https://github.com/MontrealHouse/MontrealHouse/releases/tag/v0.1.5), commit `ead5d71`. The candidate adds no database migrations relative to that tag.

Confirm the rollback target on the final production host before switching DNS. If the release uses the current Vercel project, confirm eligibility for Instant Rollback and follow the [runbook](../RUNBOOK.md#roll-back-the-live-site). The point above identifies the application deployment. Any database recovery is a separate operation.

## Before switching the domain

- [ ] Confirm the production environment from [#32](https://github.com/MontrealHouse/MontrealHouse/issues/32). Record the release commit and the rollback target. Verify that the previous release can run against the current database schema.
- [ ] Repeat public-page layout, images, links, keyboard navigation and console checks on the production host at 375, 768 and 1440 px in both site languages. Include homepages, a migrated article in each language and all four legal URLs. Validate the rendered HTML and check the news-list redirects.
- [ ] Record the admin, migrated content and CRM checks from the owners of those tasks. Obtain confirmation of the controlled production lead check once the CRM and mail setup is ready.
- [ ] Run `pnpm check:redirects <production-origin>`. Expect zero misses for the 119 addresses in the landing redirect map and direct HTTP 200 for both homepages.
- [ ] Check the sitemap, robots rules, canonical URLs, language alternates, Open Graph and structured data. Recheck the landing-page base load against the 1 MB budget.
- [ ] Confirm the release notes, changelog and operational instructions in the [runbook](../RUNBOOK.md).

## Domain switch and live checks

- [ ] Confirm the client's written launch approval, the signed acceptance act, receipt of payment and the agreed launch window. Keep the old site reachable until the switch is confirmed.
- [ ] Verify TLS for `montreal.ua` and `www.montreal.ua`, the canonical host redirect, direct HTTP 200 on `/` and `/en`, and HTTP 200 from `/api/health`. Repeat the 119 redirect checks against the live domain.
- [ ] Check live Binotel substitution on `/` and `/en` for a direct visit and the agreed UTM source in fresh sessions. Match the displayed number and `tel:` in the header, menu, contacts and footer without placing a call. Keep [#28](https://github.com/MontrealHouse/MontrealHouse/issues/28) open until the launch check. Verify any real callback in the separate window agreed with the client.
- [ ] Confirm delivery of the agreed test lead and messenger message in the client's CRM. Check the seven analytics events in the client's tools once the real tags have been configured.
- [ ] Verify the live sitemap and record the client's submission in Search Console.
- [ ] Record the repository handover, transfer of account access, removal of developer access and the contact for the 30-day warranty period.
