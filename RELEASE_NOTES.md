# v0.1.6 — MontrealHouse

Binotel can find the sales phone numbers in the header, menu, contacts and footer. When Binotel substitutes a tracking number, the dial link follows the displayed number. The phone icons in the header and menu stay in place.

The [launch checklist](docs/launch-checklist.md) records the local verification and the checks planned for the live domain. All 119 landing redirect-map checks passed locally, both homepages returned HTTP 200 directly, and the local SEO checks passed in both languages. All four cold-cache homepage measurements were under 1 MB. The highest was 855,495 bytes.

This release adds no database migrations or environment variables. Live number substitution and the remaining launch checks are pending. The rollback point for the current Vercel project is v0.1.5.

[Changelog](CHANGELOG.md) · [Compare v0.1.5…v0.1.6](https://github.com/MontrealHouse/MontrealHouse/compare/v0.1.5...v0.1.6)
