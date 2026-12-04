# saro-dat (C# / .NET) — Overview

This document targets DAT 4.8.0 and later for the `dat-nuget` client (NuGet package `saro-dat`, namespace `Saro.Dat`, targets `net8.0`/`net10.0`). All 4.8.x releases are fully wire- and API-compatible. The full DAT wire protocol, certificate grammar, and CMS v1 contract are documented at [https://dat.saro.me/llms.txt](https://dat.saro.me/llms.txt) and apply unchanged to this client.

ML-DSA uses `BouncyCastle.Cryptography` `2.7.0` on both targets. The runtime dependency `Microsoft.Extensions.Logging.Abstractions` is `10.0.15` for `net8.0` and `11.0.0` for `net10.0`. The test project uses `Microsoft.NET.Test.Sdk` `18.12.0` for both targets.

## Install

```shell
dotnet add package saro-dat
```

## Minimal usage

```csharp
using Saro.Dat;

// issuer/verifier certificate management via CMS
using var cms = await DatCmsManager.Builder()
    .Uri("http://localhost:8088")
    .Token("fullToken")
    .BuildAsync();

var manager = cms.GetManager();

// issue
string token = manager.Issue(plain: "route-id"u8.ToArray(), secure: "user-id=42"u8.ToArray());

// parse + verify
Payload payload = manager.Parse(token);
byte[] plainBytes = payload.PlainBytes;
byte[] secureBytes = payload.SecureBytes;
```

`DatCmsManager.BuildAsync()` performs a best-effort initial synchronization and always returns a usable manager; check `cms.LastError` to observe whether that attempt succeeded.

## Scope

- `Saro.Dat` implements DAT token issue/parse/verify and DAT certificate parse/export/import.
- `DatCmsManager` adds optional CMS v1 client synchronization: initial sync, periodic background sync, manual sync, and issuer selection.
- The library does not define identity claims, authorization semantics, or token transport; those are application responsibilities.

[API](./api.md) · [Errors](./errors.md) · [Integration](./integration.md)

## Performance

[Benchmark results](https://dat.saro.me/llms/benchmarks.md)

## Post-quantum signatures

Use `DatSignatureAlgorithm.MlDsa65` for ML-DSA-65. The same API accepts the 44 and 87 parameter sets. Runtime support requires .NET 8 or .NET 10 with Bouncy Castle 2.7.0. [Wire names and key sizes](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)
