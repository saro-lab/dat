# Vibe Coding mit AI

Die folgenden zwei Prompts bitten die KI, einen Spring-Boot-Dienst mit einer lokal laufenden DAT-CMS-Instanz zu verbinden. DAT CMS speichert die Zertifikate in einer lokalen SQLite-Datenbank. Ist `DB_URI` nicht gesetzt, verwendet DAT CMS die Datei `./data/data.db`. Der Spring-Boot-Dienst ruft über die CMS-API reine Prüfzertifikate ab und prüft damit die DATs eingehender Anfragen.

Für den Produktivbetrieb müssen Sie DAT CMS selbst installieren, die Datenbank für die Zertifikate konfigurieren und Zugriffstoken für die einzelnen Rollen festlegen. Wie Sie den Server starten und welche Einstellungen er benötigt, erfahren Sie in der [Konfigurationsanleitung für DAT CMS](./svc/docker-saro-lab-dat-cms).

## Einfache Implementierung

Mit diesem Prompt erstellen Sie schnell ein lauffähiges Grundgerüst.

```text
Ich verwende Kotlin und Spring Boot.
Füge DAT-Authentifizierung zu Spring Security hinzu.

Lies zuerst https://dat.saro.me/llms.txt und prüfe
die DAT-Spezifikation und die Verwendung der offiziellen Bibliothek.

Prüfe das Bearer-Token im Authorization-Header und
lege bei erfolgreicher Authentifizierung die Benutzerdaten im SecurityContext ab.

DAT CMS läuft bei mir lokal und speichert die Zertifikate in SQLite.
Der ausstellende Dienst signiert DATs mit ML-DSA-65.
Dieser Spring-Server ruft über die CMS-API reine Prüfzertifikate ab und verwendet sie zur Prüfung von DATs.

Suche zuerst im Projekt nach der CMS-Serveradresse und der Tokenkonfiguration.
Falls du sie nicht findest, frage mich. Erfinde keine Werte.

Verwende die offizielle DAT-Bibliothek für Java/Kotlin und passe die Implementierung
an die vorhandene Projektstruktur und den bestehenden Codestil an.
```

## Detaillierte Implementierung

Mit diesem Prompt legen Sie die Authentifizierung und die Fehlerbehandlung im Detail fest.

```text
Dieses Projekt verwendet Kotlin, Spring Boot und Spring Security.
Prüfe die aktuelle Sicherheitskonfiguration und füge DAT-Authentifizierung hinzu.
Die lokale DAT-CMS-Instanz speichert die Zertifikate in SQLite.
Der ausstellende Dienst signiert DATs mit ML-DSA-65.

Lies zuerst https://dat.saro.me/llms.txt und prüfe
die DAT-Spezifikation, das Verfahren zur Zertifikatssynchronisierung und die API der offiziellen Bibliothek.

Für die Implementierung gelten folgende Bedingungen.

- Lies DAT aus dem Header Authorization: Bearer.
- Wenn kein DAT vorhanden ist, führe die Anfrage anonym fort.
- Wenn DAT ungültig oder abgelaufen ist, antworte mit 401.
- Lege nach erfolgreicher Prüfung Benutzer-ID und Berechtigungen im SecurityContext ab.
- Lies aus plain nur Werte, die öffentlich sein dürfen.
- Lies Benutzer-ID und Berechtigungen aus den geprüften secure-Daten.
- Dieser Server prüft nur und verwendet deshalb verify-only-Zertifikate von DAT CMS.
- Beziehe CMS-Adresse und Token aus Umgebungsvariablen.
- Wenn die Zertifikatssynchronisierung beim Start fehlschlägt, muss auch der Anwendungsstart fehlschlagen.
- Aktualisiere Zertifikate während des Betriebs automatisch und schließe den Manager beim Beenden.
- Unterscheide Fehlerursachen anhand des DAT-Fehlercodes und nicht anhand der Fehlermeldung.
- Protokolliere weder den ursprünglichen DAT noch das CMS-Token oder personenbezogene Daten.

Prüfe zuerst die Spring-Security-Konfiguration sowie die Benutzer- und Berechtigungsstruktur des Projekts.
Wenn die CMS-Adresse, der Name der Umgebungsvariablen für das Token oder das Format der secure-Daten unklar ist, frage vor der Implementierung nach.
Verwende ausschließlich die öffentliche API der offiziellen DAT-Bibliothek für Java/Kotlin.

Erläutere vor der Codeänderung kurz den Authentifizierungsablauf und die zu ändernden Dateien.
```

## Welches Beispiel eignet sich?

- Wenn Sie zunächst lauffähigen Code erstellen möchten, verwenden Sie **Einfache Implementierung**.
- Wählen Sie **Detaillierte Implementierung**, wenn Sie den Umgang mit anonymen Anfragen, fehlgeschlagenen Prüfungen und der Aktualisierung von Zertifikaten festlegen möchten.

Wenn die KI nachfragt, nennen Sie zuerst die CMS-Adresse, den Namen der Umgebungsvariablen für das Token und die Benutzerdaten, die `secure` enthalten soll.
