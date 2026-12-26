# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Example](https://dat.saro.me/libs/npm-saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

The SDK supports Node.js 24+ and uses ES modules (`import`). Its Base64Url and hexadecimal codecs also work on runtimes that lack the corresponding `Uint8Array` methods. DAT fields use unpadded Base64Url with zero unused trailing bits.

This guide targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

For post-quantum token signatures, select `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87` with either DAT AES-GCM algorithm. The issuer certificate stores a 32-byte seed in the signature key field. A verify-only certificate stores the raw public key in that field and retains the AES key. The SDK uses native Web Crypto when supported and loads `@noble/post-quantum` on demand for runtimes without the required ML-DSA operations. Upgrade verifiers before introducing a new ML-DSA certificate into their CMS feed.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Node.js 26.8.2
- DAT version: 4.7.2
- Measured: 2026-11-11
- [bench.test.ts](https://github.com/saro-lab/dat/tree/master/dat-npm/src/bench.test.ts)
```
plain: fk0lq7KAYa77AWnJoVl3p9jqwx6KpFfarwKrgC6G3VcSpgXdSYRM2kQKz57DZ6tCCe8bNlWUxVjKF5dp821NFqv05ncd469LgWU5
secure: szSYH1O1T0WiWrgsONWlgqkJLrjuxc7hrXXlskJR4Vpa2CDOAcOPeFb0UmRSFfAZKYrZjoVh0P3zbM1c3PzCeXqNZX5dI4McxfKi

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 105ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 97ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 98ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 90ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 92ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 89ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 94ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 88ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 92ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 89ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 94ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 88ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 117ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 180ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 117ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 176ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 1028ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 835ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 1026ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 839ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 2548ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 1871ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 2538ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 1875ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 135ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 129ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 128ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 130ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 137ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 142ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 135ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 146ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 136ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 144ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 136ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 146ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 342ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 546ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 346ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 546ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 3459ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 2886ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 3459ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 2882ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 8166ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 6383ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 8126ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 6353ms
```
