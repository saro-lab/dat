# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Example](https://dat.saro.me/libs/pypi-saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

This package targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

ML-DSA-44, ML-DSA-65 and ML-DSA-87 use pure ML-DSA with an empty context and either DAT AES-GCM algorithm. A full certificate carries a 32-byte signing seed. A verify-only certificate carries the raw public key and retains the AES key. Upgrade all consumers of a certificate feed before adding an ML-DSA certificate.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: CPython 3.14.10; cryptography 50.0.2
- DAT version: 4.7.2
- Measured: 2026-11-11
- [test_bench.py](tests/test_bench.py)
```
Plain: pnObXseoW7fj3J7X9fGR1o9efjBV8CCOmtTUAFneMEChRlHuvKQ6AXA2K8Gwj4YuOFC7pAPTM8J4cg10DSgwvAMUozUBaL4vesIq
Secure: EAeVkOtZqFLVNuMJHQHcFgX9XKT0KVjQ6RHKkHM9ZzpcpIpCnKwdlHUV2RgfRow0t6lmmBvlJ2MkUkfBBFllhMq71BxD1XBUzLWS

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 68ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 106ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 79ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 98ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 81ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 103ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 82ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 102ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 81ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 115ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 72ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 115ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 144ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 242ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 148ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 241ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 271ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 346ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 264ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 348ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 277ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 418ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 267ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 422ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 24ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 75ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 24ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 75ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 25ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 79ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 25ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 79ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 25ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 82ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 25ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 82ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 127ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 373ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 127ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 371ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 687ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 1456ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 684ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 1465ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 985ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 1783ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 984ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 1781ms
```
