# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Regression tests for certificate rotation, failed imports and a Python 4.8.0 binary token.

### Changed

- Use ML-DSA-65 in token issuance and verification examples.
- Reused the CID index during imports and exercised CMS examples against a local fixture.
- Run benchmarks with `./gradlew test -PincludeBenchmarks --tests test.kt.BenchTest`.
- Updated Gradle to 9.9.4 and Logback to 1.6.10.

## [4.8.0] - 2026-12-04

### Added

- Support ML-DSA-44, ML-DSA-65 and ML-DSA-87 signatures with both DAT AES-GCM algorithms.

### Changed

- Updated Bouncy Castle to 1.87, Kotlin to 2.5.0, Gradle to 9.9.3, and Logback to 1.6.8.

### Fixed

- Corrected the Central Portal automatic publishing request and included server error details in Gradle failures.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).
- Updated Kotlin to 2.4.21, Gradle to 9.9.1, and Logback to 1.6.6.

## [4.7.1] - 2026-09-25

### Changed

- Updated Kotlin to 2.4.20, Gradle to 9.8.0, Bouncy Castle to 1.86, SLF4J to 2.0.20, and Logback to 1.6.4.

## [4.7.0] - 2026-08-29

### Added

- Added `syncOrThrow`, `AutoCloseable` lifecycle support, request-timeout options, and CMS v1 contract fixtures.

### Changed

- Hardened strict CMS response parsing, state commits, and close behavior.
