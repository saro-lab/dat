# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Example](https://dat.saro.me/libs/vcpkg-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

## ML-DSA signatures

This document targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

Use `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87` in the certificate signing-algorithm field. The signing key field holds a 32-byte seed for issuance or the raw public key for verification, encoded with unpadded Base64URL. Sign the original token body with pure ML-DSA and an empty context. Verify-only certificates retain the AES key. Give ML-DSA certificates a separate CMS feed until every consumer supports them.

OpenSSL 3.0 or later supports HMAC, ECDSA, and AES-GCM. ML-DSA requires an OpenSSL provider with ML-DSA support, included in OpenSSL 3.5 and later. Creating or importing an ML-DSA key returns `DAT_CONFIG_ALG_UNSUPPORTED` when the provider does not support that algorithm. The pinned vcpkg baseline includes OpenSSL 3.6.5 with ML-DSA.

Install the source checkout directly as a vcpkg overlay port. The port builds the sources next to its manifest. A separately distributed registry port will need the SHA-512 digest of its published source archive.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Apple Clang 21.0.0; Release; OpenSSL 4.1.0; libcurl 8.23.0
- DAT version: 4.7.1
- Measured: 2026-11-11
- release mode
- [bench_test.c](tests/bench_test.c)
```
plain: pI4xep0MFX2RAoGbVUGpqhqKyqtzZqCbPKdbxwwMUBFjXmgAjTgXX3Cu9hb7vbmJjmZ1UTjMYYIuCoU79VQtRLBhLosiyFuE61Y8
secure: PEqYWaNSRKzMNOnZAyJXAY6OxfYfPIeJ07tZURlRMbgADjKHQtA5e8ZpyIgfxTNIDxFaZo4MkTSomI2CmDjX5jyvdxBaERYNnUBm

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 9ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 6ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 5ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 4ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 4ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 4ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 3ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 3ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 3ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 3ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 3ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 3ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 22ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 53ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 22ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 56ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 146ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 296ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 145ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 292ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 217ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 356ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 203ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 361ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 9ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 8ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 9ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 8ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 11ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 10ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 11ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 10ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 11ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 10ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 11ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 10ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 106ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 292ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 104ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 290ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 836ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 1796ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 839ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 1786ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 1118ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 2008ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 1112ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 1998ms
```
