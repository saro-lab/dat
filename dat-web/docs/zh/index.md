---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT 是一种用于无状态认证的访问令牌格式。",
    sessionUse: "服务端在每次收到请求时验证令牌，无需保存会话记录。令牌可以同时携带公开数据和加密数据。",
    quantumTitle: "新增后量子签名支持",
    quantumNote: "DAT 现已支持 ML-DSA 后量子数字签名。",
    demoTitle: "证书演示",
    start: "开始使用 DAT",
    startNote: "依次了解令牌、证书、签发服务和验证服务的作用。",
    specification: "阅读令牌规范",
    structure: "DAT 结构",
    wireNote: "DAT 是用点 (.) 分隔的 ASCII 字符串。每个字段按固定顺序恰好出现一次，签名用于验证前面各字段与传输时完全一致。",
    sdk: "各语言代码示例",
    flow: "工作方式",
    certificates: "证书将令牌的签名与加密方法、密钥、签发期间和 TTL 组合在一起。使用 DAT CMS，服务可同步完整证书或仅验证证书，而无需自行分发证书。",
    flowNote: "与 JWT 一样，客户端会在后续请求中携带令牌。签发服务使用完整证书创建 DAT，验证服务使用仅验证证书检查 DAT。DAT CMS 是可选的；直接分发证书的环境可仅使用客户端本地管理器。",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'DAT 过期的 Unix 时间。'},
    {name: 'cid', type: 'uint64 (hex)', note: '验证所用的证书 ID。'},
    {name: 'plain', type: 'Base64Url', note: '未加密的公开字节。'},
    {name: 'secure', type: 'Base64Url', note: '由 AES-GCM 保护的字节。'},
    {name: 'signature', type: 'Base64Url', note: '验证前面所有字段的签名。'},
];

const features = [
    {title: '有效期是规范的一部分', desc: '每个 DAT 都有有效期。各应用无需分别解释令牌寿命。'},
    {title: '公开区域与加密区域分离', desc: '路由所需的值放入 plain，不应暴露的值放入 secure。'},
    {title: '由证书选择密钥', desc: '令牌的 cid 指向验证所用的证书。轮换密钥时，现有令牌仍可验证。'},
    {title: '服务无需相互查询', desc: '只要各服务持有相同证书，签发服务器与验证服务器就可分开运行。'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: '用户', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['创建并存储证书', '向服务分发证书']}"
    :service="{servers: [
        {label: '签发服务', kind: 'issuer', icon: 'login', request: '认证请求', response: '签发 DAT', sync: '同步可签发证书'},
        {label: '验证服务', kind: 'verifier', icon: 'apps', request: '携带 DAT 的请求', response: '验证后响应', sync: '同步仅验证证书'},
    ]}"
/>

</template>
</JournalHome>
