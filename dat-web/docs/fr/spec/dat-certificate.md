# Certificats

Un certificat DAT exprime dans une chaîne unique les plages temporelles, les algorithmes et les clés nécessaires à l’émission et à la vérification des jetons.

<WireFormat
  hint="Un certificat se compose lui aussi de champs ASCII séparés par des points dans un ordre fixe."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ID immuable du certificat'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Heure de début d’émission'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Période d’émission'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Durée de vie du DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Algorithme de signature'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Algorithme de chiffrement'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Clé de signature ou de vérification'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Clé de chiffrement'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Plages temporelles

<CertTimeline />

- Un certificat peut émettre des DAT de `start` à `start + duration`, bornes incluses.
- Un DAT émis est valide pendant `ttl` à compter de son émission.
- Le certificat est requis pour la vérification jusqu’à `start + duration + ttl`. Il reste vérifiable à cet instant précis.

Supprimer un certificat dès la fin de sa période d’émission empêche de vérifier les DAT déjà émis. Les gestionnaires et le CMS traitent séparément la capacité d’émission et la capacité de vérification.

## ID de certificat et rotation des clés

Le `cid` est le contrat public qui identifie une clé et ses plages temporelles. Ne remplacez jamais les clés d’un `cid` existant. Pour effectuer une rotation, créez un nouveau certificat avec un nouveau `cid`. Les services synchronisent le nouveau certificat à l’avance et ne retirent l’ancien qu’après l’expiration de tous les DAT qu’il a émis.

## Algorithmes de signature

Dans la démonstration, les DAT sont signés avec l’algorithme post-quantique `ML-DSA-65`. Le service de vérification utilise la clé publique pour vérifier la signature.

| Nom | Rôle | Certificat verify-only |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Pris en charge |
| `ML-DSA-65` | FIPS 204 | Pris en charge |
| `ML-DSA-87` | FIPS 204 | Pris en charge |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Non pris en charge |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Non pris en charge |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Non pris en charge |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Pris en charge |

HMAC signe et vérifie avec la même clé. Fournir cette clé à un serveur de vérification lui confère donc également le pouvoir d’émission. Utilisez ECDSA/ML-DSA et des certificats verify-only dans les environnements où ce pouvoir doit être séparé.

## Algorithmes de chiffrement

| Nom | Clé |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Les noms d’algorithmes font partie du wire contract. Ne les remplacez pas par des alias JWT.

## Certificats complets et verify-only

Un certificat ECDSA/ML-DSA complet contient la clé privée requise pour signer. Un certificat verify-only ne conserve que la clé publique ECDSA/ML-DSA, mais garde la clé AES nécessaire au déchiffrement de `secure`. Un service verify-only peut donc vérifier et déchiffrer les DAT, mais pas en émettre de nouveaux.

## Signatures post-quantiques {#ml-dsa}

Le certificat d’émission contient une graine secrète de 32 octets et le certificat de vérification contient la clé publique. Tous deux incluent la clé AES qui déchiffre `secure`. ML-DSA en mode pur signe les octets ASCII d’origine des quatre premiers champs avec un contexte vide.

| ML-DSA | Clé publique (octets) | Signature (octets) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

Le 2 décembre 2026, l’ONCD, la NSA et la CISA ont signalé que des travaux en IA affectaient certains systèmes cryptographiques en service. Ils n’ont ni constaté de menace immédiate et généralisée ni annoncé la récupération démontrée d’une clé RSA-2048. DAT signe les jetons avec ML-DSA et chiffre `secure` avec AES-GCM. L’échange de clés pour le transport des certificats CMS se configure aux points de terminaison TLS. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
