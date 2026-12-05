---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT は、ステートレス認証のためのアクセストークン形式です。",
    sessionUse: "サーバーはセッション情報を保存せず、リクエストごとにトークンを検証します。トークンには公開データと暗号化データの両方を格納できます。",
    quantumTitle: "耐量子署名に対応",
    quantumNote: "DAT が耐量子デジタル署名 ML-DSA に対応しました。",
    demoTitle: "証明書デモ",
    start: "DAT を始める",
    startNote: "トークン、証明書、発行サービス、検証サービスの役割を順に学びます。",
    specification: "トークン仕様を読む",
    structure: "DAT の構造",
    wireNote: "DAT はドット (.) で区切られた ASCII 文字列です。各フィールドは固定順序で 1 回ずつ現れ、署名は先行するフィールドが送信されたとおりであることを検証します。",
    sdk: "言語別のコード例",
    flow: "動作の仕組み",
    certificates: "証明書は、トークンの署名方式と暗号化方式、鍵、発行期間、TTL をひとつにまとめます。DAT CMS を使えば、サービスが証明書を直接配布する代わりに、完全な証明書または検証専用証明書を同期できます。",
    flowNote: "JWT と同様に、クライアントは以降のリクエストにトークンを添えます。発行サービスは完全な証明書で DAT を作成し、検証サービスは検証専用証明書で確認します。DAT CMS は任意です。証明書を直接配布する環境では、クライアントのローカルマネージャーだけを使用できます。",
};

const fields = [
    {name: 'expire', type: 'uint64 (decimal)', note: 'DAT が失効する Unix 時刻。'},
    {name: 'cid', type: 'uint64 (hex)', note: '検証に使用する証明書 ID。'},
    {name: 'plain', type: 'Base64Url', note: '暗号化されない公開バイト。'},
    {name: 'secure', type: 'Base64Url', note: 'AES-GCM で保護されたバイト。'},
    {name: 'signature', type: 'Base64Url', note: '先行する全フィールドを検証する署名。'},
];

const features = [
    {title: '有効期限は仕様の一部', desc: 'すべての DAT に有効期限があります。トークンの寿命を各アプリケーションが個別に解釈する必要はありません。'},
    {title: '公開領域と暗号化領域を分離', desc: 'ルーティングに必要な値は plain に、公開してはならない値は secure に格納します。'},
    {title: '証明書で鍵を選択', desc: 'トークンの cid が検証に使う証明書を指します。鍵をローテーションしても既存のトークンは検証できます。'},
    {title: 'サービス間の問い合わせは不要', desc: '各サービスが同じ証明書を保持すれば、発行サーバーと検証サーバーは個別に運用できます。'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: 'ユーザー', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['証明書を作成・保存', '証明書をサービスに配布']}"
    :service="{servers: [
        {label: '発行サービス', kind: 'issuer', icon: 'login', request: '認証リクエスト', response: 'DAT を発行', sync: '発行可能な証明書を同期'},
        {label: '検証サービス', kind: 'verifier', icon: 'apps', request: 'DAT 付きリクエスト', response: '検証後に応答', sync: '検証専用証明書を同期'},
    ]}"
/>

</template>
</JournalHome>
