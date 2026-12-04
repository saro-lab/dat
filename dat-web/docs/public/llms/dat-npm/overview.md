# dat-npm Overview

This document targets DAT 4.8.0 and later for the `saro-dat` npm package. All 4.8.x releases are fully wire- and API-compatible.

[Protocol reference](https://dat.saro.me/llms.txt)

## Package identity

- npm package: `saro-dat`
- **ESM only**: `import { ... } from 'saro-dat'`.
- **Node.js 24+** is the supported server runtime. The SDK also handles Base64Url and hexadecimal encoding on Node 24 builds that lack the newer Uint8Array codec methods.

The runtime dependencies are `infinite-unixtime` `^1.1.5` and `@noble/post-quantum` `0.7.1`. The benchmark uses `p-limit` `^7.3.3` as a development dependency.

## Install

```shell
npm install saro-dat
```

## Quick usage

```typescript
import {DatCertificate, DatCrypto, DatManager, DatSignature} from 'saro-dat'

const now = BigInt(Math.floor(Date.now() / 1000))
const certificate = new DatCertificate(
  255n,                 // cid
  now - 10n, 3600n, 1800n, // start, duration, ttl
  await DatSignature.generate('ECDSA-P256'),
  await DatCrypto.generate('IV-AES128-GCM'),
)

const manager = DatManager.from([certificate])

const dat = await manager.issue('plain data', 'secure data')
const payload = await manager.parse(dat)

console.log(payload.plain, payload.secure)
```

`issue` and `parse` accept `string` or byte-like input (`ArrayBufferLike`/`Uint8Array`) for `plain`/`secure`. `DatPayload.plain`/`.secure` decode as UTF-8; use `payload.plainBytes`/`payload.secureBytes` to keep the raw `ArrayBuffer` when the payload schema is binary or invalid-UTF-8 must not be silently converted.

[API](./api.md) · [Errors](./errors.md) · [Integration](./integration.md)

## Performance

[Benchmark results](https://dat.saro.me/llms/benchmarks.md)

## Post-quantum signatures

Use `'ML-DSA-65'` for ML-DSA-65. The same API accepts the 44 and 87 parameter sets. Runtime support requires Node.js 24+ or a supported browser with secure randomness. Native WebCrypto is preferred when supported; the fallback loads @noble/post-quantum 0.7.1. [Wire names and key sizes](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)

The portable provider documents its [independent audit status](https://github.com/paulmillr/noble-post-quantum#security). The browser demo served its fallback chunk from the same origin (22,642 bytes, gzip level 9 8,420 bytes).
