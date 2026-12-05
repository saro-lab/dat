---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT é um formato de token de acesso para autenticação sem estado.",
    sessionUse: "O servidor verifica o token a cada solicitação sem manter um registro da sessão. O token pode conter tanto dados públicos quanto dados criptografados.",
    quantumTitle: "Suporte a assinaturas pós-quânticas",
    quantumNote: "O DAT agora oferece suporte a assinaturas digitais pós-quânticas com ML-DSA.",
    demoTitle: "Demonstração de certificados",
    start: "Conheça o DAT",
    startNote: "Explicação passo a passo dos papéis do token, do certificado e dos serviços emissor e verificador.",
    specification: "Especificação do token",
    structure: "Estrutura do DAT",
    wireNote: "Um DAT é uma string ASCII com campos separados por pontos (.). Cada campo aparece uma vez em uma ordem fixa, e a assinatura confirma que os campos anteriores foram transmitidos exatamente como foram criados.",
    sdk: "Exemplos de código por linguagem",
    flow: "Fluxo de uso",
    certificates: "Um certificado reúne o método de assinatura e criptografia do token, as chaves, o período de emissão e o TTL. Com o DAT CMS, os serviços podem sincronizar certificados completos ou exclusivos para verificação sem distribuí-los manualmente para cada serviço.",
    flowNote: "Assim como no JWT, o cliente envia o token com as solicitações seguintes. O serviço emissor cria um DAT com o certificado completo, enquanto o serviço verificador o confere com um certificado exclusivo para verificação. O DAT CMS é opcional; em ambientes que distribuem certificados diretamente, basta usar o gerenciador local do cliente.",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'Unix time em que o DAT expira.'},
    {name: 'cid', type: 'uint64 (hexadecimal)', note: 'ID do certificado usado na verificação.'},
    {name: 'plain', type: 'Base64Url', note: 'Bytes públicos não criptografados.'},
    {name: 'secure', type: 'Base64Url', note: 'Bytes protegidos com AES-GCM.'},
    {name: 'signature', type: 'Base64Url', note: 'Assinatura que verifica todos os campos anteriores.'},
];

const features = [
    {title: 'A expiração faz parte da especificação', desc: 'Todo DAT tem um horário de expiração. Cada aplicação não precisa interpretar separadamente a duração do token.'},
    {title: 'Separa as áreas pública e criptografada', desc: 'Coloque em plain os valores necessários para o roteamento e, em secure, aqueles que não podem ficar expostos.'},
    {title: 'Seleciona a chave por certificado', desc: 'O cid do token indica o certificado que deve verificá-lo. Os tokens anteriores continuam verificáveis durante a rotação de chaves.'},
    {title: 'Os serviços não se consultam diretamente', desc: 'Se cada serviço tiver o mesmo certificado, o servidor emissor e o servidor verificador podem operar separadamente.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'Usuário', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['Criação e armazenamento de certificados', 'Entrega de certificados aos serviços']}"
    :service="{servers: [
        {label: 'Serviço emissor', kind: 'issuer', icon: 'login', request: 'Solicitação de autenticação', response: 'Emissão de DAT', sync: 'Sincronização de certificados aptos a emitir'},
        {label: 'Serviço verificador', kind: 'verifier', icon: 'apps', request: 'Solicitação com DAT', response: 'Resposta após a verificação', sync: 'Sincronização de certificados exclusivos para verificação'},
    ]}"
/>

</template>
</JournalHome>
