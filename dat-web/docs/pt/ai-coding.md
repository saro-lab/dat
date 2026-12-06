# Vibe coding com AI

Os dois exemplos a seguir pedem à IA que conecte um serviço Spring Boot a uma instância local do DAT CMS. O CMS armazena os certificados em um banco de dados SQLite local. Se `DB_URI` não for definida, o arquivo padrão será `./data/data.db`. O serviço Spring Boot obtém certificados exclusivos para verificação pela API do CMS e os usa para verificar os DATs das requisições recebidas.

Para usar o DAT CMS em produção, você precisa instalá-lo e configurar tanto o banco de dados que armazenará os certificados quanto os tokens de acesso de cada função. O [guia de configuração do DAT CMS](./svc/docker-saro-lab-dat-cms) explica como iniciar o servidor e quais parâmetros configurar.

## Implementação simples

Use este pedido para criar rapidamente a estrutura básica.

```text
Uso Kotlin e Spring Boot.
Adicione autenticação DAT ao Spring Security.

Primeiro, leia https://dat.saro.me/llms.txt e consulte
a especificação do DAT e o uso da biblioteca oficial.

Verifique o token Bearer no cabeçalho Authorization e,
se a autenticação for bem-sucedida, adicione as informações do usuário ao SecurityContext.

Já iniciei o DAT CMS localmente e os certificados são armazenados no SQLite.
O serviço emissor assina os DATs com ML-DSA-65.
Este servidor Spring obtém certificados exclusivos para verificação pela API do CMS e os usa para verificar os DATs.

Procure primeiro no projeto o endereço do servidor CMS e a configuração do token.
Se não encontrar, pergunte a mim. Não invente valores.

Use a biblioteca DAT oficial para Java/Kotlin e implemente
de acordo com a estrutura e o estilo de código atuais do projeto.
```

## Implementação detalhada

Use este pedido para definir em detalhes como a autenticação e o tratamento de erros devem funcionar.

```text
Este projeto usa Kotlin, Spring Boot e Spring Security.
Revise a configuração de segurança atual e adicione autenticação DAT.
A instância local do DAT CMS armazena os certificados no SQLite.
O serviço emissor assina os DATs com ML-DSA-65.

Primeiro, leia https://dat.saro.me/llms.txt e consulte
a especificação do DAT, o método de sincronização de certificados e a API da biblioteca oficial.

As condições de implementação são as seguintes.

- Leia o DAT do cabeçalho Authorization: Bearer.
- Se não houver DAT, continue como uma solicitação anônima.
- Se o DAT for inválido ou tiver expirado, responda com 401.
- Se a verificação for bem-sucedida, adicione o ID e as permissões do usuário ao SecurityContext.
- Leia de plain apenas os valores que podem ser públicos.
- Leia o ID e as permissões do usuário nos dados secure verificados.
- Este servidor apenas verifica, então use certificados verify-only do DAT CMS.
- Receba o endereço do CMS e o token por variáveis de ambiente.
- Se a sincronização de certificados falhar na inicialização, impeça também a inicialização da aplicação.
- Atualize os certificados automaticamente durante a execução e feche o gerenciador ao encerrar.
- Diferencie a causa da falha pelo código de erro DAT, não pela mensagem de erro.
- Não registre o DAT original, o token do CMS nem dados pessoais.

Primeiro, revise a configuração do Spring Security e a estrutura de usuários e permissões do projeto.
Se não for possível determinar o endereço do CMS, a variável de ambiente do token ou o formato dos dados secure, pergunte antes de implementar.
Use apenas a API pública da biblioteca DAT oficial para Java/Kotlin.

Antes de alterar o código, explique brevemente o fluxo de autenticação e os arquivos que serão modificados.
```

## Qual exemplo escolher?

- Se quiser começar com um código que possa ser executado, use **Implementação simples**.
- Use **Implementação detalhada** para especificar como tratar solicitações anônimas e falhas de verificação e como atualizar os certificados.

Se a IA fizer perguntas, informe primeiro o endereço do CMS, o nome da variável de ambiente do token e os dados do usuário que serão incluídos em `secure`.
