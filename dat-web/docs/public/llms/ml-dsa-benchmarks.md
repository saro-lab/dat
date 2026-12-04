# DAT 4.8.0 ML-DSA measurements

This document targets DAT 4.8.0. All 4.8.x releases are fully wire- and API-compatible.

Measured on 2026-12-04, macOS 27.2.1 arm64, Apple M6. Each SDK used its own in-memory manager, one ML-DSA certificate per level and IV-AES256-GCM. The public and encrypted inputs were the UTF-8 strings `dat-public` and `dat-secret`. Each operation had 10 warmups and 100 sequential timed calls. Each cell shows the 95th sorted issuance and verified parsing times in milliseconds. Host load, JIT, garbage collection and the randomized signer affect these short samples.

<!-- #region dat-p95 -->
**macOS arm64 · Apple M6 · IV-AES256-GCM · n = 100 · p95 (`issue` / `parse`, ms)**

| SDK | ML-DSA-44 | ML-DSA-65 | ML-DSA-87 |
| --- | ---: | ---: | ---: |
| Rust | 0.116 / 0.024 | 0.196 / 0.026 | 0.139 / 0.036 |
| Go | 0.741 / 0.044 | 0.608 / 0.040 | 0.610 / 0.046 |
| Java / Kotlin | 0.421 / 0.188 | 0.664 / 0.139 | 0.503 / 0.140 |
| Node.js | 0.794 / 0.116 | 1.644 / 0.144 | 1.527 / 0.214 |
| .NET | 2.185 / 0.266 | 3.094 / 0.090 | 0.734 / 0.136 |
| Python | 0.315 / 0.078 | 0.420 / 0.106 | 0.573 / 0.157 |
| Ruby | 0.638 / 0.102 | 0.961 / 0.099 | 1.077 / 0.279 |
| C / C++ | 0.974 / 0.060 | 0.752 / 0.061 | 0.637 / 0.093 |
<!-- #endregion dat-p95 -->

A one-digit hexadecimal CID and ten-digit expiration gave token lengths of 3,307 / 4,492 / 6,250 ASCII characters. The corresponding signature fields alone occupy 3,227 / 4,412 / 6,170 characters. Count the complete cookie or Authorization header, including its name, credentials prefix and framing, when checking transport limits.

Node.js 26.8.2, Temurin JDK 17.0.21, .NET 10.0.15 Release, CPython 3.14.10 and Ruby 4.0.10 ran on macOS. Rust and C used release builds. The browser fallback chunk was 22,642 bytes (8,420 bytes with gzip level 9). Browser examples use the npm SDK. [Certificate profile](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)

In Chromium 156 at a 390-pixel viewport, the browser stored and sent a 3,310-byte ML-DSA-44 token as a `DAT` cookie. It rejected the 4,495-byte ML-DSA-65 and 6,254-byte ML-DSA-87 examples. Independent tests on the same browser accepted a cookie name plus value of 4,096 bytes and rejected 4,097. Proxy and service header limits depend on their configuration.

## Ruby certificate setup and throughput

A separate process per level used Ruby 4.0.10 with OpenSSL 4.1.0. Certificate generation and import include the DAT wrapper and AES key. The rates cover 100 sequential operations after 10 warmups. Peak resident memory covers the entire process, including the interpreter.

| ML-DSA | Generate p95 (ms) | Import issuer p95 (ms) | Import verifier p95 (ms) | Issue / second | Parse / second | Peak RSS (bytes) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| ML-DSA-44 | 0.113 | 0.141 | 0.022 | 3120 | 12967 | 38780928 |
| ML-DSA-65 | 0.189 | 0.219 | 0.012 | 2385 | 13646 | 43008000 |
| ML-DSA-87 | 0.162 | 0.175 | 0.020 | 1964 | 6104 | 46678016 |
