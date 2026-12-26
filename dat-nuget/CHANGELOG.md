# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Regression tests for certificate rotation, failed imports and a Python 4.8.0 binary token.

### Changed

- Use ML-DSA-65 in token issuance and verification examples.
- Reused the certificate index during imports and consolidated duplicate checks.
- Replaced the CMS example's network dependency with a test response.
- Updated logging dependencies, the test SDK and NUnit analyzers.

## [4.8.0] - 2026-12-04

### Added

- Support ML-DSA-44, ML-DSA-65 and ML-DSA-87 with BouncyCastle.Cryptography 2.7.0 and both DAT AES-GCM algorithms.

### Changed

- Updated coverlet.collector to 10.1.1, NUnit3TestAdapter to 6.4.0, and Microsoft.NET.Test.Sdk to 18.12.0.
- .NET 10 uses Microsoft.Extensions.Logging.Abstractions and Serilog.Extensions.Logging 11.0.0. The .NET 8 target uses 10.0.15 and 10.0.0 respectively.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).
- Updated Microsoft.Extensions.Logging.Abstractions to 10.0.15, coverlet.collector to 10.1.0, Microsoft.NET.Test.Sdk to 18.11.1, NUnit to 5.0.0, and NUnit3TestAdapter to 6.3.1.

### Fixed

- Fixed Release benchmark builds by reading algorithm names through the public certificate API.

## [4.7.1] - 2026-09-25

### Changed

- Updated Microsoft.Extensions.Logging.Abstractions to 10.0.12, Microsoft.NET.Test.Sdk to 18.10.1, and NUnit.Analyzers to 4.15.0.

## [4.7.0] - 2026-08-29

### Added

- Added `SyncOrThrow`, `IAsyncDisposable` lifecycle support, timeout options, and CMS v1 contract fixtures.

### Changed

- Hardened strict CMS response parsing and state commits.
