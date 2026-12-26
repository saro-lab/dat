# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Test 4.8.0 tokens, certificate rotation and CMS retries after a rejected batch.

### Changed

- Simplify certificate imports and update cryptography to 51.0.1.
- Use ML-DSA-65 in token issuance and verification examples.

## [4.8.0] - 2026-12-04

### Added

- Support ML-DSA-44, ML-DSA-65 and ML-DSA-87 signatures with both DAT AES-GCM algorithms.

### Changed

- Updated cryptography to 51.0.0, the Hatchling build floor to 1.33.0, and the dependency lockfile.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).
- Raised dependency floors to cryptography 50.0.2 and pytest 9.2.0, and refreshed the dependency lockfile.

## [4.7.1] - 2026-09-25

### Changed

- Raised the cryptography dependency floor to 50.0.1 and refreshed the dependency lockfile.

## [4.7.0] - 2026-08-29

### Added

- Added `sync_or_raise`, connection and synchronization timeout options, and CMS v1 contract fixtures.

### Changed

- Hardened canonical Base64Url and CMS response parsing, including truncated-body transport failures.
- Cleared stopped background timer references while preserving the documented `urllib` in-flight cancellation limit.
