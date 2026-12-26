# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Rust Example](https://dat.saro.me/libs/cargo-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

## ML-DSA signatures

This document targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

Use `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87` in the certificate signing-algorithm field. The signing key field holds a 32-byte seed for issuance or the raw public key for verification, encoded with unpadded Base64URL. Sign the original token body with pure ML-DSA and an empty context. Verify-only certificates retain the AES key. Give ML-DSA certificates a separate CMS feed until every consumer supports them.

The crate uses AWS-LC for ML-DSA signing and verification.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Rust 1.98.1; release profile
- DAT version: 4.7.2
- Measured: 2026-11-11
- release compile
- [bench_test.rs](https://github.com/saro-lab/dat/tree/master/dat-rust/tests/bench_test.rs)
```
plain: d7JKaMsNdHBh137oLeBAAtytgFt9wPjNCG6FsN5m0nC553VsRMfkNFr7U3mnRAVGHV53WPBV4Yj6TTMfQtRYyIeOTJL26jYE5TUQ
secure: HQZwXKQpTLqfCxuYIfnOYi9qgUcFEG1lt3cX2ZhkxDPFjXPVjnWAOsPkB525rLh5KSqIrgDjKrl9HRl9pLvI0ztgLjeW3RSop2Vl

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 7ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 6ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 4ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 6ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 4ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 5ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 3ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 5ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 4ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 5ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 3ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 17ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 33ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 17ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 33ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 56ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 127ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 57ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 131ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 105ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 221ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 110ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 223ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 11ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 4ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 10ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 4ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 12ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 12ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 5ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 12ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 5ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 12ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 5ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 103ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 230ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 104ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 230ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 383ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 887ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 383ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 867ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 737ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 1393ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 737ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 1381ms
```
