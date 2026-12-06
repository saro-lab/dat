# Vibe coding avec l’IA

Les deux exemples ci-dessous demandent à l’IA de connecter un service Spring Boot à une instance locale de DAT CMS. Le CMS conserve les certificats dans une base SQLite locale. Si `DB_URI` n’est pas définie, le fichier utilisé par défaut est `./data/data.db`. Le service Spring Boot récupère via l’API du CMS des certificats réservés à la vérification et s’en sert pour vérifier les DAT des requêtes entrantes.

Pour une utilisation en production, vous devez installer vous-même DAT CMS et configurer la base de données des certificats ainsi que les jetons d’accès de chaque rôle. Le [guide de configuration de DAT CMS](./svc/docker-saro-lab-dat-cms) explique comment démarrer le serveur et quels paramètres définir.

## Implémentation simple

Utilisez cette demande pour mettre rapidement en place la structure de base.

```text
J’utilise Kotlin et Spring Boot.
Ajoute l’authentification DAT à Spring Security.

Commence par lire https://dat.saro.me/llms.txt, puis examine
la spécification DAT et la documentation de la bibliothèque officielle.

Vérifie le jeton Bearer de l’en-tête Authorization
et place les informations utilisateur dans SecurityContext lorsque l’authentification réussit.

J’ai démarré DAT CMS en local et il stocke les certificats dans SQLite.
Le service émetteur signe les DAT avec ML-DSA-65.
Ce serveur Spring récupère via l’API du CMS des certificats réservés à la vérification et les utilise pour vérifier les DAT.

Commence par chercher dans le projet les paramètres d’URL du serveur CMS et du token.
Si tu ne les trouves pas, demande-les-moi. N’invente aucune valeur.

Utilise la bibliothèque DAT officielle pour Java/Kotlin
et respecte la structure et le style de code existants du projet.
```

## Implémentation détaillée

Utilisez cette demande pour préciser le fonctionnement de l’authentification et le traitement des erreurs.

```text
Ce projet utilise Kotlin, Spring Boot et Spring Security.
Examine la configuration de sécurité actuelle, puis ajoute l’authentification DAT.
L’instance locale de DAT CMS stocke les certificats dans SQLite.
Le service émetteur signe les DAT avec ML-DSA-65.

Commence par lire https://dat.saro.me/llms.txt, puis examine
la spécification DAT, la synchronisation des certificats et l’API de la bibliothèque officielle.

Implémente les exigences suivantes.

- Lis le DAT depuis l’en-tête Authorization: Bearer.
- Si aucun DAT n’est présent, poursuis comme requête anonyme.
- Si le DAT est invalide ou expiré, réponds avec le statut 401.
- Après une vérification réussie, place l’ID utilisateur et les permissions dans SecurityContext.
- Ne lis dans plain que les valeurs pouvant être exposées sans risque.
- Lis l’ID utilisateur et les permissions dans les données secure vérifiées.
- Ce serveur vérifie uniquement les DAT. Utilise les certificats verify-only de DAT CMS.
- Lis l’URL du CMS et le token dans des variables d’environnement.
- Si la synchronisation des certificats échoue au démarrage, fais également échouer le démarrage de l’application.
- Actualise automatiquement les certificats pendant l’exécution et ferme le gestionnaire à l’arrêt.
- Pour identifier la cause d’un échec, utilise le code d’erreur DAT indépendamment du texte du message.
- Ne consigne pas le DAT original, le token CMS ni les données personnelles.

Examine d’abord la configuration Spring Security et le modèle d’utilisateurs et de permissions du projet.
Si l’URL du CMS, la variable d’environnement du token ou le format des données secure ne sont pas clairs, demande avant d’implémenter.
Utilise uniquement l’API publique de la bibliothèque DAT officielle pour Java/Kotlin.

Avant de modifier le code, explique brièvement le flux d’authentification et les fichiers que tu vas changer.
```

## Quel exemple choisir ?

- Utilisez l’**Implémentation simple** si vous souhaitez d’abord obtenir du code fonctionnel.
- Choisissez l’**Implémentation détaillée** pour préciser le traitement des requêtes anonymes et des échecs de vérification, ainsi que le renouvellement des certificats.

Si l’IA pose des questions, indiquez d’abord l’URL du CMS, le nom de la variable d’environnement qui contiendra le jeton et les données utilisateur à placer dans `secure`.
