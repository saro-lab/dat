# DAT - Distributed Access Token

### Document
- [DAT Run Online](https://dat.saro.me)
- [What is DAT](https://dat.saro.me/intro)
- [Rust Example](https://dat.saro.me/libs/cargo-dat)
- [AI Vibe Coding](https://dat.saro.me/ai-coding)

### Support Platform
- [Rust](https://github.com/saro-lab/dat/tree/master/dat-rust)
- [Java, Kotlin](https://github.com/saro-lab/dat/tree/master/dat-maven)
- [Javascript, Typescript](https://github.com/saro-lab/dat/tree/master/dat-npm)
- [C#](https://github.com/saro-lab/dat/tree/master/dat-nuget)
- [Python](https://github.com/saro-lab/dat/tree/master/dat-pypi)
- [Go](https://github.com/saro-lab/dat/tree/master/dat-go)
- [Ruby](https://github.com/saro-lab/dat/tree/master/dat-ruby)
- [C/C++ (Vcpkg)](https://github.com/saro-lab/dat/tree/master/dat-vcpkg)
- [Cert(Key) Server (Docker)](https://github.com/saro-lab/dat)


## Support algorithm
### Signature
| name            | note                  |
|-----------------|-----------------------|
| ECDSA-P256      | = secp256r1           |
| ECDSA-P384      | = secp384r1           |
| ECDSA-P521      | = secp521r1           |
| HMAC-SHA256-MFS | = 256Bit Fixed Secret |
| HMAC-SHA384-MFS | = 384Bit Fixed Secret |
| HMAC-SHA512-MFS | = 512Bit Fixed Secret |
- MFS : Maximum(Same Bit) Fixed Secret

### Crypto
| name       | note                          |
|------------|-------------------------------|
| IV-AES128-GCM | (IV=NONCE:96BIT) + AES128 GCM |
| IV-AES256-GCM | (IV=NONCE:96BIT) + AES256 GCM |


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
