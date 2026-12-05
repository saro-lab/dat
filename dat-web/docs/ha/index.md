---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT tsari ne na token na samun dama don tantancewa ba tare da adana yanayin zaman mai amfani ba.",
    sessionUse: "Uwar garke tana tantance token a kowane buƙata ba tare da adana bayanan zaman ba. Token ɗin zai iya ɗaukar bayanan da kowa zai iya karantawa da waɗanda aka ɓoye tare.",
    quantumTitle: "Sabbin sa hannun da ke jure kwantam",
    quantumNote: "DAT yanzu yana goyon bayan sa hannun dijital na ML-DSA masu jure hare-haren kwamfutocin kwantam.",
    demoTitle: "Gwajin takardar shaida",
    start: "Fara fahimtar DAT",
    startNote: "Yana bayyana matsayin token, takardar shaida, aikin bayarwa da aikin tabbatarwa a jere.",
    specification: "Ƙa’idar token",
    structure: "Tsarin DAT",
    wireNote: "DAT kirtanin ASCII ne da aka raba da digo (.). Filaye suna bayyana sau ɗaya a tsayayyen tsari, kuma sa hannu yana tabbatar da cewa filayen baya sun kasance yadda aka aika su.",
    sdk: "Misalan lamba bisa harshen shirye-shirye",
    flow: "Gudanarwar amfani",
    certificates: "Takardar shaida tana haɗa hanyoyin sa hannu da ɓoyewa, maɓallai, lokacin bayarwa da TTL. Da DAT CMS, ana iya daidaita cikakkun takardu ko na tabbatarwa kaɗai ba tare da rarraba su da hannu ga kowane aiki ba.",
    flowNote: "Kamar yadda ake yi da JWT, manhajar abokin ciniki tana aika token ɗin tare da buƙatun da suka biyo baya. Aikin bayarwa yana yin DAT da cikakkiyar takardar shaida, aikin tabbatarwa kuma yana duba DAT da takardar tabbatarwa kaɗai. DAT CMS zaɓi ne; a wuraren da ake rarraba takardu kai tsaye, ana iya amfani da manajan gida na abokin ciniki kaɗai.",
};

const fields = [
    {name: 'expire', type: 'uint64 (goma)', note: 'Unix time da DAT zai kare.'},
    {name: 'cid', type: 'uint64 (hex)', note: 'ID na takardar shaidar da za a yi amfani da ita.'},
    {name: 'plain', type: 'Base64Url', note: 'Byte na fili da ba a ɓoye ba.'},
    {name: 'secure', type: 'Base64Url', note: 'Byte da AES-GCM ya kare.'},
    {name: 'signature', type: 'Base64Url', note: 'Sa hannun da ke tabbatar da duk filayen baya.'},
];

const features = [
    {title: 'Lokacin karewa yana cikin ƙa\'ida', desc: 'Kowane DAT yana da lokacin karewa. Ba a fassara rayuwar token dabam a kowace manhaja.'},
    {title: 'An raba fili da ɓoyayyen sashe', desc: 'Saka ƙimomin turawa a plain, sannan ƙimomin da bai kamata a bayyana ba a secure.'},
    {title: 'Takardar shaida ce ke zaɓar maɓalli', desc: 'cid na token yana nuna takardar shaidar tabbatarwa. Ana iya tabbatar da tsofaffin token yayin sauya maɓalli.'},
    {title: 'Ayyuka ba sa tambayar juna kai tsaye', desc: 'Idan kowane aiki yana da takardun shaida iri ɗaya, ana iya gudanar da sabar bayarwa da sabar tabbatarwa dabam.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Mai amfani', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Ƙirƙira da adana takardun shaida', 'Isar da takardun shaida ga ayyuka']}"
    :service="{servers: [
        {label: 'Aikin bayarwa', kind: 'issuer', icon: 'login', request: 'Buƙatar tantancewa', response: 'Bayar da DAT', sync: 'Daidaita takardun da za su iya bayarwa'},
        {label: 'Aikin tabbatarwa', kind: 'verifier', icon: 'apps', request: 'Buƙata tare da DAT', response: 'Amsa bayan tabbatarwa', sync: 'Daidaita takardun tabbatarwa kaɗai'},
    ]}"
/>

</template>
</JournalHome>
