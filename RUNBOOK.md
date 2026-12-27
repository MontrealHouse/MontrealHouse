# MontrealHouse Runbook

Operational guide for developing, checking and deploying the MontrealHouse website. Every new service, environment or critical workflow gets exact commands, an owner and a verification procedure here.

**Current state:** the repository holds the Next.js 16 site with the shared tooling (ESLint, Prettier, Husky with commitlint, Knip), Prisma 7 against PostgreSQL (locally in Docker), and the documentation in `docs/`. The migrations create the administrator tables, the form submissions and the news; they are applied locally and in CI. The public site has the landing page in Ukrainian and English and a page for each published news item (`/news/<slug>`, `/en/news/<slug>`). The admin has sign-in, the overview, the accounts screen for the superadmin, the news types and the news with their media, text and publication; the model is described in `docs/architecture/overview.md`.

## Contents

1. [Purpose and boundaries](#1-purpose-and-boundaries)
2. [Environments and sources of truth](#2-environments-and-sources-of-truth)
3. [Access and configuration](#3-access-and-configuration)
4. [Local development](#4-local-development)
5. [Quality checks](#5-quality-checks)
6. [Deployment and rollback](#6-deployment-and-rollback)
7. [Incident response](#7-incident-response)
8. [Common issues](#8-common-issues)

---

## 1. Purpose and boundaries

Use this runbook to start the project locally, check changes, investigate a build failure or record an incident.

- Before changing infrastructure, confirm the repository, branch, environment and target service.
- Do not store tokens, keys, passwords or secret variable values in Git or in this document.
- Collect diagnostic evidence first; base a rollback decision on the confirmed cause.
- Do not describe an endpoint, integration or procedure as available until it has been implemented and verified.
- This document is for whoever operates the system, today and after the hand-over: it states how things are built and run, not who in the team decided or owns what (`docs/rules/boundaries.md`, "Always do").

---

## 2. Environments and sources of truth

| Environment | Code source | Host | Status |
| --- | --- | --- | --- |
| Local | Current checkout | `http://localhost:3000` | Available through `pnpm dev` |
| Test | `dev` branch | Vercel, the Preview environment of the project | Deploys after a green CI run on `dev` |
| Live website | `main` branch | Vercel, the Production environment of the same project | Deploys after a green CI run on `main`; the domain `montreal.ua` is switched at the launch |

Who owns the account behind each environment is recorded in the developers' private notes, not here; at the hand-over every environment the client keeps is moved to the client's own accounts.

---

## 3. Access and configuration

Variable names are listed in `.env.example`; values live only in `.env.local` locally and in each environment's settings. The table grows as each service is connected.

| Variable | Required | Meaning |
| --- | --- | --- |
| `DATABASE_URL` | Yes | The connection string the application uses through the `pg` adapter (on Neon, the pooled host). It must be present when the application is built and started: the client is created when `lib/db.js` is first loaded, and a missing variable fails that load with `Missing environment variable DATABASE_URL`. |
| `DATABASE_URL_UNPOOLED` | Yes | The direct connection string for the Prisma CLI (`migrate`, `generate`, `db seed`), read through `prisma.config.mjs`. On Neon, the host without `-pooler`; locally the same as `DATABASE_URL`. |
| `SITE_URL` | No | The public site origin used by canonical URLs, language alternates, Open Graph, structured data, the sitemap and news share links. Defaults to `https://montreal.ua`. Set it to the environment's origin before building, for example `http://localhost:3000` for local verification. Rebuild when the value changes. |
| `NEXT_PUBLIC_APARTMENT_MODULE_URL` | No | The public HTTPS address used by the apartment tile and layout dialog. If unset or invalid, both links open the current apartment catalogue. Set the client module address before building and verify both links in a new tab. Rebuild when the value changes. |
| `BINOTEL_CALL_TRACKING_URL` | No | The public script URL from the Binotel call tracking snippet. Set it before building. Leave it unset to disable the script. |
| `BINOTEL_CALLBACK_URL` | No | The public script URL from the Binotel Get Call snippet. Set it before building. Leave it unset to disable the widget. |
| `G_PLUS_MESSENGER_ENDPOINT` | No | The public HTTPS endpoint from the G+ Open Lines snippet. Set it before building. Leave it unset to disable the widget. |
| `G_PLUS_MESSENGER_WIDGET_ID` | No | The public embed identifier from the G+ Open Lines snippet. Set it before building. Leave it unset to disable the widget. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | No | The public GA4 Measurement ID (`G-` prefix). Set it before building. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | No | The public Google Ads tag ID (`AW-` prefix). Set it before building. |
| `NEXT_PUBLIC_META_PIXEL_ID` | No | The public numeric Meta Pixel ID. Set it before building. |
| `GOOGLE_TAG_SCRIPT_URL` | For GA4 or Google Ads | Use `https://www.googletagmanager.com/gtag/js`. The site adds the configured tag ID. Set it before building. |
| `META_PIXEL_SCRIPT_URL` | For Meta Pixel | Use `https://connect.facebook.net/en_US/fbevents.js`. Set it before building. |
| `LOG_LEVEL` | No | The lowest level the server logger writes: `debug`, `info`, `warn` or `error`. Default: `info` when `NODE_ENV` is `production`, `debug` otherwise. Read once when the process starts: after a change, restart the process. |
| `CRM_API_URL` | For CRM delivery | The G+ endpoint for creating a lead. Locally, the test CRM: `http://127.0.0.1:4010/api/actions`. Only the live environment points at the real CRM; no other environment ever does. |
| `CRM_API_TOKEN` | For CRM delivery | The company token from the Integrations page of the CRM. Server only; it is never logged and never reaches the browser. |
| `CRM_PARTNER_ID` | For CRM delivery | The partner id from the client's integration data. The G+ documentation places it on the Integrations page, which needs an account that can see it. |
| `CRM_BUILDING_ID` | For CRM delivery | The id of the building in the CRM, shown in the Ad Center records as `Objects: <id>: Montreal House`. |
| `CRM_APARTMENT_FORM_ID` | For CRM delivery | The Adv ID (`adv_id`) of the Ad Center record, lead channel "Form (partner API)", for the apartments source. A value that no record has still creates the lead, but without the Marketing link. |
| `CRM_PARKING_FORM_ID` | For CRM delivery | The Adv ID (`adv_id`) of the Ad Center record for the parking source, as above. It must differ from the apartments id. |
| `MAIL_HOST` | For the e-mail copy | The SMTP host. Locally `localhost` (Mailpit); with the transactional mail service, `smtp.resend.com`. |
| `MAIL_PORT` | For the e-mail copy | The SMTP port, a whole number 1–65535. Port 465 uses TLS from the first byte; any host other than a local one must negotiate TLS on any port, or the attempt fails. Locally `1025`. |
| `MAIL_USER` | For the e-mail copy, except a local host | The SMTP login. With Resend, `resend`. |
| `MAIL_PASSWORD` | For the e-mail copy, except a local host | The SMTP password. With Resend, an API key of the account. Server only; it is never logged and never reaches the browser. |
| `MAIL_FROM` | For the e-mail copy | The sender address, on a domain the mail service has verified. |
| `MAIL_TO` | For the e-mail copy | The one recipient of every copy. On the test environment a developer's mailbox, never the client's address. |
| `CRON_SECRET` | For the retry and media clean-up routes | The bearer token `POST /api/outbox/retry` and `POST /api/media/cleanup` require. Without it both routes answer 401 to every call. Use a long random value, for example the output of `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`, written without quotes and without spaces after it. |
| `TEST_CRM_MODE` | No | Local only, read by `pnpm test-crm` when it starts: `success` (default), `reject`, `error` or `delay`. Not read from `.env.local`; set it in the terminal. |
| `CLOUDINARY_CLOUD_NAME` | For media uploads | The cloud name of this environment's Cloudinary account. Each environment has its own account: development uses a separate account, the live site uses the client's account. Read when an upload is signed; without it the signing request answers 500 and the log names the missing variable. The site builds and runs without it. |
| `CLOUDINARY_API_KEY` | For media uploads | The account's API key. The server returns it only to a signed-in administrator, inside the signing response; it is never part of the page code. |
| `CLOUDINARY_API_SECRET` | For media uploads | The account's API secret. It signs uploads on the server and never leaves the server. |
| `MEDIA_CLEANUP_DELETE_ENABLED` | No | `true` allows `POST /api/media/cleanup` to delete files; any other value or none lets it only list them (see "Media clean-up" below). Set it only where this environment's Cloudinary account serves this one database: the live site. |

### Binotel verification without calls

Copy the public `src` URL from each Binotel snippet into its matching variable. Both scripts must use HTTPS on `widgets.binotel.com`. Rebuild after changing either value. For a test deployment, confirm with the client that the Binotel configuration supports its hostname and that `utm_source=test` matches a configured tracking source.

1. In a fresh browser session, open `/` and `/en`. Use the Network panel to check that both Binotel scripts load without blocking the main content. Check the console for errors. With both variables unset, check that neither script is requested.
2. Compare plain `/` with `/?utm_source=test` in separate fresh browser sessions. Compare the displayed number and the `tel:` target in the header, mobile menu, contacts and footer. If the test domain is unsupported, record that and repeat the check on the live domain during launch.
3. Open Get Call from the copper button at the right edge. Verify the button is visible on the first screen and the provider form uses the site palette. Close the form without submitting a request.
4. In the Binotel account, verify the 30-second callback offer, the 60-second first display, the 240-second repeat delay, and the 40- and 15-second page delays. Set one repeat per session, three connection attempts, and no more automatic impressions after a callback request. Leave the provider button enabled so the site button can open the same form. Verify the timing in a fresh browser session during business hours. Coordinate any live callback check with the client.

### G+ messenger verification

Set the public endpoint in `G_PLUS_MESSENGER_ENDPOINT` and the embed identifier in `G_PLUS_MESSENGER_WIDGET_ID` from the supplied snippet, then build for the intended domain. Use an Open Lines configuration with linked messenger channels. The G+ endpoint must allow the deployed site origin through CORS. When G+ has no supported links, is unconfigured, or is unavailable, the launcher uses the default Facebook, Telegram, and Viber links.

1. After deployment to the client domain, check that the request to the configured G+ endpoint succeeds on both languages and the returned links appear in the menu. Open each link without sending a message.
2. Check the contact dock on both languages at 375, 768, 1440, and 1920 px. Expect a bottom bar at the two smaller widths and right-edge tabs at the two larger widths. Check that it clears the hero, open dialogs, and the contact form on smaller screens.
3. Leave either G+ variable unset and rebuild. Check that the page sends no G+ request and that the three default links still appear.
4. Analytics can observe activated channel links via `[data-track="messenger_click"]`. The launcher itself carries no analytics event.

### CRM delivery

A stored request is sent to the CRM right after the visitor sees the thank-you state; a failed or missed one waits for the retry route. Delivery to the client's live CRM is verified: the CRM answers an accepted lead with HTTP 2xx and `{"success": true}` and a wrong token with HTTP 403. Nothing calls the retry on a schedule yet; the trigger is set when the hosting is chosen. Until then it runs when called by hand.

The state of each request is in the `Lead` table: `crmStatus`, `crmAttempts`, `crmAttemptedAt`, `crmLastError`. The e-mail copy has its own columns and its own attempts (see "Mail delivery" below); a failure of one destination never stops the other.

| `crmStatus` | Meaning |
| --- | --- |
| `pending` | No attempt yet, or the CRM variables are incomplete (the log shows `crm_not_configured` once per process) |
| `sending` | An attempt is running; a row stuck here for 10 minutes is taken again by the retry, with the warning `crm_attempt_reclaimed` — unless it was the eighth attempt (see "An eighth attempt left in `sending`" below) |
| `sent` | The CRM answered HTTP 2xx with `success: true` |
| `failed` | Any other result; the retry sends it again, up to 8 attempts in all |

**Run the retry by hand:**

```bash
curl -X POST https://<site>/api/outbox/retry -H "Authorization: Bearer <CRON_SECRET>"
```

The answer is counts only, for example `{"ok":true,"data":{"selected":3,"crm":{"sent":1,"failed":0,"skipped":0,"deferred":0},"mail":{"sent":3,"failed":0,"skipped":0,"deferred":0}}}`, and the log writes the same counts as `outbox_retry_finished`. `selected` counts requests; the counts under `crm` and `mail` count attempts. For each destination whose variables are complete, a run takes up to 10 requests due for it, oldest first: `failed`, `pending` older than 5 minutes and `sending` older than 10 minutes, each with fewer than 8 attempts of that destination. A destination with incomplete variables is not selected at all, so requests waiting only for it never fill a run. A request due for both destinations gets the CRM attempt first, then the mail attempt; a destination that already has a request is never sent it again. An attempt starts only while the route's time budget leaves room for it — 25 seconds for the CRM, 55 seconds for mail; `deferred` counts attempts left for the next run. `skipped` counts attempts another run took first. Without the token or with a wrong one the route answers 401, and `GET` answers 405; neither touches the table.

**Read a failure.** `crmLastError` is JSON with the code, the HTTP status and the attempt id; the log record `crm_delivery_failed` carries the same `leadId` and `attemptId`. The CRM's own answer is never stored. The warning `crm_result_discarded` marks a late result of an attempt that another run had already taken back: nothing is stored, and the run counts the request as `skipped`.

| Code | Cause |
| --- | --- |
| `crm_rejected` | HTTP 2xx, but `success` is not `true`: the CRM refused the request (check the partner id and the form ids) |
| `crm_unreadable` | HTTP 2xx with a body that is not JSON |
| `crm_status` | HTTP 3xx, 4xx or 5xx; the status is in `status`. A wrong token is 403 |
| `crm_timeout` | No answer within 15 seconds |
| `crm_unreachable <code>` | No connection, for example `ECONNREFUSED` or `ENOTFOUND` |

**After 8 attempts** a request stays `failed` and the retry no longer takes it. Fix the cause first, then return the requests to the queue and run the retry:

```sql
UPDATE "Lead" SET "crmAttempts" = 0 WHERE "crmStatus" = 'failed' AND "crmAttempts" >= 8;
```

**An eighth attempt left in `sending`.** If the process stops during the eighth attempt, the row stays `sending` with 8 attempts: the retry no longer takes it, and the query above does not touch it. A stopped attempt does not show whether the CRM received the lead. Find such rows — older than 10 minutes, so no attempt is still running:

```sql
SELECT "id", "crmAttemptedAt" FROM "Lead" WHERE "crmStatus" = 'sending' AND "crmAttempts" >= 8 AND "crmAttemptedAt" < now() - interval '10 minutes';
```

Look for each lead in the CRM. If it is there, mark the row delivered:

```sql
UPDATE "Lead" SET "crmStatus" = 'sent', "crmLastError" = NULL WHERE "id" = '<id>';
```

If it is not, fix the cause, return the row to the queue and run the retry:

```sql
UPDATE "Lead" SET "crmStatus" = 'failed', "crmAttempts" = 0 WHERE "id" = '<id>';
```

A repeated attempt after a lost answer can reach the CRM twice; whether the CRM merges such a repeat into the existing lead depends on its own setting for repeated requests and duplicates.

**How a lead appears in the CRM.** Each field of the lead card comes from one request parameter:

| Lead card | Parameter | Value |
| --- | --- | --- |
| Name | `name` | The first and last name, in one line |
| Phone | `phone` | The phone number from the form |
| Objects | `building_id` | `CRM_BUILDING_ID` |
| Language | `lang` | The site language of the request |
| Marketing | `adv_id` | The Ad Center record whose Adv ID is `CRM_APARTMENT_FORM_ID` or `CRM_PARKING_FORM_ID`, by the visitor's interest |
| Note | `note` | The call time, the purpose, the interest and the page, one per line |
| UTM Tags | `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | The UTM tags the request arrived with |
| Source | — | Set by the CRM itself |

**Verify against the live CRM.** Repeat this check after a change to the delivery or to the CRM variables.

1. Tell the client's CRM team that test leads will arrive.
2. Use the live environment, or one supervised run from a developer computer. In the second case, put the live CRM values in `.env.local` only for the duration of the check.
3. Send an apartments request with a name that marks it as a test. Expected: `crmStatus` is `sent` with 1 attempt, and the Marketing row of the lead card shows the Ad Center record of the apartments source.
4. Send a parking request the same way. Expected: the same, with the record of the parking source.
5. Set a wrong `CRM_API_TOKEN`, restart and send a request. Expected: `failed`, `crm_status` 403.
6. Restore the token, restart and run the retry by hand. Expected: `sent`, 2 attempts.
7. Ask the CRM team to delete the test leads. Remove the live values from `.env.local`.

### Mail delivery

Every stored request also goes as an e-mail copy to the one address in `MAIL_TO`, right after the visitor sees the thank-you state, independently of the CRM. The site sends it over SMTP through Nodemailer (`lib/mail/`): a plain-text and an HTML version in Ukrainian with the form fields, the receive time in Kyiv time, the page, the site language and the UTM tags. Each copy carries a `Message-ID` and a `Date` taken from the request and a `Resend-Idempotency-Key` header, `lead-mail/<request id>`, so the mail service delivers a repeated attempt only once within 24 hours. One send is cut off after 45 seconds.

The state is in the `Lead` table: `mailStatus`, `mailAttempts`, `mailAttemptedAt`, `mailLastError`.

| `mailStatus` | Meaning |
| --- | --- |
| `pending` | No attempt yet, or the mail variables are incomplete (the log shows `mail_not_configured` once per process, with the name of the first missing variable in `code`) |
| `sending` | An attempt is running; a row stuck here for 10 minutes is taken again by the retry, with the warning `mail_attempt_reclaimed` — unless it was the eighth attempt (see "An eighth attempt left in `sending`" below) |
| `sent` | The SMTP server accepted the message. Whether it reached the inbox is in the mail service's log |
| `failed` | Any other result; the retry sends it again, up to 8 attempts in all |

**Read a failure.** `mailLastError` is JSON with the code, the SMTP reply code (or `null` when the server never answered) and the attempt id; the log record `mail_delivery_failed` carries the same `leadId` and `attemptId`. The server's reply text is never stored or logged.

| Code | Cause |
| --- | --- |
| `mail_auth_refused` | The server refused the login: check `MAIL_USER` and `MAIL_PASSWORD` |
| `mail_timeout` | The server did not answer in time, or one send passed 45 seconds |
| `mail_rejected` | The server answered with a refusal; the reply code is in `status`. Check that `MAIL_FROM` is on a verified domain and that `MAIL_TO` is valid |
| `mail_unreachable <code>` | No connection, the host was not found, or TLS failed, for example `ECONNREFUSED`: check the host, the port and that the server allows outgoing connections to that port |
| `mail_failed <code>` | Any other error; the code is the one in the [Nodemailer error reference](https://nodemailer.com/errors) |

**After 8 attempts** a request's mail stays `failed` and the retry no longer takes it. Fix the cause first, then return the requests to the queue and run the retry:

```sql
UPDATE "Lead" SET "mailAttempts" = 0 WHERE "mailStatus" = 'failed' AND "mailAttempts" >= 8;
```

**An eighth attempt left in `sending`.** If the process stops during the eighth attempt, the row's mail stays `sending` with 8 attempts: the retry no longer takes it, and the query above does not touch it. A stopped or cut-off send does not show whether the server accepted the message ([Nodemailer, "An abort does not mean the message was not delivered"](https://nodemailer.com/guides/cancelling-a-send#an-abort-does-not-mean-the-message-was-not-delivered)). Find such rows — older than 10 minutes, so no attempt is still running:

```sql
SELECT "id", "mailAttemptedAt" FROM "Lead" WHERE "mailStatus" = 'sending' AND "mailAttempts" >= 8 AND "mailAttemptedAt" < now() - interval '10 minutes';
```

Look for each copy in Resend → Emails, by the request id in the message or the time of the attempt. If it was delivered, mark the row sent:

```sql
UPDATE "Lead" SET "mailStatus" = 'sent', "mailLastError" = NULL WHERE "id" = '<id>';
```

If it was not, fix the cause, return the row to the queue and run the retry:

```sql
UPDATE "Lead" SET "mailStatus" = 'failed', "mailAttempts" = 0 WHERE "id" = '<id>';
```

**Connect the mail service.** The copy is sent through Resend from an address on a subdomain of the client's domain:

1. In Resend → Domains, add the sending subdomain with the region, keep the return path `send`, leave click and open tracking and receiving off.
2. The client's technical support adds the records from the domain's Records tab to DNS, exactly as shown. They sit on the subdomain; the root domain's MX and SPF do not change. Add a `_dmarc` record only if the root domain has none.
3. When the records are in place, press Verify in Resend; the domain's status must become Verified.
4. In Resend → API keys, create a key with sending access, one key per environment.
5. Set the variables: `MAIL_HOST=smtp.resend.com`, `MAIL_PORT=465`, `MAIL_USER=resend`, `MAIL_PASSWORD` the key, `MAIL_FROM` an address on the verified subdomain, `MAIL_TO` the recipient. Restart or redeploy so the server reads them.
6. Send a test request through the form and check the copy in the recipient's mailbox and in Resend → Emails: the status must be Delivered.

Before the domain is verified, Resend sends only from `onboarding@resend.dev` and only to the address of its own account; this works over SMTP as well.

### Public analytics verification

Set the confirmed public IDs and their script URLs before building. The public layout loads GA4 and Google Ads through one Google tag and loads Meta Pixel separately after hydration. An empty or invalid ID disables that destination. An empty or invalid script URL disables the corresponding script. Use the HTTPS URLs in the table without a query or fragment. Analytics uses direct tags without a consent gate. Keep the IDs empty until the client approves the configuration and event list.

| Event | Trigger | Site parameters |
| --- | --- | --- |
| `form_submit` | The callback form is saved as a lead | `form_id`, `entry`, `interest`, `purpose` |
| `phone_click` | A phone link is activated | None |
| `messenger_click` | A G+ messenger channel is opened | None |
| `open_3d_module` | The configured 3D module link is opened from the apartment gallery or dialog | None |
| `open_layout_card` | A layout tile is opened | None |
| `view_news_block` | The news section enters the viewport for the first time during the page view | None |
| `language_change` | A different language is selected in the header or mobile menu | `locale` |

1. With the IDs empty, open `/` and `/en` in a fresh browser session and confirm that Network shows no Google or Meta analytics requests. Record the page weight with an empty cache.
2. With the confirmed IDs set, check the seven events on both pages in [GA4 DebugView](https://support.google.com/analytics/answer/7201382) and the [Meta Pixel Helper](https://www.facebook.com/business/help/198406697184603). Use test input for the callback form. Confirm that the payload has only the site parameters listed above, without names, phone numbers or e-mail addresses. Check GA4's automatic form interaction measurement for duplicate `form_submit` events.
3. Check the Google Ads tag in [Tag Assistant](https://tagassistant.google.com/). Conversion actions are configured in the client's account.
4. Check the browser console and record the page weight with an empty cache and the tags enabled.

### Media uploads (Cloudinary)

Files are stored in Cloudinary, never in the database: the database keeps only pointers (`publicId`, width, height). An upload from the admin takes three steps:

1. The admin page sends `POST /admin/api/cloudinary/sign` with the JSON body `{"folder":"news"}`. The endpoint needs a signed-in administrator; without a session it answers 401, for any other folder 422.
2. The server signs the upload parameters with the API secret (SHA-256) and returns the cloud name, the API key, the signature and the parameters.
3. The browser sends the file with these values straight to Cloudinary. Cloudinary accepts only JPG, PNG and WebP, puts the file in the folder `news` and gives it a `publicId` that starts with `news/`.

The accounts have no unsigned upload presets, and none may be added: an unsigned preset lets anyone upload to the account.

The signature uses the `folder` parameter, which places the file and prefixes its `publicId` the same way in both Cloudinary folder modes, fixed and dynamic. Before connecting a new account, read its folder mode on the account's Dashboard ("Folder mode") and check it against this section.

To check the endpoint without a session:

```bash
curl -s -i -X POST -H "Content-Type: application/json" -d '{"folder":"news"}' http://localhost:3000/admin/api/cloudinary/sign
```

The answer is `401` with `"ok":false` and `"code":"UNAUTHENTICATED"` in the body.

### Media clean-up

A photo uploaded in the admin goes straight to Cloudinary, before the news item is saved. A photo removed from a form, a photo in a form that was never saved and a photo dropped from a published item stay in the account. `POST /api/media/cleanup` finds such files and removes them. Nothing runs on its own: a person starts it.

What one run does:

1. It reads every place in the database that points to a photo: `NewsMedia.publicId` and the photos inside the unpublished changes of a published item (`News.draft`).
2. It lists the files under `news/` in this environment's Cloudinary account, 500 per request.
3. A candidate is a file that nothing in the database points to and that was uploaded more than 7 days ago. The 7 days protect a photo in a form that is still open.
4. Without a body the route only lists the candidates. With `{"apply": true}` it deletes them one by one, and only when `MEDIA_CLEANUP_DELETE_ENABLED=true`.

**Where deletion is allowed.** Only where the Cloudinary account serves this one database: the live site. An account that serves several databases (the development account is shared by the local databases and the test environment) has files that this database does not point to but another one does, and the run would delete them. There the variable stays unset; set it only for a one-off check, knowing that the files of the other databases older than 7 days go.

**Delete unused files:**

1. Tell the editors. Each one saves the changes they need and closes every open news form.
2. Until the run ends, nobody edits news and no import runs.
3. List the candidates and check the list:
   ```bash
   curl -X POST https://<site>/api/media/cleanup -H "Authorization: Bearer <CRON_SECRET>"
   ```
   Result: `{"ok":true,"data":{"found":N,"candidates":[{"publicId":"news/…","bytes":…,"uploadedAt":"…"}]}}`.
4. Delete them:
   ```bash
   curl -X POST https://<site>/api/media/cleanup -H "Authorization: Bearer <CRON_SECRET>" -H "Content-Type: application/json" -d '{"apply":true}'
   ```
   Result: `{"ok":true,"data":{"found":N,"deleted":…,"skipped":…,"failed":…,"deferred":…}}`.
5. List again and read the actual list. Look in the log for `media_cleanup_delete_failed`. Decide whether to run the delete again. The new list need not equal `failed` plus `deferred` of the previous run: a delete that missed its deadline may still finish later, and other files may pass the 7 days in the meantime.
6. Tell the editors they can work again. They open the forms anew instead of continuing in a form left open.

Warning: a photo uploaded more than 7 days ago into a form that stayed open is a candidate. If the form is saved during the run, or afterwards from that same open form, the photo may already be deleted and the news item shows no photo. Steps 1, 2 and 6 prevent this.

| Count | Meaning |
| --- | --- |
| `found` | Candidates when the run started |
| `deleted` | Deleted; a file Cloudinary no longer has counts here too |
| `skipped` | Became used between the list and the delete; kept |
| `failed` | Cloudinary refused or did not answer within 20 seconds; the file may stay, run again later |
| `deferred` | Not tried because the run's time ran out (the route has 300 seconds, about 500 files); run again |

| Answer | Meaning |
| --- | --- |
| 401 `UNAUTHENTICATED` | No `Authorization` header or a wrong `CRON_SECRET` |
| 403 `FORBIDDEN` | `apply` without `MEDIA_CLEANUP_DELETE_ENABLED=true`; nothing deleted |
| 405 | A `GET`; the route answers only `POST` |
| 422 `VALIDATION_FAILED` | The body is not a JSON object, or `apply` is not `true` or `false` |
| 429 `RATE_LIMITED` | Cloudinary's hourly limit of Admin API requests is used up (500 an hour on the free plan); nothing deleted, run again after an hour |
| 500 `INTERNAL_SERVER_ERROR` | The run stopped before any deletion; the log says why |
| 502 `UPSTREAM_FAILED` | Cloudinary did not answer while the files were listed; nothing deleted, run again later |

Log records (no record carries a file name):

- `media_cleanup_run` — the counts of a run.
- `media_cleanup_delete_disabled` — `apply` refused because the variable is off.
- `media_cleanup_unknown_pointer` with `columns` — the database has a column named `publicId`, ending in `PublicId` or named `draft` that the clean-up does not know. Nothing deleted. A developer adds the column to `lib/media/media-references.js`.
- `media_cleanup_no_references` — the database points to no photo at all, so `DATABASE_URL` may name the wrong database. Nothing deleted.
- `media_cleanup_incomplete_list` with `code` — the file list did not complete: the time ran out, Cloudinary did not answer, or its limit was reached. Nothing deleted.
- `media_library_search_failed` with `code` and `statusCode` — Cloudinary's answer to one list request.
- `media_cleanup_delete_failed` with `code` and `statusCode` — one file was not deleted.

### Public Location map (OpenFreeMap)

The visitor's browser loads public OpenFreeMap tiles and glyphs when the Location section approaches the viewport. It needs no credentials. If those requests fail or WebGL is unavailable, the section displays the local SVG diagram and keeps the Google Maps link available.

### Latest news on the landing page

The landing page renders the ten latest published news items. When a visitor scrolls the row near its end, the browser asks `GET /api/news/latest` for the next ten. The route is public and only reads; it needs no credentials and is not cached, so each answer reflects the database at that moment.

The query names the locale and the last card shown: `locale` (an enabled locale code), `publishedOn` and `createdAt` (ISO date-times) and `id` (the item's id). The answer is `{"ok":true,"data":{"news":[…],"hasMore":true|false}}`; `hasMore` is `false` when no older item is left. A missing or wrong parameter answers `422` with `"code":"VALIDATION_FAILED"`.

```bash
curl -s -i "http://localhost:3000/api/news/latest?locale=uk"
```

Without the card fields this returns `422`, which confirms the route answers. An item appears in the answer only when it is published and has the requested locale's translation.

---

## 4. Local development

### Prerequisites

- Node.js 26 — `nvm use` reads `.nvmrc`.
- pnpm 12 — the version is pinned in `packageManager` in `package.json`; pnpm switches to it inside the project.
- Docker Desktop — for the local database and Mailpit.

### Start

```bash
nvm use
pnpm install
pnpm db:up
pnpm db:migrate:deploy
pnpm db:seed         # the reference rows the admin needs, see "Local database and mail"
pnpm admin:account   # the first administrator, see "Administrator accounts"
pnpm dev
```

### Local database and mail

`pnpm db:up` starts two containers from `docker-compose.db.yml` with the settings from `.env.local` (`pnpm db:down` stops them; the data stays in the `postgres_data` volume):

| Container | Port | What for |
| --- | --- | --- |
| `montrealhouse-postgres` (PostgreSQL 18) | `DB_PORT` from `.env.local`, 5435 by default | The local database; `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in `.env.local` point to it |
| `montrealhouse-mailpit` | 1025 (SMTP), 8025 (web) | Catches every e-mail the app sends locally; read them at `http://localhost:8025` |

`.env.local` for the local database (no secrets — these are the container's own credentials):

```text
DATABASE_URL=postgresql://montrealhouse:montrealhouse@localhost:5435/montrealhouse?schema=public
DATABASE_URL_UNPOOLED=postgresql://montrealhouse:montrealhouse@localhost:5435/montrealhouse?schema=public
DB_PORT=5435
MAIL_HOST=localhost
MAIL_PORT=1025
MAIL_FROM=website@notifications.montreal.ua
MAIL_TO=leads@example.test
```

Mailpit needs no login, so `MAIL_USER` and `MAIL_PASSWORD` stay unset locally; it accepts any recipient and delivers nothing further. Send a request through the form: the copy appears at `http://localhost:8025`, and the request's `mailStatus` becomes `sent`. To check a failure, stop the catcher with `docker stop montrealhouse-mailpit`, send a request — `mailStatus` becomes `failed` with `mail_unreachable ECONNREFUSED`, while the CRM delivery is unaffected — then `docker start montrealhouse-mailpit` and run the retry. Mailpit keeps messages in memory: a restart empties it.

Prisma commands: `pnpm db:validate`, `pnpm db:generate` (also runs after every `pnpm install`), `pnpm db:migrate:dev --name <name>`, `pnpm db:migrate:deploy`, `pnpm db:migrate:status`, `pnpm db:seed`. The Prisma CLI reads `.env.local` through `prisma.config.mjs` and uses `DATABASE_URL_UNPOOLED`.

After cloning: `pnpm db:up`, then `pnpm db:migrate:deploy` (or `pnpm db:migrate:dev`), then `pnpm db:migrate:status` — it must report «Database schema is up to date!», then `pnpm db:seed`. The first migration runs `CREATE EXTENSION IF NOT EXISTS citext` (case-insensitive e-mail), so the database role needs the right to create that extension: the local container's role and the CI role are superusers, and on Neon the project's role can create `citext`.

`pnpm db:seed` creates the reference rows the admin needs: the three news types (construction progress, offer, news) with Ukrainian and English names. Run it once on every new database, after `migrate deploy`. A type is matched by its slug: an existing type is left as it is, so a rerun prints «0 created, 3 unchanged» and changes nothing, and a type renamed in the admin keeps its new name; a type deleted in the admin comes back on the next run. The names are data: change them in the admin, not in the seed. The seed reads `DATABASE_URL_UNPOOLED` and refuses a database whose host is not local unless the command carries `--allow-remote`:

```bash
pnpm exec prisma db seed -- --allow-remote
```

In PowerShell an unquoted `--` never reaches the script: write `pnpm exec prisma db seed '--' --allow-remote`.

A `DATABASE_URL_UNPOOLED` set in the terminal wins over `.env.local`: read the `Datasource` line the CLI prints before `migrate dev` or `migrate reset` does anything. `reset` asks for confirmation once; `--force` or a non-interactive shell skips the prompt, and it then drops the database it names.

### Local test CRM

`pnpm test-crm` starts `scripts/test-crm.js`, a small server on `http://127.0.0.1:4010/api/actions` that plays the CRM for local checks. It is not a test mode of G+ and never contacts it. It prints every request it receives with the parameter values (the token masked), so send it fictional data only.

`.env.local` for local delivery — fictional values; the two form ids must differ:

```text
CRM_API_URL=http://127.0.0.1:4010/api/actions
CRM_API_TOKEN=test-token
CRM_PARTNER_ID=test-partner
CRM_BUILDING_ID=test-building
CRM_APARTMENT_FORM_ID=montreal_callback_apartment
CRM_PARKING_FORM_ID=montreal_callback_parking
CRON_SECRET=<a random local value>
```

Restart `pnpm dev` after changing these: the server reads them when it starts.

The mode is set in the terminal when the test CRM starts; stop it with Ctrl+C and start it again to change the mode:

| Mode | Answer | Expected `crmStatus` |
| --- | --- | --- |
| `success` (default) | 200 `{"success":true}` | `sent` |
| `reject` | 200 `{"success":false}` | `failed`, `crm_rejected` |
| `error` | 503 | `failed`, `crm_status` 503 |
| `delay` | 200 after 20 seconds | `failed`, `crm_timeout` (the site waits 15 seconds) |

```powershell
$env:TEST_CRM_MODE='error'; pnpm test-crm
Remove-Item Env:TEST_CRM_MODE
```

A request without `token` or `partner_id`, or with another `action`, gets `{"success":false}` in every mode; a body that is not form-encoded gets 400. To check a missing configuration, comment out one CRM variable, restart `pnpm dev` and send the form: the request stays `pending` with 0 attempts, and the test CRM receives nothing.

### Public search metadata

Set `SITE_URL` to the intended canonical origin before building. The default social image is shared by Open Graph and the large-image Twitter card. On Vercel, enable system environment variables so that `VERCEL_PROJECT_PRODUCTION_URL` resolves the image path on the project's public production host. With the system variable unset, the image resolves against the canonical origin. A news article with its own image keeps its absolute media URL.

Check the canonical and language alternates for `/` and `/en`. Open each `og:image` URL without signing in and verify the Telegram card from the deployed URL. Check `/robots.txt` and `/sitemap.xml` on the deployed host. The sitemap includes the homepages, both legal documents in both languages and published news in each available translation. The admin stays outside the sitemap.

### Public legal documents

The Ukrainian and English privacy policy and personal data consent live in `messages/legal/uk.json` and `messages/legal/en.json`. The keys `privacy` and `consent` hold the client's approved text. Apply client-approved edits to these files and keep heading order, list items and contact details in sync with the approved source.

Check `/privacy`, `/personal-data-consent`, `/en/privacy` and `/en/personal-data-consent` after an update. Verify that the footer opens both documents and that the lead form opens the consent document in a separate tab in the selected language.

### Administrator accounts

The admin is at `/admin`; it is in Ukrainian and needs an account to sign in. Accounts have two roles, `superadmin` and `marketing` (`docs/architecture/decisions.md`, decision C1); only `superadmin` manages accounts, and only `marketing` accounts. On the accounts screen, `/admin/accounts`, a `superadmin` sees every account, creates a `marketing` account with a first password, and on the account's page deactivates or reactivates it and sets a new password; deactivating an account or setting its password ends its sessions at once. A `superadmin` account is created, and its password set anew, only from the command line, which needs access to the server. The first account is created the same way:

```bash
pnpm admin:account
```

The script asks, one question at a time: the action (`1` create an administrator, `2` set a new password), the role for a new account (`1` superadmin, `2` marketing), the e-mail, and the password twice — nothing is shown while you type it; 12 to 128 characters. It then prints the database host, the action, the e-mail and the role, and writes nothing until you type `yes`. Setting a new password also ends every session of that account. The script needs an interactive terminal (the VS Code terminal is fine; a piped input is refused), reads `DATABASE_URL_UNPOOLED` from `.env.local` or the environment, and refuses a database whose host is not local unless the command carries `--allow-remote`:

```bash
pnpm admin:account --allow-remote
```

A sign-in is limited to five failed attempts per e-mail and thirty per address in fifteen minutes; a session lasts 24 hours and is not extended, after which the user signs in again.

---

## 5. Quality checks

The gate runs before a commit, a pull request or "done" (`docs/rules/verification.md`); each command must exit with 0:

```bash
pnpm lint
pnpm format:check
pnpm knip
pnpm build
```

There is no automated test runner; behaviour is checked by hand at `http://localhost:3000`.

### Preview the production build locally

Use `localhost` as the bind hostname and as the browser hostname.

Stop `pnpm dev` first if it is using port `3000`.

```bash
pnpm build
pnpm start --hostname localhost --port 3000
```

Check `http://localhost:3000/` for Ukrainian and `http://localhost:3000/en` for English. Both should return HTTP 200. The explicit bind hostname `127.0.0.1` can cause a 307 loop on `/` when Next.js processes the internal locale rewrite. Restart with `--hostname localhost` if that happens. [Next.js rewrite issue](https://github.com/vercel/next.js/issues/94745)

Husky runs ESLint and Prettier on the staged files before a commit and checks the commit message with commitlint (`CONTRIBUTING.md`).

### Check public error pages

Use a production build on `localhost`. With a working local database, open a missing article in both locales and check for HTTP 404. Start a separate local instance pointed at an unavailable test database to check HTTP 500 on a direct article request in both locales. In an isolated working copy, use a temporary public page that fails during rendering to check HTTP 500 outside news. Disable JavaScript in the browser and verify that the 404 cutout, the whole 500 photo and the language and navigation links render. Use the landing page and a published article for the 200 controls.

The public document fallback uses the response from the same Next.js process on `localhost` or the deployment-specific `VERCEL_URL` on Vercel. Enable Vercel system environment variables. Where the deployment URL is protected, Vercel supplies `VERCEL_AUTOMATION_BYPASS_SECRET` after an operator configures Protection Bypass for Automation. The app sends it only as a server-side header to the deployment URL. Verify both error statuses on the deployed origin before release.

### Check the old site redirects

Build the production app and start it with `pnpm start --hostname localhost --port 3000`. Run `pnpm check:redirects http://localhost:3000` against that build, then repeat the command with the live origin during launch. The checker reads `scripts/legacy-sitemap.txt`, the 149-address snapshot from the design team, and checks the 119 entries in the landing redirect scope. It checks the status and Location of each redirect without following it automatically. The canonical pages `/` and `/en` must answer 200 directly. The trailing slash on `/ru/` may be normalized before the redirect to `/`.

It also checks the 633 old news addresses: 211 items under `/news/info/`, `/en/news/info/` and `/ru/news/info/`. The 178 imported items lead to their new page in the same language (Russian to Ukrainian), and the 33 items that were not imported lead to the news block of the landing page; the list lives in `lib/site/legacy-article-redirects-data.js`, and every other address under `/news/info/` falls back to the news block too. After the redirects it opens every page they lead to, which must answer 200.

The checker prints mismatches and exits with a nonzero status if any address fails.

### Landing page performance before release

The initial landing page load has a budget of **1 MB transferred (1,000,000 bytes)**. Measure `/` and `/en` at 375 × 812 and 1440 × 900 CSS pixels with device pixel ratio 1. Build and start the app in production mode on `localhost`. Use a free port and leave the client integration identifiers unset for the measurement. Keep the hero video, the external 3D catalogue, and the client's analytics, telephony and messaging scripts outside the base-load total.

For each route and viewport, use a fresh browser profile or disable the cache in Chrome DevTools. Open the page from the top, allow the initial network requests to settle, and record transferred bytes and request count before scrolling or interacting. Also record transferred script bytes, font requests, and the first Hero photo's requested width. Use the same browser, viewport, device pixel ratio and settings for each before-and-after pair. For transfer totals, leave CPU and network throttling off. [Chrome DevTools Network reference](https://developer.chrome.com/docs/devtools/network/reference/)

Record a separate reload of `/` at 375 × 812 on an applied mobile network profile with 4× CPU slowdown. Record the network and CPU profile, the LCP time and element, and CLS. The LCP element should be the first Hero photo and CLS should be below 0.05. On the same profile, record a separate interaction trace while advancing and returning one Hero slide. Report the lab interaction timing with the scenario. Record field INP separately when real-user data is available. [Chrome DevTools Performance reference](https://developer.chrome.com/docs/devtools/performance/reference/) · [Interaction to Next Paint](https://web.dev/articles/inp)

Include the before-and-after results and any unchecked scenarios in the pull request. Compare the visible page at 375, 768 and 1440 px and check responsive image requests at those widths.

---

## 6. Deployment and rollback

The site runs on Vercel, in one project. Only the GitHub Actions workflow `.github/workflows/deploy-vercel.yml` deploys it; the project has no Git connection, and work branches get no deployments.

**How a deployment happens:**

1. A push to `dev` or `main` runs CI.
2. After a green CI run, the workflow deploys that commit, unless the branch already has a newer commit. `dev` goes to the Preview environment (the test environment), `main` to Production (the live site).
3. The build reads the variables of its environment from the project settings (section 3). Production: the production database, the client's Cloudinary account, the CRM and mail settings, `MEDIA_CLEANUP_DELETE_ENABLED=true`. Preview: the `dev` database branch, the development Cloudinary account, no CRM settings.

The workflow needs the repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`. A missing one stops the job with `Missing GitHub Actions secret: <name>`.

**Roll back the live site:**

1. In the project, open the Production Deployment tile and choose **Instant Rollback**, or run `vercel rollback <deployment-url-or-id>`.
2. Choose the deployment to return to, and confirm. Vercel moves the domains to that deployment. Nothing is rebuilt, and the deployment keeps the environment variables it was built with.
3. After a rollback, Vercel stops moving the domains to new production deployments: a push to `main` does not replace the rolled-back site. When the fix is live in a new deployment, promote it in the project, or run `vercel promote <deployment-url-or-id>`.

Only a deployment that was once in Production can be a rollback target; on the Hobby plan, only the previous one.

Warning: a rollback does not undo a database migration. The previous version must still work with the new schema; see the next paragraph.

**Migrations on a shared database.** CI applies the migrations only to its own database, and the Vercel deployment runs none: a migration reaches the test or the live database when a person runs `pnpm db:migrate:deploy` against it, with `DATABASE_URL_UNPOOLED` pointing at that database. Run it after the deployment of the code that goes with it is live. The running code reads and writes tables without naming their columns, so a migration that removes or renames a column breaks the previous code until the new one is live; a migration that only adds a column or a table is safe in either order. Before a destructive migration, check that the columns it removes hold no data.

---

## 7. Incident response

1. Record the start time, environment and visible impact.
2. Open `GET /api/health` on the affected environment. Status 200 with the body `{"ok":true,"data":{"status":"ok"}}` means the application process answers requests; the check covers nothing else (no database, no outside service).
3. Check the URL, response status, most recent deployment or commit, and relevant log messages (see "Logging" below).
4. Reproduce the problem in an available environment.
5. Decide whether a rollback, a code fix or a configuration change is appropriate.
6. After recovery, repeat the check and record the result.

### Logging

The server writes its log to standard output: one JSON object per line when `NODE_ENV` is `production`, a readable line otherwise. Every record carries `time`, `level`, `event`, `module` and `msg`; a record written while a request is handled also carries `requestId`.

- **Where to read.** Wherever the host collects the process's standard output: on Vercel, the project's Runtime Logs; on a server started with `pnpm start`, the process output or the service log.
- **Search keys.** An API response produced by a thrown error (status 4xx or 500) carries `requestId` in its JSON body, and the record of that failure carries the same value; a refusal the handler returns on purpose (validation, a conflict) carries no `requestId` and is logged at `debug` only. The "Something went wrong" page shows a `digest` in small print, and the `request_error` record written for that render carries the same `digest`.
- **Levels.** `debug` records appear only in development or with `LOG_LEVEL=debug`. `warn` marks an expected failure (an error of a known class, `route_failed`); `error` marks an unexpected one (`route_crashed` for a route handler, `request_error` for a render caught by Next.js).
- **Content.** Fields are restricted to an allow-list: a field outside it is dropped and named in `droppedFields`; a key such as `email`, `phone`, `password`, `token`, `authorization` or `cookie` is replaced with `[Filtered]` at any depth. The message of an unexpected error is logged as written, with the first six frames of its stack, so an error message never includes personal data, and the body of an outside service's response never becomes an error message (`docs/rules/code-conventions.md`, "Validation and errors").

---

## 8. Common issues

### `pnpm -v` shows an older pnpm inside the project

pnpm switches to the version in `packageManager` in `package.json`. If that field names an older version, update it to the pinned one (`pnpm@12.26.0`). Outside the project the globally installed pnpm runs.

### The pre-commit hook blocks a commit

Read the error of the specific ESLint or Prettier task, fix the file and stage it again. Do not bypass the hook with `--no-verify`. If `commit-msg` blocks the commit, rewrite the message in the format of `CONTRIBUTING.md`.

### The database port is already in use

`pnpm db:up` fails with «port is already allocated» when another PostgreSQL — a local service or another project's container — holds the port. Pick a free port, set it as `DB_PORT` in your `.env.local` and in the two database URLs, and run `pnpm db:up` again. The compose file reads the port from `.env.local`, so nothing in the repository changes.

### Signed out unexpectedly

A session ends 24 hours after sign-in, when the account is deactivated, or when its password is set anew — on the accounts screen or with `pnpm admin:account`; the next request then lands on `/admin/session-expired`, which clears the cookie and opens the sign-in page with the original address in `next`. Signing in again returns the user to that address. If sign-in itself answers «Забагато спроб», wait fifteen minutes: the attempt counter for that e-mail or address is full.

### A visitor sees «Забагато спроб» under the callback form

The callback form accepts 10 valid requests from one network address in 10 minutes. The counter is a row in the `AttemptWindow` table, and the block lifts 10 minutes after the first request in the window. Several visitors behind one office or mobile network share the counter, and a request without a forwarded address counts as `unknown`. To lift the block without waiting, delete the counter of that address in the database of that environment:

```sql
DELETE FROM "AttemptWindow"
WHERE "key" = encode(
  sha256(convert_to('lead-address:' || '203.0.113.7', 'UTF8')),
  'hex'
);
```

The limit is a constant in `lib/validation/leads/lead-attempt-policy.js`; changing it is a code change. Expired counters are removed after each stored request.

### Knip reports unused code

Look at unused files first, then exports and dependencies: one unreachable entry point causes several findings further down. If a file is used by convention or through a dynamic import, correct the Knip entry points before deleting code.
