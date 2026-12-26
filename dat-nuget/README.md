# DAT - Distributed Access Token

[Spec overview](https://dat.saro.me/intro) · [C# Example](https://dat.saro.me/--/libs/nuget-saro-dat) · [AI prompts](https://dat.saro.me/ai-coding)

[Clients and algorithms](https://github.com/saro-lab/dat)

This package targets [DAT 4.8.1](https://github.com/saro-lab/dat#platform-versions). All 4.8.x releases are fully wire- and API-compatible.

ML-DSA-44, ML-DSA-65 and ML-DSA-87 use pure ML-DSA with an empty context and either DAT AES-GCM algorithm. A full certificate carries a 32-byte signing seed. A verify-only certificate carries the raw public key and retains the AES key. Upgrade all consumers of a certificate feed before adding an ML-DSA certificate.

# Performance
- random plain and secure test
- Machine: Mac mini M6 (12 cores, 32 GB)
- OS: macOS 27.2.1 (arm64)
- Runtime: .NET 10.0.15; Release
- DAT version: 4.7.2
- Measured: 2026-11-11
- [BenchTest.cs](https://github.com/saro-lab/dat/tree/master/dat-nuget/Saro.Dat.Tests/BenchTest.cs)
```
Plain : M2zczwsrKB3GRWpfdEsuVJSOixRAKaF7udE00yVhAB2hZXuBrnx3k0VcYXbfYrhenBoA18eWQsMDKC3VsLmVhjeBqNGEgREqhEIT
Secure : f8pfYEM8dDTFogvECo5iZpUyvn3hkCJD96Lh0ff8FhTX9DQmvZdsPb4UnMPYi8wOvR78ulkqNvwcGHk4BgjYAI9PvhNEO15z8QYL

Multi-Thread
HmacSha256Mfs IvAes128Gcm Issue * 10000 : 12ms
HmacSha256Mfs IvAes128Gcm Parse * 10000 : 7ms
HmacSha256Mfs IvAes256Gcm Issue * 10000 : 9ms
HmacSha256Mfs IvAes256Gcm Parse * 10000 : 8ms
HmacSha384Mfs IvAes128Gcm Issue * 10000 : 9ms
HmacSha384Mfs IvAes128Gcm Parse * 10000 : 7ms
HmacSha384Mfs IvAes256Gcm Issue * 10000 : 8ms
HmacSha384Mfs IvAes256Gcm Parse * 10000 : 9ms
HmacSha512Mfs IvAes128Gcm Issue * 10000 : 10ms
HmacSha512Mfs IvAes128Gcm Parse * 10000 : 7ms
HmacSha512Mfs IvAes256Gcm Issue * 10000 : 9ms
HmacSha512Mfs IvAes256Gcm Parse * 10000 : 6ms
EcdsaP256 IvAes128Gcm Issue * 10000 : 145ms
EcdsaP256 IvAes128Gcm Parse * 10000 : 131ms
EcdsaP256 IvAes256Gcm Issue * 10000 : 147ms
EcdsaP256 IvAes256Gcm Parse * 10000 : 130ms
EcdsaP384 IvAes128Gcm Issue * 10000 : 371ms
EcdsaP384 IvAes128Gcm Parse * 10000 : 359ms
EcdsaP384 IvAes256Gcm Issue * 10000 : 370ms
EcdsaP384 IvAes256Gcm Parse * 10000 : 363ms
EcdsaP521 IvAes128Gcm Issue * 10000 : 1026ms
EcdsaP521 IvAes128Gcm Parse * 10000 : 1029ms
EcdsaP521 IvAes256Gcm Issue * 10000 : 1027ms
EcdsaP521 IvAes256Gcm Parse * 10000 : 1003ms

Single-Thread
HmacSha256Mfs IvAes128Gcm Issue * 10000 : 24ms
HmacSha256Mfs IvAes128Gcm Parse * 10000 : 18ms
HmacSha256Mfs IvAes256Gcm Issue * 10000 : 18ms
HmacSha256Mfs IvAes256Gcm Parse * 10000 : 16ms
HmacSha384Mfs IvAes128Gcm Issue * 10000 : 23ms
HmacSha384Mfs IvAes128Gcm Parse * 10000 : 19ms
HmacSha384Mfs IvAes256Gcm Issue * 10000 : 21ms
HmacSha384Mfs IvAes256Gcm Parse * 10000 : 19ms
HmacSha512Mfs IvAes128Gcm Issue * 10000 : 23ms
HmacSha512Mfs IvAes128Gcm Parse * 10000 : 20ms
HmacSha512Mfs IvAes256Gcm Issue * 10000 : 23ms
HmacSha512Mfs IvAes256Gcm Parse * 10000 : 20ms
EcdsaP256 IvAes128Gcm Issue * 10000 : 718ms
EcdsaP256 IvAes128Gcm Parse * 10000 : 651ms
EcdsaP256 IvAes256Gcm Issue * 10000 : 724ms
EcdsaP256 IvAes256Gcm Parse * 10000 : 626ms
EcdsaP384 IvAes128Gcm Issue * 10000 : 1877ms
EcdsaP384 IvAes128Gcm Parse * 10000 : 1808ms
EcdsaP384 IvAes256Gcm Issue * 10000 : 1875ms
EcdsaP384 IvAes256Gcm Parse * 10000 : 1796ms
EcdsaP521 IvAes128Gcm Issue * 10000 : 4904ms
EcdsaP521 IvAes128Gcm Parse * 10000 : 4981ms
EcdsaP521 IvAes256Gcm Issue * 10000 : 4884ms
EcdsaP521 IvAes256Gcm Parse * 10000 : 4861ms
```
