# DAT - Distributed Access Token

## Docs

- [DAT Run Online](https://dat.saro.me)
- [What is DAT](https://dat.saro.me/intro)
- [AI Vibe Coding](https://dat.saro.me/ai-coding)

## DAT CMS

- [Quick Start](https://dat.saro.me/svc/docker-saro-lab-dat-cms)
- [Download](https://github.com/saro-lab/dat/releases)

## Clients

- [Rust](https://github.com/saro-lab/dat/tree/master/dat-rust)
- [Java, Kotlin](https://github.com/saro-lab/dat/tree/master/dat-maven)
- [Javascript, Typescript](https://github.com/saro-lab/dat/tree/master/dat-npm)
- [C#](https://github.com/saro-lab/dat/tree/master/dat-nuget)
- [Python](https://github.com/saro-lab/dat/tree/master/dat-pypi)
- [Go](https://github.com/saro-lab/dat/tree/master/dat-go)
- [Ruby](https://github.com/saro-lab/dat/tree/master/dat-ruby)
- [C/C++ (Vcpkg)](https://github.com/saro-lab/dat/tree/master/dat-vcpkg)

## Algorithms

- ECDSA: `ECDSA-P256` (secp256r1), `ECDSA-P384` (secp384r1), `ECDSA-P521` (secp521r1).
- HMAC: `HMAC-SHA256-MFS`, `HMAC-SHA384-MFS`, `HMAC-SHA512-MFS` with 256-, 384-, and 512-bit fixed secrets, respectively.
- ML-DSA signatures use `ML-DSA-44`, `ML-DSA-65`, and `ML-DSA-87`. Issuers store a 32-byte seed. Verifiers receive the raw public key and the AES decryption key. [Certificate profile](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)
- AES-GCM: `IV-AES128-GCM` and `IV-AES256-GCM` use 96-bit nonces.
