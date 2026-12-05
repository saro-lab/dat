---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT è un formato di token di accesso per l’autenticazione senza stato.",
    sessionUse: "Il server verifica il token a ogni richiesta senza conservare i dati di sessione. Il token può contenere sia dati pubblici sia dati cifrati.",
    quantumTitle: "Nuovo supporto post-quantistico",
    quantumNote: "DAT ora supporta le firme digitali post-quantistiche ML-DSA.",
    demoTitle: "Demo dei certificati",
    start: "Scopri DAT",
    startNote: "Una spiegazione ordinata dei ruoli di token, certificati, servizio emittente e servizio di verifica.",
    specification: "Specifica del token",
    structure: "Struttura DAT",
    wireNote: "Un DAT è una stringa ASCII delimitata da punti (.). Ogni campo compare una sola volta nell’ordine stabilito e la firma verifica che i campi precedenti siano rimasti identici ai byte trasmessi.",
    sdk: "Esempi di codice per linguaggio",
    flow: "Flusso di utilizzo",
    certificates: "Un certificato riunisce algoritmi e chiavi di firma e cifratura, periodo di emissione e TTL. Con DAT CMS ogni servizio può sincronizzare certificati completi o di sola verifica senza distribuirli manualmente.",
    flowNote: "Come con JWT, il client invia il token con le richieste successive. Il servizio emittente crea DAT con certificati completi; quello di verifica li controlla con certificati di sola verifica. DAT CMS è facoltativo: negli ambienti che distribuiscono direttamente i certificati è sufficiente il gestore locale della libreria client.",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimale)', note: 'Data Unix di scadenza del DAT.'},
    {name: 'cid', type: 'uint64 (esadecimale)', note: 'ID del certificato usato per la verifica.'},
    {name: 'plain', type: 'Base64Url', note: 'Byte pubblici non cifrati.'},
    {name: 'secure', type: 'Base64Url', note: 'Byte protetti con AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Firma che verifica tutti i campi precedenti.'},
];

const features = [
    {title: 'La scadenza fa parte della specifica', desc: 'Ogni DAT ha una data di scadenza. La durata del token non viene reinterpretata da ogni applicazione.'},
    {title: 'Dati pubblici e cifrati sono separati', desc: 'I valori necessari all’instradamento vanno in plain; quelli che non devono essere esposti vanno in secure.'},
    {title: 'Il certificato seleziona le chiavi', desc: 'Il cid del token indica il certificato di verifica. I token esistenti restano verificabili durante la rotazione delle chiavi.'},
    {title: 'I servizi non si interrogano direttamente', desc: 'Se ogni servizio possiede gli stessi certificati, emissione e verifica possono essere gestite separatamente.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Utente', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Generazione e conservazione dei certificati', 'Distribuzione dei certificati ai servizi']}"
    :service="{servers: [
        {label: 'Servizio emittente', kind: 'issuer', icon: 'login', request: 'Richiesta di autenticazione', response: 'Emissione DAT', sync: 'Sincronizzazione dei certificati emittenti'},
        {label: 'Servizio di verifica', kind: 'verifier', icon: 'apps', request: 'Richiesta con DAT', response: 'Risposta dopo la verifica', sync: 'Sincronizzazione dei certificati di sola verifica'},
    ]}"
/>

</template>
</JournalHome>
