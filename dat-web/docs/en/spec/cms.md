# DAT CMS

Optional DAT CMS creates, stores, and synchronizes certificates with client managers.

<FlowDiagram
  title="Certificate synchronization"
  :actors="[
    {id: 'client', label: 'Client', kind: 'client'},
    {id: 'cms', label: 'DAT CMS', kind: 'cms'},
  ]"
  :steps="[
    {from: 'client', to: 'cms', label: 'Request current version and certificates', kind: 'req'},
    {from: 'cms', to: 'client', label: 'Return version and certificates', kind: 'res'},
    {from: 'client', label: 'Validate everything, then apply atomically', kind: 'note'},
  ]"
/>

## Role-specific endpoints

| Role | Path | Used by |
| --- | --- | --- |
| Full certificate retrieval | `GET /v1/certs?version=<n>` | Services that issue DATs |
| Verify-only certificate retrieval | `GET /v1/certs/verify-only?version=<n>` | Services that only verify and decrypt |
| Certificate registration | `POST /v1/cert/{signature}/{crypto}/{propagation}/{issuance}/{ttl}` | Operators or certificate-generation jobs |

Full and verify-only retrieval can be protected by separate token roles. Set the client manager's `verifyOnly` option so a verify-only service does not request full certificates.

## Version cursor

The client sends its last applied version. The response starts with the version, followed by certificates when state changes.

A successful version-only response preserves certificates, issuer, and the client version. A lower version in a certificate-bearing response signals a reset.

## Certificate import rules

- If the same `cid` appears more than once in a response, reject the entire response.
- If a new response contains a `cid` that is already held, keep the existing certificate.
- Validate all certificates and apply the new state atomically.
- Select an appropriate issuer from the certificates that are issuable at the current time.

## Initial and manual synchronization

Construction attempts a best-effort sync and records failures. Use the immediate sync API to propagate startup errors.

Disable the interval for manual-only sync. Close or stop the manager at shutdown.

## Network and errors

Set connection and request timeouts. Check the runtime’s redirect policy. Clients map non-2xx responses to `DAT_CMS_*` by HTTP status and discard JSON error details.

During a temporary storage failure, the server may continue serving the last successful certificate snapshot. If no successful snapshot exists yet, it responds with `DAT_STORE_UNAVAILABLE`.

## Service documentation

Continue to the [DAT CMS service guide](../svc/docker-saro-lab-dat-cms) for deployment, databases, access tokens, and runtime configuration.

## Post-quantum signatures {#ml-dsa}

Upgrade verifiers before issuing under a new `cid`. While 4.7 clients remain, use a separate CMS instance and store. One unknown algorithm can cause an older client to reject the entire certificate batch. Configure hybrid TLS key exchange separately at each TLS endpoint.

| TLS 1.3 · ECDHE | TLS 1.3 · ECDHE + ML-KEM |
| --- | --- |
| `x25519` | `X25519MLKEM768` |
| `secp256r1` | `SecP256r1MLKEM768` |
| `secp384r1` | `SecP384r1MLKEM1024` |

[ML-DSA](./dat-certificate#ml-dsa) · [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html)

<script setup lang="ts">
import FlowDiagram from "../../.vitepress/ui/FlowDiagram.vue";
</script>
