# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

### Added

- Run the README version sync when `npm version` changes the SDK version.

## [4.8.1] - 2026-12-26

### Added

- Added regression tests for CMS retries and issuer rotation, expiry boundaries, binary payloads and ML-DSA interoperability.

### Changed

- Separated CMS transport, response validation and certificate updates.
- Updated @noble/post-quantum to 0.8.1, TypeScript to 7.1.2 and Node.js types to 26.6.12.
- Use ML-DSA-65 in token issuance and verification examples.

### Fixed

- Resolved the npm install warning for the macOS file watcher, which includes a prebuilt native module.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 for issuing and verifying DAT tokens in Node.js and browsers.

### Changed

- Supported Base64 and hexadecimal codecs on Node.js 24 and enforced canonical unpadded Base64Url for DAT fields.
- Declared p-limit 7.3.3 as a direct benchmark dependency and removed its deprecated types stub.
- Refreshed transitive development dependencies, including Rolldown and PostCSS.
- Updated Vitest and Node.js type definitions.

## [4.7.2] - 2026-11-11

### Changed

- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).
- Updated Vitest to 5.1.0, Node.js type definitions to 26.6.6, and resolved dependencies.

## [4.7.1] - 2026-09-25

### Changed

- Updated Vitest to 5.0.2 and Node.js type definitions to 26.6.2.

## [4.7.0] - 2026-08-29

### Added

- Added `syncOrThrow`, timeout options, and CMS v1 contract fixtures.

### Changed

- Hardened strict CMS response parsing, state commits, timeout cleanup, and redirect handling.
