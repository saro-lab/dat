# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Example](https://dat.saro.me/libs/gems-saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

This guide targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

Use `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87` with an OpenSSL 3.5 or newer provider. A full ML-DSA certificate holds a 32-byte signing seed. Its verify-only export retains the public verification key and the AES decryption key. Synchronize a fresh certificate ID with all verifiers before issuing tokens with it.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Ruby 4.0.9; OpenSSL gem 4.0.2; OpenSSL 4.1.0; Parallel 2.3.0
- DAT version: 4.7.2
- Measured: 2026-11-11
- [test_bench.rb](test/test_bench.rb)
```
Plain: UQPr6lzMByz1gy7OC2BwIsY2tVlxVLq7oKQGGhwHkTotcyw2s2FbehFSISj1K527dMao7f79yOOLkq2eHeSDDSJuMXO60Fyd7LJd
Secure: 4wA7hq750dplheVLKSrNKeUeXabcRuUwauToSOFuUD3cnMn6ZeTVKEUHU31VHHHrtchbTxhZyG4gBfjiWNgzJsq30nq8F4rvyHfs

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 95ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 105ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 92ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 112ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 96ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 113ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 96ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 106ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 97ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 111ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 111ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 98ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 111ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 129ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 112ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 128ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 179ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 293ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 178ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 297ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 210ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 333ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 229ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 332ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 39ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 44ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 38ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 43ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 40ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 45ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 40ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 45ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 40ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 45ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 40ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 45ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 136ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 328ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 135ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 327ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 860ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 1807ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 863ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 1804ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 1145ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 2040ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 1144ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 2039ms
```
