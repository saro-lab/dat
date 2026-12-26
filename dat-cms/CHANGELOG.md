# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). All 4.8.x releases are fully wire- and API-compatible.

## [Unreleased]

## [4.8.1] - 2026-12-26

### Added

- Tested HTTP roles, validation order, cache refresh, and cursor handling across both certificate feeds.

### Changed

- Updated Cargo dependencies and the Alpine builder, and shared certificate handling across text and JSON routes.
- Used ML-DSA-65 in single-node configuration help.

### Fixed

- Restored Docker and Podman image builds with `dat-cms/` as the build context.

## [4.8.0] - 2026-12-04

### Added

- Added ML-DSA-44, ML-DSA-65, and ML-DSA-87 certificate creation and distribution with the shared Rust core.

### Changed

- Refreshed Cargo dependencies and the Rust builder image. The 4.8.0 Dockerfile used the repository root as its build context.

### Fixed

- Fixed the container HTTP port at 80, independent of `PORT`; standalone binaries retain their configurable port with an 8088 default.
- Granted the container binary `NET_BIND_SERVICE` so the non-root user can bind to port 80.
- Corrected Docker/Podman port mappings, Kubernetes service ports and probes, and website deployment examples.
- Restored automatic SQLite parent-directory creation and provided a writable `/data` directory in the non-root container image so startup works without `DB_URI`.

## [4.7.3] - 2026-11-11

### Changed

- Updated SeaORM, serde_json, and Tokio to their latest stable releases and refreshed compatible transitive dependencies.

## [4.7.1] - 2026-09-25

### Changed

- Updated the CMS server version and deployment examples to 4.7.1.

## [4.7.0] - 2026-08-29

### Added

- Added cache snapshots with monotonic freshness checks, serialized refreshes, and last-known-good fallback on refresh failure.
- Added transactional certificate registration and cache invalidation after commit.
- Added an injectable application/certificate-service state and configurable database query timeout.
- Added a pinned scratch-based container image that runs as a non-root user.

### Changed

- Hardened corrupt-row reporting, structured error responses, certificate-registration failure handling, and server logging.
- Added bounded retry for database transaction deadlocks and serialization conflicts during concurrent certificate registration.
- Prevented a cache read/write lock self-deadlock while returning a last-known-good snapshot.
