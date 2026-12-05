---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT ist ein Zugriffstokenformat für zustandslose Authentifizierung.",
    sessionUse: "Der Server prüft das Token bei jeder Anfrage, ohne Sitzungsdaten zu speichern. Das Token kann öffentliche und verschlüsselte Daten enthalten.",
    quantumTitle: "Post-Quanten-Signaturen verfügbar",
    quantumNote: "DAT unterstützt jetzt quantenresistente digitale Signaturen mit ML-DSA.",
    demoTitle: "Zertifikatsdemo",
    start: "DAT kennenlernen",
    startNote: "Token, Zertifikat sowie die Aufgaben von Aussteller und Prüfdienst werden der Reihe nach erklärt.",
    specification: "Tokenspezifikation",
    structure: "DAT-Aufbau",
    wireNote: "Ein DAT ist eine ASCII-Zeichenfolge mit durch Punkte (.) getrennten Feldern. Jedes Feld erscheint genau einmal in einer festen Reihenfolge. Die Signatur bestätigt, dass die vorherigen Felder unverändert übertragen wurden.",
    sdk: "Codebeispiele nach Sprache",
    flow: "Ablauf der Nutzung",
    certificates: "Ein Zertifikat bündelt Verfahren und Schlüssel für Signatur und Verschlüsselung sowie Ausstellungszeitraum und TTL. Mit DAT CMS können Dienste vollständige oder nur zur Prüfung bestimmte Zertifikate synchronisieren, ohne Zertifikate manuell an jeden Dienst zu verteilen.",
    flowNote: "Wie bei JWT sendet der Client das Token mit den nachfolgenden Anfragen. Der ausstellende Dienst erstellt DAT mit dem vollständigen Zertifikat, der Prüfdienst kontrolliert DAT mit einem nur zur Prüfung bestimmten Zertifikat. DAT CMS ist optional. In Umgebungen, die Zertifikate direkt verteilen, genügt der lokale Manager des Clients.",
};

const fields = [
    {name: 'expire', type: 'uint64 (dezimal)', note: 'Unix time, zu der DAT abläuft.'},
    {name: 'cid', type: 'uint64 (hexadezimal)', note: 'ID des Zertifikats für die Prüfung.'},
    {name: 'plain', type: 'Base64Url', note: 'Öffentliche, unverschlüsselte Bytes.'},
    {name: 'secure', type: 'Base64Url', note: 'Mit AES-GCM geschützte Bytes.'},
    {name: 'signature', type: 'Base64Url', note: 'Signatur zur Prüfung aller vorherigen Felder.'},
];

const features = [
    {title: 'Der Ablauf ist Teil der Spezifikation', desc: 'Jeder DAT hat einen Ablaufzeitpunkt. Die Gültigkeitsdauer des Tokens muss nicht in jeder Anwendung separat interpretiert werden.'},
    {title: 'Öffentlicher und verschlüsselter Bereich sind getrennt', desc: 'Werte für das Routing gehören in plain, Werte, die nicht offengelegt werden dürfen, in secure.'},
    {title: 'Das Zertifikat bestimmt den Schlüssel', desc: 'Die cid des Tokens verweist auf das Zertifikat für die Prüfung. Auch während eines Schlüsselwechsels bleiben bestehende Tokens prüfbar.'},
    {title: 'Dienste fragen einander nicht direkt ab', desc: 'Wenn jeder Dienst dasselbe Zertifikat besitzt, können Aussteller und Prüfdienst getrennt betrieben werden.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Benutzer', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Zertifikate erstellen und speichern', 'Zertifikate an Dienste übermitteln']}"
    :service="{servers: [
        {label: 'Ausstellender Dienst', kind: 'issuer', icon: 'login', request: 'Authentifizierungsanfrage', response: 'DAT ausstellen', sync: 'Ausstellungsfähige Zertifikate synchronisieren'},
        {label: 'Prüfdienst', kind: 'verifier', icon: 'apps', request: 'Anfrage mit DAT', response: 'Antwort nach der Prüfung', sync: 'Zertifikate nur zur Prüfung synchronisieren'},
    ]}"
/>

</template>
</JournalHome>
