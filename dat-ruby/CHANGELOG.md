# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Test 4.8.0 tokens, certificate rotation and CMS retries after a rejected batch.

### Changed

- Simplify certificate imports and update the OpenSSL gem to 4.1.0.
- Use ML-DSA-65 in token issuance and verification examples.

### Fixed

- Restore the CMS builder's default connection and read timeouts of 5 and 15 seconds.

## [4.8.0] - 2026-12-04

### Added

- Support ML-DSA-44, ML-DSA-65, and ML-DSA-87 certificates for signing and verification with OpenSSL 3.5 or newer.

### Changed

- Updated the development Ruby version to 4.0.10 and Bundler to 4.1.1.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).
- Updated development dependencies to Minitest 6.1.0 and Parallel 2.3.0, and the development Ruby version to 4.0.9.

## [4.7.1] - 2026-09-25

### Changed

- Updated development dependencies to Minitest 6.0.6 and Parallel 2.2.0, and refreshed the dependency lockfile.
- The development test toolchain now requires Ruby 3.3 or later; runtime dependency requirements are unchanged.

## [4.7.0] - 2026-08-29

### Added

- Added `sync_or_raise`, connection and synchronization timeout options, and CMS v1 contract fixtures.

### Changed

- Hardened strict CMS response parsing, state commits, and synchronization lifecycle handling.
- Made gem file selection deterministic and independent of a Git checkout.
- Kept the test dependency set compatible with the declared Ruby 2.7 runtime floor.
