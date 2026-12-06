# Certificados

Um certificado DAT representa em uma única string o intervalo de tempo, os algoritmos e as chaves necessários para emitir e verificar tokens.

<WireFormat
  hint="Um certificado também contém campos ASCII separados por pontos em uma ordem fixa."
  :segments="[
    {name: 'cid', type: 'uint64', kind: 'meta', note: 'ID imutável do certificado'},
    {name: 'start', type: 'uint64', kind: 'meta', note: 'Início da emissão'},
    {name: 'duration', type: 'uint64', kind: 'meta', note: 'Período apto a emitir'},
    {name: 'ttl', type: 'uint64', kind: 'meta', note: 'Duração do DAT'},
    {name: 'sig-alg', type: 'name', kind: 'sig', note: 'Algoritmo de assinatura'},
    {name: 'crypto-alg', type: 'name', kind: 'secure', note: 'Algoritmo de criptografia'},
    {name: 'sig-key', type: 'Base64Url', kind: 'sig', note: 'Chave de assinatura ou verificação'},
    {name: 'crypto-key', type: 'Base64Url', kind: 'secure', note: 'Chave de criptografia'},
  ]"
/>

```text
cid.start.duration.ttl.sig-alg.crypto-alg.sig-key.crypto-key
```

## Intervalo de tempo

<CertTimeline />

- O certificado pode emitir DAT de `start` até `start + duration`, incluindo os dois horários.
- Um DAT emitido permanece válido por `ttl` a partir do momento da emissão.
- O certificado é necessário para verificação até `start + duration + ttl`. Ele também pode verificar exatamente nesse momento.

Se o certificado for removido assim que o período de emissão terminar, os DAT já emitidos não poderão ser verificados. O gerenciador e o CMS tratam separadamente a capacidade de emitir e a capacidade de verificar.

## ID do certificado e rotação de chaves

`cid` é o contrato público que identifica as chaves e o intervalo de tempo. Nunca substitua as chaves de um `cid` existente por outras. Para rotacionar as chaves, crie um novo certificado e use um novo `cid`. Os serviços sincronizam o novo certificado antecipadamente e removem o anterior somente depois que todos os DAT emitidos com ele expirarem.

## Algoritmos de assinatura

Na demonstração de certificados, os DATs são assinados com o algoritmo pós-quântico `ML-DSA-65`. O serviço de verificação usa a chave pública para verificar a assinatura.

| Nome | Uso | Certificado exclusivo para verificação |
| --- | --- | --- |
| `ML-DSA-44` | FIPS 204 | Suportado |
| `ML-DSA-65` | FIPS 204 | Suportado |
| `ML-DSA-87` | FIPS 204 | Suportado |
| `HMAC-SHA256-MFS` | HMAC SHA-256 | Não suportado |
| `HMAC-SHA384-MFS` | HMAC SHA-384 | Não suportado |
| `HMAC-SHA512-MFS` | HMAC SHA-512 | Não suportado |
| `ECDSA-P256`, `ECDSA-P384`, `ECDSA-P521` | ECDSA | Suportado |

O HMAC usa a mesma chave para assinar e verificar. Portanto, fornecer a chave a um servidor verificador também permite que ele emita. Em ambientes que precisam separar a permissão de emissão, use ECDSA/ML-DSA e certificados exclusivos para verificação.

## Algoritmos de criptografia

| Nome | Chave |
| --- | --- |
| `IV-AES128-GCM` | AES-128 |
| `IV-AES256-GCM` | AES-256 |

Os nomes dos algoritmos fazem parte do contrato wire. Não os substitua pelos aliases usados no JWT.

## Certificados completos e exclusivos para verificação

Um certificado ECDSA/ML-DSA completo contém a chave privada necessária para assinar. Um certificado exclusivo para verificação mantém apenas a chave pública ECDSA/ML-DSA, mas conserva a chave AES necessária para descriptografar `secure`. Portanto, um serviço exclusivo para verificação pode conferir e descriptografar DAT, mas não pode emitir novos DAT.

## Assinaturas pós-quânticas {#ml-dsa}

O certificado de emissão armazena uma semente secreta de 32 bytes e o certificado de verificação armazena a chave pública. Ambos incluem a chave AES usada para decifrar `secure`. O ML-DSA puro assina os bytes ASCII originais dos quatro primeiros campos com contexto vazio.

| ML-DSA | Chave pública (bytes) | Assinatura (bytes) |
| --- | ---: | ---: |
| ML-DSA-44 | 1312 | 2420 |
| ML-DSA-65 | 1952 | 3309 |
| ML-DSA-87 | 2592 | 4627 |

Em 2 de dezembro de 2026, ONCD, NSA e CISA informaram que resultados recentes de IA afetam alguns sistemas criptográficos em uso. As agências não identificaram uma ameaça imediata e generalizada nem anunciaram a recuperação comprovada de uma chave RSA-2048. O DAT assina tokens com ML-DSA e cifra `secure` com AES-GCM. A troca de chaves para o transporte de certificados CMS é configurada nos terminais TLS. [ONCD · NSA · CISA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

[DAT](./dat#ml-dsa) · [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) · [DAT CMS](./cms#ml-dsa)

<script setup lang="ts">
import WireFormat from "../../.vitepress/ui/WireFormat.vue";
import CertTimeline from "../../.vitepress/ui/CertTimeline.vue";
</script>
