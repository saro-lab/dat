# DAT

DAT has five dot-separated ASCII fields. The signature covers the original bytes of the first four fields and their separators.

<WireFormat
  hint="Field order and separators are part of the specification."
  :segments="[
    {name: 'expire', type: 'uint64 (decimal)', kind: 'meta', note: 'Expiration Unix time'},
    {name: 'cid', type: 'uint64 (hex)', kind: 'meta', note: 'Certificate ID'},
    {name: 'plain', type: 'Base64Url', kind: 'plain', note: 'Public bytes'},
    {name: 'secure', type: 'Base64Url', kind: 'secure', note: 'Encrypted bytes'},
    {name: 'signature', type: 'Base64Url', kind: 'sig', note: 'Signature over the first four fields'},
  ]"
/>

```text
expire.cid.plain.secure.signature
```

## Fields

| Field | Representation | Meaning |
| --- | --- | --- |
| `expire` | Decimal unsigned integer | Unix time when the DAT expires |
| `cid` | Lowercase hexadecimal unsigned integer | Certificate ID used for verification |
| `plain` | Unpadded Base64Url | Unencrypted bytes |
| `secure` | Unpadded Base64Url | Bytes protected by the certificate's encryption algorithm |
| `signature` | Unpadded Base64Url | Signature over the original ASCII bytes of `expire.cid.plain.secure` |

`plain` is signed and publicly decodable. Put secrets, personal data, and authorization data in `secure`. Empty `secure` is valid.

## Canonical representation

- The entire DAT must be ASCII.
- Numbers are written without signs, spaces, prefixes, or unnecessary leading zeroes. Only the value zero is written as `0`.
- Base64Url uses the URL-safe alphabet and does not allow `=` padding or whitespace.
- Non-canonical Base64Url strings that represent the same bytes in multiple ways are rejected.
- A string with a different field count or order is not a DAT.

## Issuance

1. Select a certificate that is currently issuable.
2. Add the certificate's TTL to the current time to create `expire`.
3. Encode `plain` with Base64Url.
4. Encrypt `secure` with the certificate's encryption algorithm.
5. Join the preceding fields with dots and sign their ASCII bytes.

Issuance is allowed only within the certificate's issuance window: `start <= now <= start + duration`.

## Verification

1. Parse the DAT according to the canonical rules.
2. Require `expire > now`.
3. Find the certificate matching `cid` and confirm that it remains valid for verification.
4. Verify the signature over the original `expire.cid.plain.secure` bytes.
5. Authenticate and decrypt `secure`, then return it together with `plain`.

Use unverified parsing for diagnostics only.

## Responsibilities outside the specification

The application owns user storage, login, authorization, transport headers, and revocation.

## Post-quantum signatures {#ml-dsa}

The signature field alone occupies 3,227, 4,412 or 6,170 ASCII characters for ML-DSA-44, -65 or -87. Test the complete token against the cookie and HTTP header limits of browsers, proxies and servers.

[Post-quantum signatures](./dat-certificate#ml-dsa)

| Chromium 156 · 390 px · `DAT` cookie | ML-DSA-44 | ML-DSA-65 | ML-DSA-87 |
| --- | ---: | ---: | ---: |
| DAT (B) | 3310 | 4495 | 6254 |
| `document.cookie` → HTTP | `true` | `false` | `false` |

<!--@include: ../../public/llms/ml-dsa-benchmarks.md#dat-p95-->

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
</script>
