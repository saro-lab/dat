# AI vibe coding

Both prompts connect a Spring Boot service to DAT CMS running locally. The CMS stores certificates in SQLite and uses `./data/data.db` when `DB_URI` is unset. Spring Boot fetches verify-only certificates through the CMS API and uses them to verify incoming DATs.

For production, you must deploy DAT CMS yourself and configure the database that stores certificates and the access tokens for each role. See the [DAT CMS setup guide](./svc/docker-saro-lab-dat-cms) for server settings and startup instructions.

## Simple implementation

Use this prompt to get the basic authentication flow working quickly.

```text
I'm using Kotlin and Spring Boot.
Add DAT authentication to Spring Security.

First, read https://dat.saro.me/llms.txt and review
the DAT specification and the official library documentation.

Verify the Bearer token from the Authorization header,
and put the user information in SecurityContext when authentication succeeds.

I already have DAT CMS running locally with SQLite for certificate storage.
The issuing service signs DATs with ML-DSA-65.
This Spring service only verifies DATs. Fetch verify-only certificates through the CMS API.

First look for the CMS server URL and token settings in the project.
If you cannot find them, ask me. Do not invent values.

Use the official Java/Kotlin DAT library,
and follow the existing project structure and coding style.
```

## Detailed implementation

Use this prompt when you want to specify how authentication and error handling should work.

```text
This project uses Kotlin, Spring Boot, and Spring Security.
Review the current security configuration, then add DAT authentication.
My local DAT CMS is already running and stores certificates in SQLite.
The issuing service signs DATs with ML-DSA-65.

First, read https://dat.saro.me/llms.txt and review
the DAT specification, certificate synchronization, and the official library API.

Implement the following requirements.

- Read the DAT from the Authorization: Bearer header.
- If no DAT is present, continue as an anonymous request.
- If the DAT is invalid or expired, respond with 401.
- On successful verification, put the user ID and permissions in SecurityContext.
- Read only values safe to expose from plain.
- Read the user ID and permissions from the verified secure data.
- This server is verify-only, so use verify-only certificates from DAT CMS.
- Read the CMS URL and token from environment variables.
- If certificate synchronization fails at startup, fail application startup too.
- Refresh certificates automatically while running, and close the manager at shutdown.
- Distinguish failure causes using DAT error codes, not error messages.
- Do not log the original DAT, CMS token, or personal data.

First inspect the project's Spring Security configuration and user/permission model.
If the CMS URL, token environment variable, or secure data format is unclear, ask before implementing.
Use only the public API of the official Java/Kotlin DAT library.

Before editing code, briefly explain the authentication flow and the files you will change.
```

## Which example should I choose?

- Use **Simple implementation** if you want to get working code first.
- Use **Detailed implementation** to specify how to handle anonymous requests, verification failures, and certificate refresh.

If the AI asks questions, start by providing the CMS URL, the environment variable that holds the token, and the user information stored in `secure`.
