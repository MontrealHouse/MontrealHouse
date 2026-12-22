# v0.1.2 — MontrealHouse

This release brings in the full development branch since v0.1.1. It includes 178 imported news articles, redirects for all 633 legacy news URLs, SMTP copies of callback requests, and the branded GetCall button at the original site's right-edge offsets.

The Ukrainian and English versions of imported articles remain available. Russian legacy links to imported articles lead to their Ukrainian version. Legacy links for the 33 articles outside the import lead to the news block. Offer covers display in full.

Callback requests are stored before delivery. Email and CRM delivery run independently and have separate retry state. Configure SMTP as described in the [runbook](RUNBOOK.md) and verify delivery in the intended environment. See the runbook for GetCall timing and launch checks.

This release adds no schema migrations.

[Changelog](CHANGELOG.md)
