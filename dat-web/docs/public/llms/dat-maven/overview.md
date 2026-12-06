# dat-maven Overview

This document targets DAT 4.8.0 and later for the JVM (Java/Kotlin) DAT client. All 4.8.x releases are fully wire- and API-compatible.

`dat-maven` implements the DAT wire protocol and DAT CMS v1 client contract described at [https://dat.saro.me/llms.txt](https://dat.saro.me/llms.txt). Read that document first for the non-negotiable protocol rules; this document and its siblings (`api.md`, `errors.md`, `integration.md`) cover only JVM-specific mechanics.

## Package identity

- Group: `me.saro`
- Artifact: `dat`
- Requires JVM 17 (`sourceCompatibility`/`targetCompatibility` = 17, Kotlin `jvmTarget` = 17).
- Runtime dependencies: `org.bouncycastle:bcprov-jdk18on:1.87` (signature/crypto backend), `org.slf4j:slf4j-api:2.0.20` (logging facade — bring an SLF4J binding).

```kotlin
// build.gradle.kts
dependencies {
    implementation("me.saro:dat:4.8.0")
}
```

```xml
<!-- pom.xml -->
<dependency>
  <groupId>me.saro</groupId>
  <artifactId>dat</artifactId>
  <version>4.8.0</version>
</dependency>
```

## Maven Central publishing

Before using a new signing key, publish its public key to a [keyserver supported by Maven Central](https://central.sonatype.org/publish/requirements/gpg/#distributing-your-public-key). Run `./gradlew publish` from `dat-maven/` to sign the artifacts and request automatic publication after Central Portal validation.

## Minimal usage

Issuing and verifying a DAT directly against one certificate (no CMS):

```kotlin
import me.saro.dat.Unixtime
import me.saro.dat.crypto.DatCryptoAlgorithm
import me.saro.dat.dat.DatCertificate
import me.saro.dat.dat.DatManager
import me.saro.dat.signature.DatSignatureAlgorithm

val certificate = DatCertificate.generate(
    1, Unixtime.now(), 3600, 900,
    DatSignatureAlgorithm.ML_DSA_65, DatCryptoAlgorithm.IV_AES256_GCM
)

val issued = DatManager.issue(certificate, "public-plain", "confidential-secure")
    .getOrThrow() // DatResult<String>

val payload = DatManager.parse(certificate, issued)
    .getOrThrow() // DatResult<Payload> — signature-verified before secure is decrypted
```

The CMS-backed manager (recommended when certificates are distributed by DAT CMS) is covered in `api.md`.

## Documentation map

- [API reference](./api.md): `DatManager`, `DatCmsManager`, `DatCmsManagerBuilder`, issue/parse/import/export surface.
- [Errors](./errors.md): `DatException`, `.code`/`.retry`/`.securityEvent`, and the full `DAT_*` catalog.
- [Integration checklist](./integration.md): JVM-specific role, lifecycle, and rotation checklist.

## Performance

[Benchmark results](https://dat.saro.me/llms/benchmarks.md)

## Post-quantum signatures

Use `DatSignatureAlgorithm.ML_DSA_65` for ML-DSA-65. The same API accepts the 44 and 87 parameter sets. Runtime support requires Java 17 with Bouncy Castle 1.87. [Wire names and key sizes](https://dat.saro.me/en/spec/dat-certificate#ml-dsa)
