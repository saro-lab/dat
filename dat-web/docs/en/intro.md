# What is DAT?

DAT (Distributed Access Token) lets services issue and verify tokens using shared certificates, without a callback to the issuer or a central session lookup.

<WireFormat
  hint="The dot-separated fields form a single DAT."
  :segments="[
    {name: 'expire', type: 'uint64', kind: 'meta', note: 'Expiration Unix time'},
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'Certificate ID'},
    {name: 'plain', type: 'bytes', kind: 'plain', note: 'Public data'},
    {name: 'secure', type: 'bytes', kind: 'secure', note: 'Encrypted data'},
    {name: 'signature', type: 'bytes', kind: 'sig', note: 'Body signature'},
  ]"
/>

## Components

### DAT

A request token with an expiration time, certificate ID, public data, encrypted data, and a signature.

### Certificate

Contains the algorithms, keys, and time ranges required to create and verify DATs. The certificate ID, `cid`, is immutable; use a new `cid` when rotating keys.

### Manager

The client manager stores certificates, issues with an active certificate, and verifies by `cid`.

### DAT CMS

Optional service that creates, stores, and distributes full or verify-only certificates.

## Issuance and verification

<ArchFlow
  :user="{label: 'User', icon: 'person'}"
  :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Certificate management', 'Version-based synchronization']}"
  :service="{servers: [
    {label: 'Issuing service', kind: 'issuer', icon: 'login', request: 'Credentials', response: 'DAT', sync: 'Full certificates'},
    {label: 'Verifying service', kind: 'verifier', icon: 'apps', request: 'DAT', response: 'Protected feature', sync: 'Verify-only certificates'},
  ]}"
/>

The issuer sets `plain` and `secure`. The verifier checks expiration, signature, and ciphertext before returning both. Keep secrets and personal data in `secure`.

## Why verification still works after certificates change

New DATs use the new certificate once it becomes issuable. Keep the old certificate until every DAT it issued expires.

## Where DAT fits

- Environments where authentication and application features are handled by different services
- Environments where multiple runtimes issue or verify the same token format
- Systems that need to carry short-lived authorization data without a central session lookup
- Systems that need to separate public routing information from protected data within one token

The application decides whether a verified DAT authorizes a request.

## Next steps

- [DAT specification](./spec/dat): token fields and verification rules
- [Certificates](./spec/dat-certificate): keys and time ranges
- [DAT CMS specification](./spec/cms): synchronization contract
- [Libraries](./libs/): application integration

<script setup lang="ts">
import WireFormat from "../.vitepress/ui/WireFormat.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";
</script>
