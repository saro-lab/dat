# Programación vibe con IA

Los dos ejemplos siguientes piden a la IA que conecte un servicio Spring Boot a una instancia local de DAT CMS. El CMS almacena los certificados en una base de datos SQLite local. Si se omite `DB_URI`, el archivo predeterminado es `./data/data.db`. El servicio Spring Boot obtiene certificados de solo verificación mediante la API del CMS y los usa para verificar los DAT de las solicitudes entrantes.

Para usar DAT CMS en producción, debes instalarlo y configurar tanto la base de datos de los certificados como los tokens de acceso de cada rol. La [guía de configuración de DAT CMS](./svc/docker-saro-lab-dat-cms) explica cómo iniciar el servidor y qué parámetros configurar.

## Implementación sencilla

Usa esta solicitud para crear rápidamente la estructura básica.

```text
Uso Kotlin y Spring Boot.
Añade autenticación DAT a Spring Security.

Primero lee https://dat.saro.me/llms.txt y consulta
la especificación de DAT y el uso de la biblioteca oficial.

Verifica el token Bearer del encabezado Authorization y,
si la autenticación tiene éxito, añade la información del usuario a SecurityContext.

Tengo DAT CMS en ejecución en local y los certificados se guardan en SQLite.
El servicio emisor firma los DAT con ML-DSA-65.
Este servidor Spring obtiene certificados de solo verificación mediante la API del CMS y los usa para verificar los DAT.

Busca primero en el proyecto la dirección del servidor CMS y la configuración del token.
Si no las encuentras, pregúntame. No inventes valores.

Usa la biblioteca oficial de DAT para Java/Kotlin e impleméntalo
de acuerdo con la estructura y el estilo de código del proyecto.
```

## Implementación detallada

Usa esta solicitud para especificar cómo se autentican las solicitudes y cómo se gestionan los errores.

```text
Este proyecto usa Kotlin, Spring Boot y Spring Security.
Revisa la configuración de seguridad actual y añade autenticación DAT.
La instancia local de DAT CMS almacena los certificados en SQLite.
El servicio emisor firma los DAT con ML-DSA-65.

Primero lee https://dat.saro.me/llms.txt y consulta
la especificación de DAT, el método de sincronización de certificados y la API de la biblioteca oficial.

Las condiciones de implementación son las siguientes.

- Lee el DAT del encabezado Authorization: Bearer.
- Si no hay DAT, continúa como una solicitud anónima.
- Si el DAT no es válido o ha caducado, responde con 401.
- Si la verificación tiene éxito, añade el ID y los permisos del usuario a SecurityContext.
- Lee de plain únicamente los valores que pueden ser públicos.
- Lee el ID y los permisos del usuario de los datos secure ya verificados.
- Este servidor solo verifica, por lo que debe usar certificados verify-only de DAT CMS.
- Recibe la dirección de CMS y el token mediante variables de entorno.
- Si la sincronización de certificados falla al iniciar, impide también el inicio de la aplicación.
- Durante la ejecución, actualiza automáticamente los certificados y cierra el gestor al terminar.
- Distingue la causa del fallo por el código de error DAT, no por el mensaje.
- No registres el DAT original, el token de CMS ni datos personales.

Primero revisa la configuración de Spring Security del proyecto y su estructura de usuarios y permisos.
Si no puedes determinar la dirección del CMS, la variable de entorno del token o el formato de los datos secure, pregunta antes de implementar.
Usa únicamente la API pública de la biblioteca oficial de DAT para Java/Kotlin.

Antes de modificar el código, explica brevemente el flujo de autenticación y los archivos que cambiarás.
```

## ¿Qué ejemplo elegir?

- Si quieres empezar con código que se pueda ejecutar, usa **Implementación sencilla**.
- Elige **Implementación detallada** para especificar cómo tratar las solicitudes anónimas y los fallos de verificación, y cómo actualizar los certificados.

Si la IA hace preguntas, empieza por indicar la dirección del CMS, el nombre de la variable de entorno para el token y los datos del usuario que irán en `secure`.
