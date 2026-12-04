# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The site targets DAT 4.8.0. All DAT 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

### Added

- Added localized NABI Family links below Projects in all 24 site languages.

### Changed

- Updated the SARO Lab menu icon to match NABI Note.

### Fixed

- Let the operating system assign the development server a free port so localhost reaches the DAT site when other projects are running.
- Resolved npm install-script warnings for esbuild, workerd, and the prebuilt macOS file watcher.

### Security

- Updated Wrangler to 4.171.0 to pick up ws 8.23.1, which fixes a WebSocket memory exhaustion vulnerability.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 to the token demo and CMS configuration examples.
- Added token and signature sizes to the demo and localized the ML-DSA guidance across the site’s 24 languages.

### Changed

- Built the demos with the sibling JavaScript SDK and refreshed site dependencies.
