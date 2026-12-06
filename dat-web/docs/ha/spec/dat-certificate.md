# Takardar shaida

Takardar shaidar DAT tana wakiltar zangon lokaci, algorithms da maɓallan da ake buƙata don bayarwa da tabbatar da token a kirtani guda.

<WireFormat
  hint="Takardar shaida ma tana da filayen ASCII masu tsayayyen tsari da aka raba da digo."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ID na takardar shaida marar canzawa'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Lokacin fara bayarwa'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Tsawon lokacin bayarwa'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Lokacin ingancin DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Algorithm na sa hannu'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Algorithm na ɓoyewa'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Maɓallin sa hannu ko tabbatarwa'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Maɓallin ɓoyewa'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Zangon lokaci

<CertTimeline />

- Takardar shaida tana iya bayar da DAT daga `start` zuwa `start + duration`, har da iyakokin biyu.
- DAT da aka bayar yana da inganci na `ttl` daga lokacin bayarwa.
- Ana buƙatar takardar don tabbatarwa har `start + duration + ttl`. A daidai wannan lokacin ma tana iya tabbatarwa.

Idan an goge takardar da zarar lokacin bayarwa ya ƙare, ba za a iya tabbatar da DAT da aka riga aka bayar ba. Manaja da CMS suna kula da ikon bayarwa da ikon tabbatarwa dabam.

## ID na takardar shaida da sauya maɓalli

`cid` yarjejeniya ce ta fili da ke gano maɓallai da zangon lokaci. Kada a rubuta sabon maɓalli a kan `cid` na da. Lokacin sauya maɓalli, ƙirƙiri sabuwar takarda kuma yi amfani da sabon `cid`. Ayyuka suna daidaita sabuwar takarda tun da wuri, sannan su cire tsohuwa bayan duk DAT da ta bayar sun ƙare.

## Algorithms na sa hannu

A misalin takardar shaida, ana sa wa DAT hannu da `ML-DSA-65`, tsarin sa hannu mai jure hare-haren kwamfutocin kwantam. Sabis ɗin tantancewa yana duba sa hannun da maɓallin jama’a.

| Suna | Amfani | Takardar tabbatarwa kaɗai |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Ana goyon baya |
| `ML-DSA-65` | FIPS 204 | Ana goyon baya |
| `ML-DSA-87` | FIPS 204 | Ana goyon baya |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Ba a goyon baya |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Ba a goyon baya |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Ba a goyon baya |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Ana goyon baya |

HMAC yana amfani da maɓalli iri ɗaya don sa hannu da tabbatarwa, don haka bai wa sabar tabbatarwa maɓallin yana ba ta ikon bayarwa ma. A wuraren da dole a raba ikon bayarwa, yi amfani da ECDSA/ML-DSA da takardun tabbatarwa kaɗai.

## Algorithms na ɓoyewa

| Suna | Maɓalli |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Sunayen algorithm suna cikin yarjejeniyar waya. Kada a maye gurbinsu da sunayen laƙabi na JWT.

## Cikakkiyar takarda da takardar tabbatarwa kaɗai

Cikakkiyar takardar ECDSA/ML-DSA tana da private key da ake buƙata don sa hannu. Takardar tabbatarwa kaɗai tana barin public key na ECDSA/ML-DSA, amma tana riƙe maɓallin AES da ake buƙata don decrypt `secure`. Don haka aikin tabbatarwa kaɗai na iya duba da decrypt DAT amma ba zai iya bayar da sabon DAT ba.

## Sa hannun dijital mai jure wa kwamfutocin kwantam {#ml-dsa}

Takardar shaidar mai bayarwa tana riƙe da irin sirri mai tsawon byte 32. Takardar tantancewa kaɗai tana riƙe da maɓallin jama’a. Dukansu suna ɗauke da maɓallin AES na buɗe `secure`. ML-DSA na asali yana sanya hannu kan asalin bayanan ASCII na filaye huɗu na farko tare da mahalli marar komai.

| ML-DSA | Maɓallin jama’a (byte) | Sa hannu (byte) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

A ranar 2 ga Disamba 2026, ONCD, NSA da CISA sun ce sabon binciken AI ya shafi wasu hanyoyin ɓoye bayanai da ake amfani da su. Ba su bayyana barazanar a matsayin mai gaggawa kuma mai yaɗuwa ba, kuma ba su sanar da tabbatacciyar hanyar dawo da maɓallin RSA-2048 ba. DAT yana sa wa token hannu da ML-DSA kuma yana ɓoye `secure` da AES-GCM. A saita musayar maɓallan jigilar takardun shaidar CMS a ƙarshen haɗin TLS. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
