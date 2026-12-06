# Certificati

Un certificato DAT rappresenta in un’unica stringa gli intervalli temporali, gli algoritmi e le chiavi necessari per emettere e verificare i token.

<WireFormat
  hint="Anche il certificato usa campi ASCII delimitati da punti in un ordine fisso."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ID immutabile del certificato'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Inizio dell’emissione'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Durata dell’emissione'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Durata di validità del DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Algoritmo di firma'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Algoritmo crittografico'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Chiave di firma o verifica'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Chiave di cifratura'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Intervalli temporali

<CertTimeline />

- Il certificato può emettere DAT da `start` a `start + duration`, estremi inclusi.
- Un DAT emesso resta valido per `ttl` a partire dall’istante di emissione.
- Il certificato è necessario per la verifica fino a `start + duration + ttl` ed è ancora verificabile esattamente in quell’istante.

Eliminare un certificato appena termina il periodo di emissione renderebbe impossibile verificare i DAT già emessi. Il gestore e il CMS distinguono quindi tra idoneità all’emissione e idoneità alla verifica.

## ID del certificato e rotazione delle chiavi

`cid` è il contratto pubblico che identifica chiavi e intervalli temporali. Non si sostituiscono le chiavi associate a un `cid` esistente. Per ruotare le chiavi si crea un nuovo certificato con un nuovo `cid`. I servizi sincronizzano in anticipo il nuovo certificato e rimuovono quello precedente solo dopo la scadenza di tutti i DAT emessi con esso.

## Algoritmi di firma

Nella demo dei certificati, i DAT vengono firmati con l’algoritmo post-quantistico `ML-DSA-65`. Il servizio di verifica controlla la firma con la chiave pubblica.

| Nome | Uso | Certificato di sola verifica |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Supportato |
| `ML-DSA-65` | FIPS 204 | Supportato |
| `ML-DSA-87` | FIPS 204 | Supportato |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Non supportato |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Non supportato |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Non supportato |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Supportato |

HMAC usa la stessa chiave per firmare e verificare, quindi fornire la chiave a un servizio di verifica gli consente anche di emettere token. Se l’autorità di emissione deve restare separata, usare ECDSA/ML-DSA e certificati di sola verifica.

## Algoritmi crittografici

| Nome | Chiave |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

I nomi degli algoritmi fanno parte del contratto wire e non devono essere sostituiti con alias usati da JWT.

## Certificati completi e di sola verifica

Un certificato ECDSA/ML-DSA completo contiene la chiave privata necessaria per firmare. Un certificato di sola verifica conserva solo la chiave pubblica ECDSA/ML-DSA, ma mantiene la chiave AES necessaria a decifrare `secure`. Un servizio di sola verifica può quindi controllare e decifrare un DAT, ma non può emetterne uno nuovo.

## Firme post-quantistiche {#ml-dsa}

Il certificato di emissione contiene un seme segreto di 32 byte, quello di sola verifica contiene la chiave pubblica. Entrambi includono la chiave AES che decifra `secure`. ML-DSA puro firma i byte ASCII originali dei primi quattro campi con un contesto vuoto.

| ML-DSA | Chiave pubblica (byte) | Firma (byte) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

Il 2 dicembre 2026 ONCD, NSA e CISA hanno segnalato che recenti risultati della ricerca sull’IA incidono su alcuni sistemi crittografici in uso. Non hanno valutato la minaccia come immediata e diffusa né annunciato il recupero dimostrato di una chiave RSA-2048. DAT firma i token con ML-DSA e cifra `secure` con AES-GCM. Lo scambio di chiavi per il trasporto dei certificati CMS si configura agli estremi TLS. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
