# DAT - Distributed Access Token

## Docs

- [DAT Run Online](https://dat.saro.me)
- [What is DAT](https://dat.saro.me/intro)
- [AI Vibe Coding](https://dat.saro.me/ai-coding)

## DAT CMS

- [Quick Start](https://dat.saro.me/svc/docker-saro-lab-dat-cms)
- [Download](https://github.com/saro-lab/dat/releases)

## Platform versions

| Platform | Project | Version |
| --- | --- | --- |
| DAT CMS | [dat-cms](dat-cms/) | [4.8.1](dat-cms/CHANGELOG.md) |
| Web | [dat-web](dat-web/) | [4.8.1](dat-web/CHANGELOG.md) |
| Rust | [dat-rust](dat-rust/) | [4.8.1](dat-rust/CHANGELOG.md) |
| Java / Kotlin | [dat-maven](dat-maven/) | [4.8.1](dat-maven/CHANGELOG.md) |
| JavaScript / TypeScript | [dat-npm](dat-npm/) | [4.8.1](dat-npm/CHANGELOG.md) |
| C# / .NET | [dat-nuget](dat-nuget/) | [4.8.1](dat-nuget/CHANGELOG.md) |
| Python | [dat-pypi](dat-pypi/) | [4.8.1](dat-pypi/CHANGELOG.md) |
| Go | [dat-go](dat-go/v4/) | [4.8.1](dat-go/CHANGELOG.md) |
| Ruby | [dat-ruby](dat-ruby/) | [4.8.1](dat-ruby/CHANGELOG.md) |
| C / C++ | [dat-vcpkg](dat-vcpkg/) | [4.8.1](dat-vcpkg/CHANGELOG.md) |

DAT releases in the same minor series are fully wire- and API-compatible.

## Algorithms

- Post-quantum signatures use `ML-DSA-44`, `ML-DSA-65`, and `ML-DSA-87`. Issuers store a 32-byte seed. Verifiers receive the raw public key and the AES decryption key. [Certificate profile](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)
- ECDSA supports `ECDSA-P256`, `ECDSA-P384`, and `ECDSA-P521`.
- HMAC: `HMAC-SHA256-MFS`, `HMAC-SHA384-MFS`, `HMAC-SHA512-MFS` with 256-, 384-, and 512-bit fixed secrets, respectively.
- AES-GCM: `IV-AES128-GCM` and `IV-AES256-GCM` use 96-bit nonces.
