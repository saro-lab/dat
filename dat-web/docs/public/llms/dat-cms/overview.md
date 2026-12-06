# DAT CMS — Overview

This document targets DAT 4.8.0 and later. All 4.8.x releases are fully wire- and API-compatible.

The standalone Rust/axum server creates, stores, and distributes certificates through CMS v1. All DAT clients can sync with it or load certificates through another trusted channel. [Protocol reference](https://dat.saro.me/llms.txt)

Each certificate pairs one signature algorithm with one encryption algorithm. During synchronization, the service sends its last known version to the CMS. The CMS returns the current version and any new certificates for the service to store locally. The issuing service uses an issuable certificate to sign the DAT it returns to the user. When the user presents the DAT, the receiving service uses the token’s `cid` to select its local certificate and verify the token.

For example, the CMS can share an internal network with the issuer and verifiers. A gateway at the network boundary routes requests from external web and mobile clients. Each service that syncs certificates keeps its own version. With ML-DSA-65 certificates, verifiers can pull the verify-only feed while the issuer pulls full certificates.

In the local standalone service-network example, the web and mobile icons share a single user node. Select `로그인 (토큰 발급)` to follow one request from the user through the gateway to the authentication service. Each leg takes time in proportion to its length on screen. The service issues one DAT and returns it over the same route. The token carries the user's session information, and the issuer can place sensitive values in its encrypted field. The DAT stays at the user node until you replay the login or switch views.

Select `주문` to follow an order submitted with the user's DAT. The gateway forwards the request to the order service, which uses the token's `cid` to find its local certificate and verify the DAT. The arrows to the product and notification services leave together and move at the same speed, so the request on the shorter path arrives first. The order confirmation returns through the gateway. The animation stops at the user node, and selecting `주문` again replays it.

Select `인증서 동기화` to follow the order, product, authentication, and profile services. During `DAT 인증서 요청`, all four send requests to the CMS at the same time. During `DAT 인증서 반환`, the CMS sends a response back to each service. Each phase lasts 1.25 seconds by default or 1.625 seconds with reduced motion enabled. Select `전체 흐름` to restore the overview from any scenario. Its background markers travel at 22 CSS pixels per second by default or 14 with reduced motion enabled.

Containers always listen on port 80. Use Docker/Podman `-p 8088:80` or Kubernetes `targetPort: 80`. Standalone binaries default to 8088 and accept `PORT`.

## Core objects this server owns

| Object | Contract |
| --- | --- |
| Certificate row | One persisted DAT certificate (`cid`, issuance window, TTL, algorithms, keys), stored in SQLite/PostgreSQL/MySQL |
| Version cursor | A monotonically increasing `i64` assigned as certificates are registered; clients synchronize with `?version=N` |
| Role | One of `TOKEN_MASTER` (create certificates, read server version), `TOKEN_CERT_FULL` (read full certificates), `TOKEN_CERT_VERIFY` (read verify-only certificates) |
| Cache snapshot | An immutable, monotonic-clock-timed in-memory snapshot of non-expired certificates, refreshed on a TTL and invalidated after a successful registration |

[API](./api.md) · [Operations](./operations.md) · [Errors](./errors.md)
