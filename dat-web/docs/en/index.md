---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT is an access token format for stateless authentication.",
    sessionUse: "The server verifies the token on each request without storing a session. A token can carry both public and encrypted data.",
    quantumTitle: "Post-quantum support added",
    quantumNote: "DAT now supports ML-DSA post-quantum digital signatures.",
    demoTitle: "Certificate demo",
    start: "Start with DAT",
    startNote: "Explore tokens, certificates, issuers, and verifiers.",
    specification: "Token specification",
    structure: "DAT structure",
    wireNote: "DAT has five dot-separated ASCII fields. The signature covers the original bytes of the first four fields and their separators.",
    sdk: "Code examples by language",
    flow: "How it works",
    certificates: "Certificates define keys, algorithms, issuance windows, and TTL. Optional DAT CMS syncs full and verify-only certificates.",
    flowNote: "As with JWT, the client sends the token it received at login with subsequent requests. Issuers use full certificates. ECDSA verifiers can use verify-only certificates. For direct distribution, use the local manager.",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'The Unix time when the DAT expires.'},
    {name: 'cid', type: 'uint64 (hex)', note: 'The certificate ID used for verification.'},
    {name: 'plain', type: 'Base64Url', note: 'Public bytes that are not encrypted.'},
    {name: 'secure', type: 'Base64Url', note: 'Bytes protected with AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'The signature that verifies all preceding fields.'},
];

const features = [
    {title: 'Expiration is part of the specification', desc: 'Every DAT has an expiration time. Token lifetime is not interpreted separately by each application.'},
    {title: 'Public and encrypted regions are separate', desc: 'Put values needed for routing in plain, and values that must not be exposed in secure.'},
    {title: 'Certificates select keys', desc: 'The token\'s cid points to the certificate used for verification. Existing tokens remain verifiable while keys are rotated.'},
    {title: 'Services do not query one another', desc: 'When each service holds the same certificates, issuing and verifying servers can operate separately.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'User', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Create and store certificates', 'Distribute certificates to services']}"
    :service="{servers: [
        {label: 'Issuing service', kind: 'issuer', icon: 'login', request: 'Authentication request', response: 'Issue DAT', sync: 'Synchronize issuable certificates'},
        {label: 'Verifying service', kind: 'verifier', icon: 'apps', request: 'Request with DAT', response: 'Respond after verification', sync: 'Synchronize verify-only certificates'},
    ]}"
/>

</template>
</JournalHome>
