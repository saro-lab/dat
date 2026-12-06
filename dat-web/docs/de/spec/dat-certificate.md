# Zertifikate

Ein DAT-Zertifikat stellt Zeitraum, Algorithmen und Schlüssel für die Ausstellung und Prüfung von Tokens in einer einzigen Zeichenfolge dar.

<WireFormat
  hint="Auch ein Zertifikat besteht aus durch Punkte getrennten ASCII-Feldern in fester Reihenfolge."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'Unveränderliche Zertifikat-ID'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Beginn der Ausstellung'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Ausstellungszeitraum'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Gültigkeitsdauer des DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Signaturalgorithmus'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Verschlüsselungsalgorithmus'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Signatur- oder Prüfschlüssel'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Verschlüsselungsschlüssel'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Zeitraum

<CertTimeline />

- Das Zertifikat kann von `start` bis `start + duration` DAT ausstellen. Beide Zeitpunkte sind eingeschlossen.
- Ein ausgestellter DAT ist ab seiner Ausstellung für `ttl` gültig.
- Das Zertifikat wird bis `start + duration + ttl` zur Prüfung benötigt. Auch genau zu diesem Zeitpunkt ist eine Prüfung möglich.

Wird ein Zertifikat unmittelbar nach Ende des Ausstellungszeitraums gelöscht, können bereits ausgestellte DAT nicht mehr geprüft werden. Manager und CMS behandeln Ausstellungsfähigkeit und Prüffähigkeit getrennt.

## Zertifikat-ID und Schlüsselwechsel

`cid` ist der öffentliche Vertrag zur Identifikation von Schlüsseln und Zeitraum. Überschreiben Sie eine vorhandene `cid` niemals mit anderen Schlüsseln. Erstellen Sie für einen Schlüsselwechsel ein neues Zertifikat mit einer neuen `cid`. Dienste synchronisieren das neue Zertifikat vorab und entfernen das vorherige erst, wenn alle damit ausgestellten DAT abgelaufen sind.

## Signaturalgorithmen

In der Zertifikatsdemo signiert der Aussteller DATs mit dem Post-Quanten-Signaturverfahren `ML-DSA-65`. Der prüfende Dienst verifiziert die Signatur mit dem öffentlichen Schlüssel.

| Name | Verwendung | Zertifikat nur zur Prüfung |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Unterstützt |
| `ML-DSA-65` | FIPS 204 | Unterstützt |
| `ML-DSA-87` | FIPS 204 | Unterstützt |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Nicht unterstützt |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Nicht unterstützt |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Nicht unterstützt |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Unterstützt |

HMAC verwendet denselben Schlüssel zum Signieren und Prüfen. Erhält ein Prüfdienst den Schlüssel, kann er deshalb ebenfalls Tokens ausstellen. Verwenden Sie in Umgebungen mit getrennter Ausstellungsberechtigung ECDSA/ML-DSA und Zertifikate nur zur Prüfung.

## Verschlüsselungsalgorithmen

| Name | Schlüssel |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Die Algorithmusnamen sind Teil des wire-Vertrags. Sie werden nicht durch die in JWT verwendeten Aliasse ersetzt.

## Vollständige Zertifikate und Zertifikate nur zur Prüfung

Ein vollständiges ECDSA-Zertifikat enthält den privaten Schlüssel zum Signieren. Ein Zertifikat nur zur Prüfung behält lediglich den öffentlichen ECDSA-Schlüssel, enthält aber weiterhin den AES-Schlüssel zur Entschlüsselung von `secure`. Ein reiner Prüfdienst kann DAT daher prüfen und entschlüsseln, aber keine neuen DAT ausstellen.

## Postquanten-Signaturen {#ml-dsa}

Ein Ausstellerzertifikat enthält einen geheimen Seed von 32 Byte, ein Prüfzertifikat den öffentlichen Schlüssel. Beide enthalten den AES-Schlüssel zum Entschlüsseln von `secure`. Reines ML-DSA signiert die ursprünglichen ASCII-Bytes der ersten vier Felder mit leerem Kontext.

| ML-DSA | Öffentlicher Schlüssel (Byte) | Signatur (Byte) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

Am 2. Dezember 2026 meldeten ONCD, NSA und CISA, dass KI-Forschung einzelne eingesetzte Kryptoverfahren betrifft. Die Behörden sahen keine unmittelbar bevorstehende, weitverbreitete Bedrohung und meldeten keine nachgewiesene Wiederherstellung von RSA-2048-Schlüsseln. DAT signiert Token mit ML-DSA und verschlüsselt `secure` mit AES-GCM. Der Schlüsselaustausch für den Transport von CMS-Zertifikaten wird an den TLS-Endpunkten konfiguriert. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
