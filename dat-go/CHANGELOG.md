# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Test 4.8.0 tokens, certificate rotation and CMS retries after a rejected batch.

### Changed

- Replace repeated certificate scans with a CID lookup during imports.
- Use ML-DSA-65 in token issuance and verification examples.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 with CIRCL and Go 1.25 support.

## [4.7.1] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6).
- Kept standard-library-only dependencies.

## [4.7.0] - 2026-08-29

### Added

- Added CMS v1 contract fixtures and configurable connection and request timeouts.

### Changed

- Hardened strict CMS response parsing, atomic state commits, same-origin redirects, and close-safe background synchronization.
