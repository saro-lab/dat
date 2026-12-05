---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT ni muundo wa tokeni ya ufikiaji kwa uthibitishaji bila kuhifadhi hali ya kipindi cha mtumiaji.",
    sessionUse: "Seva huthibitisha tokeni kwa kila ombi bila kuhifadhi rekodi ya kipindi cha mtumiaji. Tokeni inaweza kubeba data ya umma pamoja na data iliyosimbwa kwa njia fiche.",
    quantumTitle: "Sahihi zinazostahimili mashambulizi ya kwanta",
    quantumNote: "DAT sasa inatumia sahihi za kidijitali za ML-DSA zinazostahimili mashambulizi ya kompyuta za kwanta.",
    demoTitle: "Onyesho la vyeti",
    start: "Anza kuifahamu DAT",
    startNote: "Inaeleza kwa mpangilio majukumu ya tokeni, cheti, huduma ya utoaji na huduma ya uthibitishaji.",
    specification: "Vipimo vya tokeni",
    structure: "Muundo wa DAT",
    wireNote: "DAT ni mfuatano wa ASCII uliotenganishwa kwa nukta (.). Sehemu huonekana mara moja kwa mpangilio uliowekwa, na sahihi huthibitisha kwamba sehemu zilizotangulia zimebaki kama zilivyotumwa.",
    sdk: "Mifano ya msimbo kwa lugha",
    flow: "Mtiririko wa matumizi",
    certificates: "Cheti huunganisha mbinu za kusaini na kusimba, funguo, kipindi cha utoaji na TTL. Kwa DAT CMS, vyeti kamili au vya uthibitishaji pekee vinaweza kusawazishwa bila kuvisambaza kwa mkono kwa kila huduma.",
    flowNote: "Kama ilivyo kwa JWT, programu ya mteja hutuma tokeni pamoja na maombi yanayofuata. Huduma ya utoaji huunda DAT kwa cheti kamili, na huduma ya uthibitishaji hukagua DAT kwa cheti cha uthibitishaji pekee. DAT CMS si lazima; katika mazingira yanayosambaza vyeti moja kwa moja, kidhibiti cha ndani cha mteja pekee kinaweza kutumika.",
};

const fields = [
    {name: 'expire', type: 'uint64 (desimali)', note: 'Unix time ambapo DAT inaisha.'},
    {name: 'cid', type: 'uint64 (heksadesimali)', note: 'Kitambulisho cha cheti cha uthibitishaji.'},
    {name: 'plain', type: 'Base64Url', note: 'Baiti wazi zisizosimbwa.'},
    {name: 'secure', type: 'Base64Url', note: 'Baiti zinazolindwa kwa AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Sahihi inayothibitisha sehemu zote zilizotangulia.'},
];

const features = [
    {title: 'Muda wa kuisha ni sehemu ya kiwango', desc: 'Kila DAT ina muda wa kuisha. Muda wa tokeni hautafsiriwi tofauti kwa kila programu.'},
    {title: 'Sehemu wazi na iliyosimbwa kwa njia fiche zimetenganishwa', desc: 'Weka thamani za uelekezaji katika plain, na thamani zisizopaswa kufichuliwa katika secure.'},
    {title: 'Cheti huchagua ufunguo', desc: 'cid ya tokeni huelekeza kwenye cheti cha uthibitishaji. Tokeni za zamani bado zinaweza kuthibitishwa wakati funguo zinabadilishwa.'},
    {title: 'Huduma haziulizani moja kwa moja', desc: 'Kila huduma ikiwa na vyeti sawa, seva ya utoaji na seva ya uthibitishaji zinaweza kuendeshwa kando.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Mtumiaji', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Kuunda na kuhifadhi vyeti', 'Kupeleka vyeti kwa huduma']}"
    :service="{servers: [
        {label: 'Huduma ya utoaji', kind: 'issuer', icon: 'login', request: 'Ombi la uthibitishaji', response: 'Kutoa DAT', sync: 'Kusawazisha vyeti vinavyoweza kutoa tokeni'},
        {label: 'Huduma ya uthibitishaji', kind: 'verifier', icon: 'apps', request: 'Ombi lenye DAT', response: 'Jibu baada ya uthibitishaji', sync: 'Kusawazisha vyeti vya uthibitishaji pekee'},
    ]}"
/>

</template>
</JournalHome>
