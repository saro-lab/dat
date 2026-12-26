# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The site targets DAT 4.8.1. All DAT 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

### Added

- Linked the README version table to all ten changelogs and synced SDK version labels during documentation builds.

## [4.8.1] - 2026-12-26

### Added

- Added regression tests for byte previews and code highlighting in both themes.
- Added links below the homepage system flow to the AI integration guide and the DAT introduction.
- Added an interactive service map above the homepage certificate demo in all 24 languages, with login, ordering, and certificate synchronization flows.
- Added localized NABI Family links below Projects in all 24 site languages.
- Introduced post-quantum token signatures on each homepage and added localized tooltips to the ML-DSA options in the demo and CMS configuration form.

### Changed

- Replaced the unmaintained CryptoJS dependency with @noble/hashes, preserving all nine displayed digests.
- Consolidated byte preview decoding and highlighter caching. Updated Shiki, cron-parser, Vue, TypeScript and Wrangler.
- Use ML-DSA-65 in the certificate demo, CMS configuration examples, and SDK quick starts. Lead with post-quantum signatures in all 24 certificate guides.

- Aligned all 24 AI integration guides with the Korean examples and linked each guide to CMS setup in the same language.
- Renamed the homepage map “DAT System Flow” and balanced its desktop margins. Anchored captions to their servers and slowed login and order markers on mobile so short hops are easier to follow.
- Distinguished certificate sync requests and responses on the homepage map with arrows to the CMS and sealed certificate icons on the return paths.
- Removed the shortcut row above the certificate demo.
- Labeled certificate types by their issuance and verification capabilities in all 24 demo languages.
- Introduced DAT as an access token format for stateless authentication on all 24 homepages, with an ML-DSA note and direct links to SDK code examples. Restored the expanded certificate demo.
- Narrowed the homepage, grouped the five demo steps in open panels, and reduced text sizes throughout the demo and request flow.
- Softened light-mode form borders and clarified the boundaries between homepage sections.
- Simplified appearance controls to a light/dark toggle. Light mode uses lightly tinted teal action buttons and dark mode uses muted blue.
- Restored the DAT and GitHub icons in the navigation and placed the documentation link beside GitHub.
- Kept language search visible while scrolling through results or navigating them with the keyboard.
- Presented the post-quantum update as a compact certificate note linking to the ML-DSA profile and NIST FIPS 204.
- Updated the SARO Lab menu icon to match NABI Note.

### Fixed

- Kept homepage flow captions clear of active servers and routes, including the order server and the mobile login path.
- Start the development server on port 5173 and try successive ports when earlier ones are in use.
- Resolved npm install-script warnings for esbuild, workerd, and the prebuilt macOS file watcher.

### Security

- Updated Wrangler to 4.177.0, including the ws fix for WebSocket memory exhaustion.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 to the token demo and CMS configuration examples.
- Added token and signature sizes to the demo and localized the ML-DSA guidance across the site’s 24 languages.

### Changed

- Built the demos with the sibling JavaScript SDK and refreshed site dependencies.
