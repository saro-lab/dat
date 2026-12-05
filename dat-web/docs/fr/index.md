---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT est un format de jeton d’accès pour l’authentification sans état.",
    sessionUse: "Le serveur vérifie le jeton à chaque requête sans conserver de session. Le jeton peut contenir à la fois des données publiques et des données chiffrées.",
    quantumTitle: "Signatures post-quantiques disponibles",
    quantumNote: "DAT prend désormais en charge les signatures numériques post-quantiques ML-DSA.",
    demoTitle: "Démonstration des certificats",
    start: "Commencer avec DAT",
    startNote: "Découvrez dans l’ordre le rôle des jetons, des certificats, des services d’émission et de vérification.",
    specification: "Spécification du jeton",
    structure: "Structure d’un DAT",
    wireNote: "Un DAT est une chaîne ASCII séparée par des points (.). Chaque champ apparaît exactement une fois dans un ordre fixe, et la signature vérifie que les champs précédents correspondent exactement aux données transmises.",
    sdk: "Exemples de code par langage",
    flow: "Fonctionnement",
    certificates: "Un certificat regroupe les méthodes de signature et de chiffrement du jeton, les clés, la période d’émission et le TTL. Avec DAT CMS, les services peuvent synchroniser des certificats complets ou verify-only au lieu de les distribuer eux-mêmes.",
    flowNote: "Comme avec JWT, le client joint le jeton à ses requêtes suivantes. Le service d’émission crée des DAT avec des certificats complets, tandis que le service de vérification les contrôle avec des certificats verify-only. DAT CMS est facultatif ; les environnements qui distribuent directement les certificats peuvent utiliser uniquement le gestionnaire local du client.",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'L’heure Unix à laquelle le DAT expire.'},
    {name: 'cid', type: 'uint64 (hex)', note: 'L’ID du certificat utilisé pour la vérification.'},
    {name: 'plain', type: 'Base64Url', note: 'Les bytes publics non chiffrés.'},
    {name: 'secure', type: 'Base64Url', note: 'Les bytes protégés par AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'La signature qui vérifie tous les champs précédents.'},
];

const features = [
    {title: 'L’expiration fait partie de la spécification', desc: 'Chaque DAT possède une date d’expiration. La durée de vie du jeton n’est pas interprétée séparément par chaque application.'},
    {title: 'Les zones publique et chiffrée sont distinctes', desc: 'Placez dans plain les valeurs nécessaires au routage et dans secure celles qui ne doivent pas être exposées.'},
    {title: 'Les certificats sélectionnent les clés', desc: 'Le cid du jeton désigne le certificat utilisé pour la vérification. Les jetons existants restent vérifiables pendant la rotation des clés.'},
    {title: 'Les services ne s’interrogent pas entre eux', desc: 'Lorsque chaque service détient les mêmes certificats, les serveurs d’émission et de vérification peuvent fonctionner séparément.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Utilisateur', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Créer et stocker les certificats', 'Distribuer les certificats aux services']}"
    :service="{servers: [
        {label: 'Service d’émission', kind: 'issuer', icon: 'login', request: 'Demande d’authentification', response: 'Émettre un DAT', sync: 'Synchroniser les certificats utilisables pour l’émission'},
        {label: 'Service de vérification', kind: 'verifier', icon: 'apps', request: 'Requête avec DAT', response: 'Répondre après vérification', sync: 'Synchroniser les certificats verify-only'},
    ]}"
/>

</template>
</JournalHome>
