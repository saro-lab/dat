# DAT CMS — Overview

This document targets DAT 4.8.0 and later. All 4.8.x releases are fully wire- and API-compatible.

The standalone Rust/axum server creates, stores, and distributes certificates through CMS v1. All DAT clients can sync with it or load certificates through another trusted channel. [Protocol reference](https://dat.saro.me/llms.txt)

Containers always listen on port 80. Use Docker/Podman `-p 8088:80` or Kubernetes `targetPort: 80`. Standalone binaries default to 8088 and accept `PORT`.

## Core objects this server owns

| Object | Contract |
| --- | --- |
| Certificate row | One persisted DAT certificate (`cid`, issuance window, TTL, algorithms, keys), stored in SQLite/PostgreSQL/MySQL |
| Version cursor | A monotonically increasing `i64` assigned as certificates are registered; clients synchronize with `?version=N` |
| Role | One of `TOKEN_MASTER` (create certificates, read server version), `TOKEN_CERT_FULL` (read full certificates), `TOKEN_CERT_VERIFY` (read verify-only certificates) |
| Cache snapshot | An immutable, monotonic-clock-timed in-memory snapshot of non-expired certificates, refreshed on a TTL and invalidated after a successful registration |

[API](./api.md) · [Operations](./operations.md) · [Errors](./errors.md)
