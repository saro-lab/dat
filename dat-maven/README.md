# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [Java / Kotlin Example](https://dat.saro.me/libs/maven-me.saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

This package targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

ML-DSA-44, ML-DSA-65 and ML-DSA-87 use pure ML-DSA with an empty context and either DAT AES-GCM algorithm. A full certificate carries a 32-byte signing seed. A verify-only certificate carries the raw public key and retains the AES key. Upgrade all consumers of a certificate feed before adding an ML-DSA certificate.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: Temurin JDK 17.0.21+9; Kotlin 2.4.21; Bouncy Castle 1.86
- DAT version: 4.7.2
- Measured: 2026-11-11
- [BenchTest.java](src/test/java/test/java/BenchTest.java)
- [BenchTest.kt](src/test/kotlin/test/kt/BenchTest.kt)
```
Plain : MjT485VqJOkDoidfTRG8tL2C94Q77yJuQlXYkkS1ZjsOcGWL7w7KKQrg0K2IgtwuYr7HZBtyl93k8ngSYe8FQtavC4plbQg8cSYC
Secure : T9YDmrOIaLXATzxx3LKEaFH7kK0GaXMUXUCqoKVnDBSgh1618Ue3u9cJB8eUzxPkY8w9Vb9UHK8KPxMzQ07ppSekIuu0B83IRKU5

Multi-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 71ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 24ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 16ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 18ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 34ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 13ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 13ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 13ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 24ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 9ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 11ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 8ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 168ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 123ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 83ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 74ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 411ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 272ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 195ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 204ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 662ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 563ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 334ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 399ms

Single-Thread
HMAC-SHA256-MFS IV-AES128-GCM Issue * 10000 : 24ms
HMAC-SHA256-MFS IV-AES128-GCM Parse * 10000 : 23ms
HMAC-SHA256-MFS IV-AES256-GCM Issue * 10000 : 25ms
HMAC-SHA256-MFS IV-AES256-GCM Parse * 10000 : 24ms
HMAC-SHA384-MFS IV-AES128-GCM Issue * 10000 : 23ms
HMAC-SHA384-MFS IV-AES128-GCM Parse * 10000 : 22ms
HMAC-SHA384-MFS IV-AES256-GCM Issue * 10000 : 23ms
HMAC-SHA384-MFS IV-AES256-GCM Parse * 10000 : 23ms
HMAC-SHA512-MFS IV-AES128-GCM Issue * 10000 : 23ms
HMAC-SHA512-MFS IV-AES128-GCM Parse * 10000 : 22ms
HMAC-SHA512-MFS IV-AES256-GCM Issue * 10000 : 24ms
HMAC-SHA512-MFS IV-AES256-GCM Parse * 10000 : 22ms
ECDSA-P256 IV-AES128-GCM Issue * 10000 : 378ms
ECDSA-P256 IV-AES128-GCM Parse * 10000 : 378ms
ECDSA-P256 IV-AES256-GCM Issue * 10000 : 380ms
ECDSA-P256 IV-AES256-GCM Parse * 10000 : 378ms
ECDSA-P384 IV-AES128-GCM Issue * 10000 : 1056ms
ECDSA-P384 IV-AES128-GCM Parse * 10000 : 1134ms
ECDSA-P384 IV-AES256-GCM Issue * 10000 : 1060ms
ECDSA-P384 IV-AES256-GCM Parse * 10000 : 1134ms
ECDSA-P521 IV-AES128-GCM Issue * 10000 : 2174ms
ECDSA-P521 IV-AES128-GCM Parse * 10000 : 2486ms
ECDSA-P521 IV-AES256-GCM Issue * 10000 : 2159ms
ECDSA-P521 IV-AES256-GCM Parse * 10000 : 2489ms
```
