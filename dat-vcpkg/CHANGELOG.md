# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Regression tests for certificate rotation, failed imports and a Python 4.8.0 binary token.

### Changed

- Use ML-DSA-65 in token issuance and verification examples.
- Streamlined certificate merging and cleanup. Validated OpenSSL 4.1.1 and libcurl 8.24.0.
- Enabled assertions in Release tests. Set `DAT_TEST_CMS_URL` to run the live example with test token `1234`.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 with an ML-DSA-capable provider. OpenSSL 3.0 remains supported for HMAC, ECDSA, and AES-GCM.

### Changed

- Enabled installation from the source checkout as a vcpkg overlay and retained the pinned 2026.10.16 registry baseline.

## [4.7.1] - 2026-11-11

### Changed

- Validated OpenSSL 4.1.0 and libcurl 8.23.0 compatibility.
- Updated benchmarks (Mac mini M6, 12 cores, 32 GB).

## [4.7.0] - 2026-08-29

### Added

- Added `dat_cms_manager_options_t` and `dat_cms_manager_create_with_options` for configurable connection and total timeouts.
- Added dynamic CMS URL and Authorization request construction with strict ASCII response validation and unsigned decimal version handling.

### Changed

- Hardened interruptible shutdown and synchronization to avoid background-thread teardown races; CMS HTTP redirects remain disabled for the C transport.
