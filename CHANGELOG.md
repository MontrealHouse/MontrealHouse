# Changelog

Notable changes to MontrealHouse are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.1.7]

### Fixed

- Serve the Montreal House photo from the public Vercel host for Open Graph and Twitter Card previews in both languages.
- Improve the news editor's formatting controls, quote editing and link field. Enforce content limits when saving and publishing.
- Allow a news article with the slug `info` to open and take the callback form language from the site's locale settings.

### Changed

- Add browser security headers and require HTTPS for remote CRM endpoints.
- Record production CRM verification and update the site's shared components after the audit.

### Deployment notes

- This release adds no database migrations. Enable Vercel system environment variables for the social image URL.

## [0.1.6]

### Fixed

- Update the displayed number and dial links when Binotel substitutes a tracking number in the header, menu, contacts and footer. Preserve the phone icons.

### Changed

- Record the local launch checks, remaining live checks and rollback point in the launch checklist.

### Deployment notes

- This release adds no database migrations or environment variables.

## [0.1.5]

### Fixed

- Open the desktop messenger panel on the first completed click in WebKit.
- Keep localized news dates identical before and after hydration, including dates on cards loaded later and on news articles.

### Changed

- Align headers, spacing and actions in admin tables.

### Added

- List unused Cloudinary news media through an authenticated, manually started clean-up route.

### Deployment notes

- This release adds no database migrations. Media deletion requires explicitly enabling `MEDIA_CLEANUP_DELETE_ENABLED`.

## [0.1.4]

### Fixed

- Keep the parking diagram and shelter within the mobile viewport and restore the space before the purchase terms section.
- Show the static 3D parking scene on narrow screens without a pause control.
- Align the callback and back-to-top controls above the mobile messenger bar and keep the footer links reachable.

### Deployment notes

- This release adds no schema migrations or environment variables.

## [0.1.3]

### Added

- Show a localized back-to-top button above 600 pixels of scrolling, with keyboard support and a scroll progress indicator.

### Fixed

- Keep the day picker inline in the automatic GetCall bar and leave the footer reachable while the bar is open.

### Deployment notes

- This release adds no schema migrations or environment variables.

## [0.1.2]

### Added

- Publish 178 imported news articles in Ukrainian and English and redirect all 633 legacy news URLs.
- Send a copy of stored callback requests through configured SMTP, with delivery status and retries independent of the CRM.

### Fixed

- Show offer covers without cropping their text.
- Place the branded GetCall button at the original right-edge offsets and keep it clear of the messenger panel.

### Deployment notes

- This release adds no schema migrations. Enable email delivery with the SMTP settings in the runbook.

## [0.1.1]

### Fixed

- Use the V3 Facebook label in the contact dock.
- Keep persistent pause and resume controls for the Advantages carousel and Parking model.

## [0.1.0]

### Added

- Add the residential complex landing page in Ukrainian and English, with information about the building, apartments, parking, and contacts.
- Show published news on the landing page and on localized article pages.
- Add a Ukrainian admin for managing news, news types, ordered photos, and administrator accounts according to role permissions.
- Store callback requests and their CRM delivery status in PostgreSQL. Send requests to the configured CRM after saving them and provide a protected retry endpoint.
- Add localized privacy and personal data consent pages, public error pages, SEO metadata, a sitemap, and redirects for legacy landing URLs.
- Add configuration for analytics, Binotel, and the G+ messenger widget.

### Deployment notes

- The first pre-release includes four PostgreSQL migrations for admin, leads, and news.
- Live deployment, production CRM verification, and email delivery are pending. See the [release notes](RELEASE_NOTES.md) for launch checks.
