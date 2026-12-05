---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT es un formato de token de acceso para la autenticación sin estado.",
    sessionUse: "El servidor verifica el token en cada solicitud sin guardar un registro de la sesión. El token puede contener tanto datos públicos como cifrados.",
    quantumTitle: "Nuevo soporte poscuántico",
    quantumNote: "DAT ya admite firmas digitales poscuánticas con ML-DSA.",
    demoTitle: "Demostración de certificados",
    start: "Conoce DAT",
    startNote: "Explicación paso a paso de las funciones del token, el certificado y los servicios emisor y verificador.",
    specification: "Especificación del token",
    structure: "Estructura de DAT",
    wireNote: "Un DAT es una cadena ASCII con campos separados por puntos (.). Cada campo aparece una vez en un orden fijo, y la firma confirma que los campos anteriores se han transmitido exactamente como fueron creados.",
    sdk: "Ejemplos de código por lenguaje",
    flow: "Flujo de uso",
    certificates: "Un certificado reúne el método de firma y cifrado del token, las claves, el periodo de emisión y el TTL. Con DAT CMS, los servicios pueden sincronizar certificados completos o exclusivos para verificación sin tener que distribuirlos manualmente.",
    flowNote: "Al igual que con JWT, el cliente envía el token con las solicitudes posteriores. El servicio emisor crea un DAT con el certificado completo, mientras que el servicio verificador lo comprueba con un certificado exclusivo para verificación. DAT CMS es opcional; en entornos que distribuyen los certificados directamente, puede usarse únicamente el gestor local del cliente.",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'Unix time en que caduca el DAT.'},
    {name: 'cid', type: 'uint64 (hexadecimal)', note: 'ID del certificado que se usará para verificar.'},
    {name: 'plain', type: 'Base64Url', note: 'Bytes públicos sin cifrar.'},
    {name: 'secure', type: 'Base64Url', note: 'Bytes protegidos con AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Firma que verifica todos los campos anteriores.'},
];

const features = [
    {title: 'La caducidad forma parte de la especificación', desc: 'Cada DAT tiene una fecha de caducidad. No es necesario interpretar la duración del token por separado en cada aplicación.'},
    {title: 'Separa las áreas pública y cifrada', desc: 'Guarda en plain los valores necesarios para el enrutamiento y en secure los que no deben quedar expuestos.'},
    {title: 'Selecciona la clave mediante un certificado', desc: 'El cid del token indica el certificado que debe verificarlo. Los tokens anteriores siguen siendo verificables durante una rotación de claves.'},
    {title: 'Los servicios no se consultan directamente', desc: 'Si cada servicio dispone del mismo certificado, el servidor emisor y el servidor verificador pueden operar por separado.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Usuario', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Creación y almacenamiento de certificados', 'Entrega de certificados a los servicios']}"
    :service="{servers: [
        {label: 'Servicio emisor', kind: 'issuer', icon: 'login', request: 'Solicitud de autenticación', response: 'Emisión de DAT', sync: 'Sincronización de certificados aptos para emitir'},
        {label: 'Servicio verificador', kind: 'verifier', icon: 'apps', request: 'Solicitud con DAT', response: 'Respuesta tras la verificación', sync: 'Sincronización de certificados exclusivos para verificación'},
    ]}"
/>

</template>
</JournalHome>
