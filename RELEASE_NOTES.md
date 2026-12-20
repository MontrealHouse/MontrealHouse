# v0.1.1 — MontrealHouse

The first published release includes the Ukrainian and English website for the Montreal residential complex in Kyiv. Visitors can explore the complex, read published news, and request a callback. Editors can manage news, news types, and photos in the Ukrainian admin. Superadmins can also manage marketing accounts.

Callback requests and their CRM delivery status are stored in PostgreSQL. A protected endpoint retries pending, failed, or stalled deliveries. The test environment keeps CRM delivery pending while its CRM configuration is unset. Email delivery is pending.

The contact dock uses the V3 Facebook label. The Advantages carousel and Parking model keep their pause and resume controls. Version 0.1.1 adds no migrations since the pre-release.

## Before launch

- Confirm production hosting and configure the production database, media storage, and integrations. See the [runbook](RUNBOOK.md) for environment variables and migration procedures.
- For an existing database, deploy the matching code before applying the four PostgreSQL migrations. The final migration drops columns, so first check that they contain no data. Verify migration status after applying the migrations.
- On a fresh database, apply the migrations, verify migration status, and run `pnpm db:seed` to create the reference news types.
- Verify CRM delivery with the client and configure scheduled retries on the production host.
- Verify the deployed Ukrainian and English routes, news publishing, admin sign-in, legacy redirects, and public error pages. Complete the landing page performance check on the release candidate.

[Changelog](CHANGELOG.md)
