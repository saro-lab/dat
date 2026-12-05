---
layout: home
---

<script setup lang="ts">
import JournalHome from "../.vitepress/ui/JournalHome.vue";
import ArchFlow from "../.vitepress/ui/ArchFlow.vue";

const copy = {
    description: "DAT는 Stateless 인증을 위한 액세스 토큰 규격입니다.",
    sessionUse: "서버는 요청마다 토큰을 검증하므로 세션을 따로 저장할 필요가 없습니다. 한 토큰에 공개 데이터와 암호화된 데이터를 함께 담을 수 있습니다.",
    quantumTitle: "양자 내성 추가",
    quantumNote: "DAT에 ML-DSA 양자내성 전자서명이 추가되었습니다.",
    demoTitle: "인증서 데모",
    start: "DAT부터 알아보기",
    startNote: "토큰, 인증서, 발급 서비스와 검증 서비스의 역할을 순서대로 설명합니다.",
    specification: "토큰 규격 읽기",
    structure: "토큰의 다섯 필드",
    wireNote: "하나의 DAT는 점으로 구분한 다섯 필드로 구성됩니다. 검증 서비스는 마지막 필드의 서명을 확인해 앞의 네 필드가 발급 이후 바뀌었는지 판단합니다.",
    sdk: "언어별 예제",
    flow: "사용 흐름",
    certificates: "인증서는 토큰의 서명과 암호화 방법, 키, 발급 기간과 TTL을 하나로 묶습니다. DAT CMS를 사용하면 서비스마다 인증서를 직접 배포하지 않고 발급용 또는 검증 전용 인증서를 동기화할 수 있습니다.",
    flowNote: "클라이언트는 로그인 후 받은 DAT를 JWT처럼 요청마다 함께 보냅니다. 발급 서비스는 전체 인증서로 DAT를 만들고, 검증 서비스는 검증 전용 인증서로 DAT를 확인합니다. DAT CMS는 선택 사항이며, 인증서를 직접 배포하는 환경에서는 클라이언트의 로컬 매니저만 사용할 수 있습니다.",
};

const fields = [
    {name: 'expire', type: 'uint64 (10진수)', note: 'DAT가 만료되는 Unix time.'},
    {name: 'cid', type: 'uint64 (16진수)', note: '검증에 사용할 인증서 ID.'},
    {name: 'plain', type: 'Base64Url', note: '암호화하지 않는 공개 바이트.'},
    {name: 'secure', type: 'Base64Url', note: 'AES-GCM으로 보호한 바이트.'},
    {name: 'signature', type: 'Base64Url', note: '앞의 필드 전체를 검증하는 서명.'},
];

const features = [
    {title: '만료가 규격에 포함됩니다', desc: '모든 DAT에는 만료 시각이 있습니다. 애플리케이션마다 토큰 수명을 따로 해석하지 않습니다.'},
    {title: '공개 영역과 암호화 영역을 나눕니다', desc: '라우팅에 필요한 값은 plain에, 외부에 드러나면 안 되는 값은 secure에 넣습니다.'},
    {title: '인증서로 키를 선택합니다', desc: '토큰의 cid가 검증할 인증서를 가리킵니다. 키 교체 중에도 기존 토큰을 검증할 수 있습니다.'},
    {title: '서비스끼리 직접 조회하지 않습니다', desc: '각 서비스가 같은 인증서를 보유하면 발급 서버와 검증 서버를 분리해서 운영할 수 있습니다.'},
];
</script>

<JournalHome :copy="copy" :fields="fields" :features="features">
<template #flow>

<ArchFlow
    :user="{label: '사용자', icon: 'person'}"
    :cms="{label: 'DAT CMS', icon: 'workspace_premium', note: ['인증서 생성과 보관', '서비스에 인증서 전달']}"
    :service="{servers: [
        {label: '발급 서비스', kind: 'issuer', icon: 'login', request: '인증 요청', response: 'DAT 발급', sync: '발급 가능한 인증서 동기화'},
        {label: '검증 서비스', kind: 'verifier', icon: 'apps', request: 'DAT와 함께 요청', response: '검증 후 응답', sync: '검증 전용 인증서 동기화'},
    ]}"
/>

</template>
</JournalHome>
