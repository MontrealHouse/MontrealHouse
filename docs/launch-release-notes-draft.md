# Draft release notes

Candidate reviewed: `dev` at `eba941e). Previous published release: [v0.1.5](https://github.com/MontrealHouse/MontrealHouse/releases/tag/v0.1.5). The release version and launch date are pending.

## What changes

- Binotel can find the phone numbers in the header, menu, contacts and footer. When the provider substitutes a number, its dial link follows the displayed number and the phone icons stay in place.
- The launch checklist records the local verification and the checks to run on the production host and live domain.

## Verification before release

- The Ukrainian and English article and legal pages passed 18 local browser scenarios at 375, 768 and 1440 px, with zero HTML errors on six URLs.
- The local candidate passed all 119 checks in the landing redirect map. Both homepages returned direct HTTP 200, and the robots file, sitemap, Open Graph and Schema.org data matched the local configuration.
- All four local homepage measurements passed the 1 MB budget for initial transfer. The highest was 855,495 bytes.
- The candidate adds no database migrations.

After deployment, repeat the public-page, redirect and SEO checks on the production host using real content. Verify live Binotel substitution and dial links without placing calls. Confirm the client's CRM, messenger and analytics checks during the agreed launch window. The current rollback point is v0.1.5, commit `ead5d71`. The deployment ID and instructions are in the [launch checklist](launch-checklist.md#rollback-point).
