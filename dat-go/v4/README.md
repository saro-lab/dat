# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Go Example](https://dat.saro.me/libs/go-saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

## ML-DSA signatures

This document targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

Use `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87` in the certificate signing-algorithm field. The signing key field holds a 32-byte seed for issuance or the raw public key for verification, encoded with unpadded Base64URL. Sign the original token body with pure ML-DSA and an empty context. Verify-only certificates retain the AES key. Give ML-DSA certificates a separate CMS feed until every consumer supports them.

Go 1.25.0 or later is required.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Go 1.27.4
- DAT version: 4.7.1
- Measured: 2026-11-11
- [bench_test.go](bench_test.go)
```
plain: fX8RTgkN16bSNUcrnKDuxFOc0Iepe1Jjv5SkRVfCYAMDHs2RlymRoUcU0ZdGN1webW5we7TEPXIENfsmKns7sQULN1GafcRjrEbR
secure: fgDVwXWAcEbINI9JIkkB5CpebxU0u3lblEXzhW5RE4iFrONotRzA1plaPtvXo0MnSUkTAVJU5iWv2hmGWHtrZwyNsWup74HNCPsZ

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 13ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 6ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 10ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 5ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 9ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 8ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 4ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 8ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 4ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 8ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 4ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 49ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 50ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 36ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 54ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 144ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 377ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 139ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 376ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 313ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 969ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 320ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 956ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 6ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 3ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 6ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 3ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 7ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 7ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 5ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 7ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 7ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 5ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 138ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 306ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 137ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 306ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 894ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 2601ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 895ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 2595ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 2073ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 6654ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 2070ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 6672ms
```
