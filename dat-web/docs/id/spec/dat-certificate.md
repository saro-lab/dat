# Sertifikat

Sertifikat DAT menyatakan rentang waktu, algoritme, dan kunci yang diperlukan untuk menerbitkan serta memverifikasi token dalam satu string.

<WireFormat
  hint="Sertifikat juga terdiri dari bidang ASCII yang dipisahkan titik dalam urutan tetap."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ID sertifikat yang tidak berubah'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Waktu mulai penerbitan'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Periode dapat menerbitkan'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Masa berlaku DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Algoritme tanda tangan'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Algoritme enkripsi'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Kunci penandatanganan atau verifikasi'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Kunci enkripsi'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Rentang waktu

<CertTimeline />

- Sertifikat dapat menerbitkan DAT dari `start` hingga `start + duration`, termasuk kedua waktu batas tersebut.
- DAT yang diterbitkan berlaku selama `ttl` sejak waktu penerbitannya.
- Sertifikat diperlukan untuk verifikasi hingga `start + duration + ttl`. Sertifikat juga dapat memverifikasi tepat pada waktu tersebut.

Jika sertifikat langsung dihapus ketika periode penerbitan berakhir, DAT yang sudah diterbitkan tidak dapat diverifikasi. Manajer dan CMS menangani kemampuan penerbitan dan kemampuan verifikasi secara terpisah.

## ID sertifikat dan rotasi kunci

`cid` adalah kontrak publik yang mengidentifikasi kunci dan rentang waktu. Jangan menimpa `cid` yang sudah ada dengan kunci lain. Untuk merotasi kunci, buat sertifikat baru dan gunakan `cid` baru. Layanan menyinkronkan sertifikat baru lebih awal, lalu menghapus sertifikat lama setelah semua DAT yang diterbitkan dengannya kedaluwarsa.

## Algoritme tanda tangan

Dalam demo sertifikat, DAT ditandatangani dengan algoritma tanda tangan pascakuantum `ML-DSA-65`. Layanan verifikasi memeriksa tanda tangan dengan kunci publik.

| Nama | Kegunaan | Sertifikat khusus verifikasi |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Didukung |
| `ML-DSA-65` | FIPS 204 | Didukung |
| `ML-DSA-87` | FIPS 204 | Didukung |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Tidak didukung |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Tidak didukung |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Tidak didukung |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Didukung |

HMAC menggunakan kunci yang sama untuk menandatangani dan memverifikasi. Karena itu, memberikan kunci kepada server pemverifikasi juga memungkinkannya menerbitkan. Pada lingkungan yang harus memisahkan kewenangan penerbitan, gunakan ECDSA/ML-DSA dan sertifikat khusus verifikasi.

## Algoritme enkripsi

| Nama | Kunci |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Nama algoritme merupakan bagian dari kontrak wire. Jangan menggantinya dengan alias yang digunakan dalam JWT.

## Sertifikat lengkap dan sertifikat khusus verifikasi

Sertifikat ECDSA/ML-DSA lengkap memuat kunci privat yang diperlukan untuk menandatangani. Sertifikat khusus verifikasi hanya menyimpan kunci publik ECDSA/ML-DSA, tetapi tetap menyimpan kunci AES yang diperlukan untuk mendekripsi `secure`. Karena itu, layanan khusus verifikasi dapat memeriksa dan mendekripsi DAT, tetapi tidak dapat menerbitkan DAT baru.

## Tanda tangan pascakuantum {#ml-dsa}

Sertifikat penerbit menyimpan seed rahasia 32 byte, sedangkan sertifikat khusus verifikasi menyimpan kunci publik. Keduanya memuat kunci AES untuk mendekripsi `secure`. ML-DSA murni menandatangani byte ASCII asli dari empat kolom pertama dengan konteks kosong.

| ML-DSA | Kunci publik (byte) | Tanda tangan (byte) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

Pada 2 Desember 2026, ONCD, NSA, dan CISA melaporkan bahwa temuan AI baru berdampak pada sebagian sistem kriptografi yang digunakan. Mereka tidak menilainya sebagai ancaman langsung dan meluas atau mengumumkan bukti pemulihan kunci RSA-2048. DAT menandatangani token dengan ML-DSA dan mengenkripsi `secure` dengan AES-GCM. Atur pertukaran kunci untuk pengiriman sertifikat CMS di titik akhir TLS. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
