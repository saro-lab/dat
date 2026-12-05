---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT سیشن کی حالت محفوظ کیے بغیر توثیق کے لیے ایک ایکسس ٹوکن فارمیٹ ہے۔",
    sessionUse: "سرور سیشن کا ریکارڈ رکھے بغیر ہر درخواست پر ٹوکن کی توثیق کرتا ہے۔ ٹوکن میں عوامی اور خفیہ کردہ ڈیٹا دونوں شامل ہو سکتے ہیں۔",
    quantumTitle: "کوانٹم مزاحم دستخطوں کی سہولت",
    quantumNote: "DAT اب کوانٹم مزاحم ML-DSA ڈیجیٹل دستخطوں کی سہولت فراہم کرتا ہے۔",
    demoTitle: "سرٹیفکیٹ کا ڈیمو",
    start: "DAT کے ساتھ شروع کریں",
    startNote: "tokens، certificates، issuing services اور verifying services کے کردار ترتیب سے جانیں۔",
    specification: "ٹوکن کی تفصیلات",
    structure: "DAT کی ساخت",
    wireNote: "DAT نقطوں (.) سے الگ کی گئی ASCII string ہے۔ ہر field مقررہ ترتیب میں صرف ایک بار آتا ہے، اور signature تصدیق کرتا ہے کہ پچھلے fields اسی طرح منتقل ہوئے تھے۔",
    sdk: "زبان کے لحاظ سے کوڈ کی مثالیں",
    flow: "یہ کیسے کام کرتا ہے",
    certificates: "Certificate میں ٹوکن کے signature اور encryption methods، keys، issuance period اور TTL شامل ہوتے ہیں۔ DAT CMS کے ذریعے services certificates خود تقسیم کرنے کے بجائے full یا verify-only certificates synchronize کر سکتی ہیں۔",
    flowNote: "JWT کی طرح کلائنٹ بھی بعد کی درخواستوں کے ساتھ ٹوکن بھیجتا ہے۔ Issuing service full certificates سے DAT بناتی ہے، جبکہ verifying service انہیں verify-only certificates سے چیک کرتی ہے۔ DAT CMS اختیاری ہے؛ certificates براہِ راست تقسیم کرنے والے ماحول صرف client کا local manager استعمال کر سکتے ہیں۔",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'وہ Unix وقت جب DAT کی میعاد ختم ہوتی ہے۔'},
    {name: 'cid', type: 'uint64 (hex)', note: 'تصدیق میں استعمال ہونے والی certificate ID۔'},
    {name: 'plain', type: 'Base64Url', note: 'عوامی bytes جو encrypted نہیں ہیں۔'},
    {name: 'secure', type: 'Base64Url', note: 'AES-GCM سے محفوظ bytes۔'},
    {name: 'signature', type: 'Base64Url', note: 'تمام پچھلے fields کی تصدیق کرنے والا signature۔'},
];

const features = [
    {title: 'میعاد ختم ہونا specification کا حصہ ہے', desc: 'ہر DAT کی میعاد ختم ہونے کا وقت ہوتا ہے۔ ہر application ٹوکن کی مدت کی الگ تشریح نہیں کرتی۔'},
    {title: 'عوامی اور encrypted حصے الگ ہیں', desc: 'routing کے لیے درکار values کو plain میں اور پوشیدہ رہنے والی values کو secure میں رکھیں۔'},
    {title: 'Certificates keys منتخب کرتے ہیں', desc: 'ٹوکن کا cid تصدیق کے certificate کی نشاندہی کرتا ہے۔ keys rotate ہونے پر بھی موجودہ ٹوکن قابلِ تصدیق رہتے ہیں۔'},
    {title: 'Services ایک دوسرے سے query نہیں کرتیں', desc: 'جب ہر service کے پاس یکساں certificates ہوں تو issuing اور verifying servers الگ کام کر سکتے ہیں۔'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'صارف', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['certificates بنائیں اور محفوظ کریں', 'services کو certificates تقسیم کریں']}"
    :service="{servers: [
        {label: 'Issuing service', kind: 'issuer', icon: 'login', request: 'تصدیقی درخواست', response: 'DAT issue کریں', sync: 'issuable certificates synchronize کریں'},
        {label: 'Verifying service', kind: 'verifier', icon: 'apps', request: 'DAT کے ساتھ درخواست', response: 'تصدیق کے بعد جواب', sync: 'verify-only certificates synchronize کریں'},
    ]}"
/>

</template>
</JournalHome>
