---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT, durum bilgisi tutmadan kimlik doğrulamak için kullanılan bir erişim belirteci biçimidir.",
    sessionUse: "Sunucu, oturum kaydı tutmadan her istekte belirteci doğrular. Belirteç hem açık hem de şifrelenmiş veri içerebilir.",
    quantumTitle: "Kuantum sonrası imza desteği",
    quantumNote: "DAT artık ML-DSA kuantum sonrası dijital imzalarını destekliyor.",
    demoTitle: "Sertifika demosu",
    start: "DAT'yi tanımaya başlayın",
    startNote: "Tokenın, sertifikanın, token veren ve doğrulayan servislerin rollerini sırasıyla açıklar.",
    specification: "Belirteç belirtimi",
    structure: "DAT yapısı",
    wireNote: "DAT, noktalarla (.) ayrılan bir ASCII dizgesidir. Alanlar belirlenmiş sırada birer kez yer alır ve imza, önceki alanların iletildiği biçimde kaldığını doğrular.",
    sdk: "Dillere göre kod örnekleri",
    flow: "Kullanım akışı",
    certificates: "Sertifika; imzalama ve şifreleme yöntemlerini, anahtarları, verme süresini ve TTL'i bir araya getirir. DAT CMS kullanıldığında sertifikalar her servise elle dağıtılmadan tam veya yalnızca doğrulama amaçlı olarak eşitlenebilir.",
    flowNote: "JWT kullanımında olduğu gibi istemci, sonraki isteklerle birlikte belirteci gönderir. Token veren servis tam sertifikayla DAT oluşturur; doğrulama servisi ise yalnızca doğrulama sertifikasıyla DAT'yi denetler. DAT CMS isteğe bağlıdır; sertifikaların doğrudan dağıtıldığı ortamlarda yalnızca istemcinin yerel yöneticisi kullanılabilir.",
};

const fields = [
    {name: 'expire', type: 'uint64 (ondalık)', note: 'DAT\'nin sona erdiği Unix time.'},
    {name: 'cid', type: 'uint64 (onaltılık)', note: 'Doğrulamada kullanılacak sertifika kimliği.'},
    {name: 'plain', type: 'Base64Url', note: 'Şifrelenmeyen açık baytlar.'},
    {name: 'secure', type: 'Base64Url', note: 'AES-GCM ile korunan baytlar.'},
    {name: 'signature', type: 'Base64Url', note: 'Önceki alanların tamamını doğrulayan imza.'},
];

const features = [
    {title: 'Sona erme standarda dahildir', desc: 'Her DAT bir sona erme zamanı içerir. Token ömrü her uygulamada ayrıca yorumlanmaz.'},
    {title: 'Açık ve şifreli alanlar ayrılır', desc: 'Yönlendirme için gereken değerleri plain alanına, dışa açıklanmaması gerekenleri secure alanına koyun.'},
    {title: 'Anahtar sertifikayla seçilir', desc: 'Tokenın cid değeri doğrulamada kullanılacak sertifikayı gösterir. Anahtar değiştirilirken eski tokenlar da doğrulanabilir.'},
    {title: 'Servisler birbirini doğrudan sorgulamaz', desc: 'Her servis aynı sertifikalara sahipse tokenı veren ve doğrulayan sunucular ayrı işletilebilir.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Kullanıcı', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Sertifika oluşturma ve saklama', 'Sertifikaları servislere iletme']}"
    :service="{servers: [
        {label: 'Token veren servis', kind: 'issuer', icon: 'login', request: 'Kimlik doğrulama isteği', response: 'DAT verme', sync: 'Token verebilen sertifikaları eşitleme'},
        {label: 'Doğrulama servisi', kind: 'verifier', icon: 'apps', request: 'DAT ile istek', response: 'Doğrulamadan sonra yanıt', sync: 'Yalnızca doğrulama sertifikalarını eşitleme'},
    ]}"
/>

</template>
</JournalHome>
