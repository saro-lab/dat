# Certificates

DAT certificate ٹوکن issue اور verify کرنے کے لیے درکار time ranges، algorithms اور keys ایک string میں بیان کرتا ہے۔

<WireFormat
  hint="Certificate بھی مقررہ ترتیب میں نقطوں سے الگ ASCII fields پر مشتمل ہے۔"
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ناقابلِ تبدیلی certificate ID'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Issuance start time'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Issuance period'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'DAT lifetime'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Signature algorithm'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Encryption algorithm'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Signing یا verification key'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Encryption key'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## وقت کی حدود

<CertTimeline />

- Certificate `start` سے `start + duration` تک، دونوں endpoints سمیت، DAT issue کر سکتا ہے۔
- Issued DAT اپنے issuance time سے `ttl` تک valid رہتا ہے۔
- Certificate `start + duration + ttl` تک verification کے لیے درکار ہے اور عین اس وقت بھی verifiable رہتا ہے۔

Issuance period ختم ہوتے ہی certificate حذف کرنے سے پہلے جاری شدہ DAT verify نہیں ہو سکیں گے۔ Managers اور CMS issuability اور verifiability کو الگ رکھتے ہیں۔

## Certificate IDs اور key rotation

`cid` وہ public contract ہے جو key اور اس کے time ranges شناخت کرتا ہے۔ موجودہ `cid` کو مختلف keys سے کبھی overwrite نہ کریں۔ keys rotate کرنے کے لیے نئے `cid` کے ساتھ نیا certificate بنائیں۔ services پہلے ہی نیا certificate synchronize کرتی ہیں اور پرانا صرف اس کے جاری کردہ تمام DAT ختم ہونے کے بعد ہٹاتی ہیں۔

## Signature algorithms

سرٹیفکیٹ کی مثال میں DAT پر دستخط کرنے کے لیے پوسٹ کوانٹم الگورتھم `ML-DSA-65` استعمال ہوتا ہے۔ تصدیقی سروس عوامی کلید سے دستخط کی جانچ کرتی ہے۔

| نام | مقصد | Verify-only certificate |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | معاون |
| `ML-DSA-65` | FIPS 204 | معاون |
| `ML-DSA-87` | FIPS 204 | معاون |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | معاون نہیں |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | معاون نہیں |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | معاون نہیں |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | معاون |

HMAC ایک ہی key سے sign اور verify کرتا ہے، اس لیے verifying server کو وہ key دینے سے issuance authority بھی ملتی ہے۔ جہاں issuance authority الگ رکھنی ہو وہاں ECDSA/ML-DSA اور verify-only certificates استعمال کریں۔

## Encryption algorithms

| نام | Key |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Algorithm names wire contract کا حصہ ہیں۔ انہیں JWT aliases سے تبدیل نہ کریں۔

## Full اور verify-only certificates

Full ECDSA/ML-DSA certificate میں signing کی private key ہوتی ہے۔ verify-only certificate میں صرف ECDSA/ML-DSA public key رہتی ہے، مگر `secure` decrypt کرنے کی AES key بھی موجود رہتی ہے۔ یوں verify-only service DAT verify اور decrypt کر سکتی ہے لیکن نئے DAT issue نہیں کر سکتی۔

## کوانٹم مزاحم دستخط {#ml-dsa}

اجرا کے سرٹیفکیٹ میں 32 بائٹ کا خفیہ سیڈ ہوتا ہے جبکہ صرف تصدیق کے سرٹیفکیٹ میں عوامی کلید ہوتی ہے۔ دونوں میں `secure` کو ڈی کرپٹ کرنے کی AES کلید شامل ہے۔ خالص ML-DSA خالی سیاق کے ساتھ پہلے چار خانوں کے اصل ASCII بائٹس پر دستخط کرتا ہے۔

| ML-DSA | عوامی کلید (بائٹ) | دستخط (بائٹ) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

2 دسمبر 2026 کو ONCD، NSA اور CISA نے بتایا کہ AI تحقیق کے نئے نتائج زیرِ استعمال چند رمزنگاری نظاموں کو متاثر کرتے ہیں۔ انہوں نے اسے فوری اور وسیع خطرہ قرار نہیں دیا اور RSA-2048 کلید کی بازیابی کا ثبوت پیش نہیں کیا۔ DAT ٹوکن پر ML-DSA سے دستخط کرتا ہے اور `secure` کو AES-GCM سے خفیہ کرتا ہے۔ CMS سرٹیفکیٹ کی ترسیل کے لیے کلیدوں کا تبادلہ TLS کے سروں پر ترتیب دیں۔ [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
