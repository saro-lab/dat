# DAT benchmark measurements

This document targets DAT 4.7.x and later. Any release sharing the same minor version (4.7.x) is fully wire- and API-compatible.

- Measured: 2026-11-11
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Operations per measurement: 10000

Values are total elapsed milliseconds for 10,000 operations; lower is faster. Each value is one measured run using the listed DAT version, runtime, dependencies, and hardware. Concurrency models differ by runtime: MT labels each harness's concurrent mode, while ST labels its sequential mode. Each case uses random 100-character plain and secure payloads. These measurements are generated from the Performance sections of the client READMEs.

## Versions and runtimes

| Project | Target | DAT version | Runtime |
| --- | --- | --- | --- |
| dat-rust | Rust | 4.7.2 | Rust 1.98.1; release profile |
| dat-go | Go | 4.7.1 | Go 1.27.4 |
| dat-maven | Java / Kotlin | 4.7.2 | Temurin JDK 17.0.21+9; Kotlin 2.4.21; Bouncy Castle 1.86 |
| dat-npm | JavaScript | 4.7.2 | Node.js 26.8.2 |
| dat-nuget | C# | 4.7.2 | .NET 10.0.15; Release |
| dat-pypi | Python | 4.7.2 | CPython 3.14.10; cryptography 50.0.2 |
| dat-ruby | Ruby | 4.7.2 | Ruby 4.0.9; OpenSSL gem 4.0.2; OpenSSL 4.1.0; Parallel 2.3.0 |
| dat-vcpkg | C / C++ | 4.7.1 | Apple Clang 21.0.0; Release; OpenSSL 4.1.0; libcurl 8.23.0 |

## Rust

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 7 | 5 | 11 | 4 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 6 | 4 | 10 | 4 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 6 | 4 | 12 | 5 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 5 | 3 | 12 | 5 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 5 | 4 | 12 | 5 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 5 | 3 | 12 | 5 |
| ECDSA-P256 | IV-AES128-GCM | 17 | 33 | 103 | 230 |
| ECDSA-P256 | IV-AES256-GCM | 17 | 33 | 104 | 230 |
| ECDSA-P384 | IV-AES128-GCM | 56 | 127 | 383 | 887 |
| ECDSA-P384 | IV-AES256-GCM | 57 | 131 | 383 | 867 |
| ECDSA-P521 | IV-AES128-GCM | 105 | 221 | 737 | 1393 |
| ECDSA-P521 | IV-AES256-GCM | 110 | 223 | 737 | 1381 |

## Go

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 13 | 6 | 6 | 3 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 10 | 5 | 6 | 3 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 9 | 5 | 7 | 5 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 8 | 4 | 7 | 5 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 8 | 4 | 7 | 5 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 8 | 4 | 7 | 5 |
| ECDSA-P256 | IV-AES128-GCM | 49 | 50 | 138 | 306 |
| ECDSA-P256 | IV-AES256-GCM | 36 | 54 | 137 | 306 |
| ECDSA-P384 | IV-AES128-GCM | 144 | 377 | 894 | 2601 |
| ECDSA-P384 | IV-AES256-GCM | 139 | 376 | 895 | 2595 |
| ECDSA-P521 | IV-AES128-GCM | 313 | 969 | 2073 | 6654 |
| ECDSA-P521 | IV-AES256-GCM | 320 | 956 | 2070 | 6672 |

## Java / Kotlin

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 71 | 24 | 24 | 23 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 16 | 18 | 25 | 24 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 34 | 13 | 23 | 22 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 13 | 13 | 23 | 23 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 24 | 9 | 23 | 22 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 11 | 8 | 24 | 22 |
| ECDSA-P256 | IV-AES128-GCM | 168 | 123 | 378 | 378 |
| ECDSA-P256 | IV-AES256-GCM | 83 | 74 | 380 | 378 |
| ECDSA-P384 | IV-AES128-GCM | 411 | 272 | 1056 | 1134 |
| ECDSA-P384 | IV-AES256-GCM | 195 | 204 | 1060 | 1134 |
| ECDSA-P521 | IV-AES128-GCM | 662 | 563 | 2174 | 2486 |
| ECDSA-P521 | IV-AES256-GCM | 334 | 399 | 2159 | 2489 |

## JavaScript

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 105 | 97 | 135 | 129 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 98 | 90 | 128 | 130 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 92 | 89 | 137 | 142 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 94 | 88 | 135 | 146 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 92 | 89 | 136 | 144 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 94 | 88 | 136 | 146 |
| ECDSA-P256 | IV-AES128-GCM | 117 | 180 | 342 | 546 |
| ECDSA-P256 | IV-AES256-GCM | 117 | 176 | 346 | 546 |
| ECDSA-P384 | IV-AES128-GCM | 1028 | 835 | 3459 | 2886 |
| ECDSA-P384 | IV-AES256-GCM | 1026 | 839 | 3459 | 2882 |
| ECDSA-P521 | IV-AES128-GCM | 2548 | 1871 | 8166 | 6383 |
| ECDSA-P521 | IV-AES256-GCM | 2538 | 1875 | 8126 | 6353 |

## C#

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 12 | 7 | 24 | 18 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 9 | 8 | 18 | 16 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 9 | 7 | 23 | 19 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 8 | 9 | 21 | 19 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 10 | 7 | 23 | 20 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 9 | 6 | 23 | 20 |
| ECDSA-P256 | IV-AES128-GCM | 145 | 131 | 718 | 651 |
| ECDSA-P256 | IV-AES256-GCM | 147 | 130 | 724 | 626 |
| ECDSA-P384 | IV-AES128-GCM | 371 | 359 | 1877 | 1808 |
| ECDSA-P384 | IV-AES256-GCM | 370 | 363 | 1875 | 1796 |
| ECDSA-P521 | IV-AES128-GCM | 1026 | 1029 | 4904 | 4981 |
| ECDSA-P521 | IV-AES256-GCM | 1027 | 1003 | 4884 | 4861 |

## Python

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 68 | 106 | 24 | 75 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 79 | 98 | 24 | 75 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 81 | 103 | 25 | 79 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 82 | 102 | 25 | 79 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 81 | 115 | 25 | 82 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 72 | 115 | 25 | 82 |
| ECDSA-P256 | IV-AES128-GCM | 144 | 242 | 127 | 373 |
| ECDSA-P256 | IV-AES256-GCM | 148 | 241 | 127 | 371 |
| ECDSA-P384 | IV-AES128-GCM | 271 | 346 | 687 | 1456 |
| ECDSA-P384 | IV-AES256-GCM | 264 | 348 | 684 | 1465 |
| ECDSA-P521 | IV-AES128-GCM | 277 | 418 | 985 | 1783 |
| ECDSA-P521 | IV-AES256-GCM | 267 | 422 | 984 | 1781 |

## Ruby

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 95 | 105 | 39 | 44 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 92 | 112 | 38 | 43 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 96 | 113 | 40 | 45 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 96 | 106 | 40 | 45 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 97 | 111 | 40 | 45 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 111 | 98 | 40 | 45 |
| ECDSA-P256 | IV-AES128-GCM | 111 | 129 | 136 | 328 |
| ECDSA-P256 | IV-AES256-GCM | 112 | 128 | 135 | 327 |
| ECDSA-P384 | IV-AES128-GCM | 179 | 293 | 860 | 1807 |
| ECDSA-P384 | IV-AES256-GCM | 178 | 297 | 863 | 1804 |
| ECDSA-P521 | IV-AES128-GCM | 210 | 333 | 1145 | 2040 |
| ECDSA-P521 | IV-AES256-GCM | 229 | 332 | 1144 | 2039 |

## C / C++

| Signature | Encryption | MT Issue (ms) | MT Parse (ms) | ST Issue (ms) | ST Parse (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| HMAC-SHA256-MFS | IV-AES128-GCM | 9 | 6 | 9 | 8 |
| HMAC-SHA256-MFS | IV-AES256-GCM | 5 | 4 | 9 | 8 |
| HMAC-SHA384-MFS | IV-AES128-GCM | 4 | 4 | 11 | 10 |
| HMAC-SHA384-MFS | IV-AES256-GCM | 3 | 3 | 11 | 10 |
| HMAC-SHA512-MFS | IV-AES128-GCM | 3 | 3 | 11 | 10 |
| HMAC-SHA512-MFS | IV-AES256-GCM | 3 | 3 | 11 | 10 |
| ECDSA-P256 | IV-AES128-GCM | 22 | 53 | 106 | 292 |
| ECDSA-P256 | IV-AES256-GCM | 22 | 56 | 104 | 290 |
| ECDSA-P384 | IV-AES128-GCM | 146 | 296 | 836 | 1796 |
| ECDSA-P384 | IV-AES256-GCM | 145 | 292 | 839 | 1786 |
| ECDSA-P521 | IV-AES128-GCM | 217 | 356 | 1118 | 2008 |
| ECDSA-P521 | IV-AES256-GCM | 203 | 361 | 1112 | 1998 |
