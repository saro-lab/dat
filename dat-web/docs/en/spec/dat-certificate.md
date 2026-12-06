# Certificates

A DAT certificate contains issuance times, TTL, algorithms, and keys.

<WireFormat
  hint="A certificate also consists of dot-separated ASCII fields in a fixed order."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'Immutable certificate ID'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Issuance start time'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Issuance period'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'DAT lifetime'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Signature algorithm'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Encryption algorithm'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Signing or verification key'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Encryption key'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Time ranges

<CertTimeline />

- Issuance: `start <= now <= start + duration`.
- Token expiration: issuance time + `ttl`.
- Certificate verification: `now <= start + duration + ttl`.

Keep certificates until their tokens expire.

## Certificate IDs and key rotation

A `cid` binds keys and time ranges. Rotate with a new `cid`, synchronize it early, and retain the old certificate until its tokens expire.

## Signature algorithms

The certificate demo signs DATs with the post-quantum signature algorithm `ML-DSA-65`. The verifying service checks the signature with the public key.

| Name | Purpose | Verify-only certificate |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Supported |
| `ML-DSA-65` | FIPS 204 | Supported |
| `ML-DSA-87` | FIPS 204 | Supported |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Not supported |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Not supported |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Not supported |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Supported |

HMAC shares one key for signing and verification. Use ECDSA/ML-DSA to separate those privileges.

## Encryption algorithms

| Name | Key |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Algorithm names are part of the wire contract. Do not replace them with JWT aliases.

## Full and verify-only certificates

Full ECDSA/ML-DSA certificates include the signing key. Verify-only certificates retain the ECDSA/ML-DSA public key and AES key for verification and decryption.

## Post-quantum signatures {#ml-dsa}

An issuer certificate stores a 32-byte secret seed. A verify-only certificate stores the public key. Both carry the AES key that decrypts `secure`. Pure ML-DSA signs the original ASCII bytes of the first four fields with an empty context.

| ML-DSA | Public key (bytes) | Signature (bytes) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

On 2 December 2026, ONCD, NSA and CISA reported that recent AI findings affect some cryptography in use. They did not assess the findings as an immediate and widespread threat and did not announce a demonstrated RSA-2048 key recovery. DAT uses ML-DSA for token signatures and AES-GCM for `secure`. Configure key exchange for CMS certificate transport at the TLS endpoints. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
