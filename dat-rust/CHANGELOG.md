# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Covered binary token compatibility, certificate rotation, import rollback, and automatic CMS recovery.

### Changed

- Updated dependencies, shared fixed-field parsing, and removed redundant key copies during certificate imports.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 with seed-based issuance and verify-only public keys.

### Changed

- Refreshed Cargo dependencies and recorded ML-DSA issue and parse measurements. Exhaustive matches on public signature enums need arms for the new variants when upgrading from 4.7.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).

## [4.7.1] - 2026-09-25

### Changed

- Updated the Rust crate version and documentation examples to 4.7.1.

## [4.7.0] - 2026-08-29

### Added

- Added CMS v1 contract fixtures and configurable connection and total synchronization timeout controls.

### Changed

- Hardened strict CMS response parsing, atomic state commits, same-origin redirects, single-flight synchronization, and background-task shutdown.
- Zeroized the retained CMS authorization token when the manager is dropped.
- Added reproducible timing, parser-stress, lifecycle, and allocation-profile test runners.

### Fixed

- Preserved `String` invariants when Base64Url data is not UTF-8 and preserved caller output on decode failure.
- Replaced unchecked ECDSA PKCS#8 ranges with checked parsing and zeroized temporary key buffers.
