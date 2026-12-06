# Vibe coding con l’AI

Nei due esempi seguenti si chiede all’IA di collegare un servizio Spring Boot a un’istanza di DAT CMS in esecuzione in locale. Il CMS conserva i certificati in un database SQLite locale. Se non si imposta `DB_URI`, il file predefinito è `./data/data.db`. Tramite l’API del CMS, il servizio Spring Boot ottiene certificati di sola verifica e li usa per verificare i DAT delle richieste in arrivo.

Per l’uso in produzione devi installare DAT CMS e configurare sia il database in cui conservare i certificati sia i token di accesso per ciascun ruolo. La [guida alla configurazione di DAT CMS](./svc/docker-saro-lab-dat-cms) spiega come avviare il server e quali parametri impostare.

## Implementazione semplice

Usa questa richiesta per creare rapidamente la struttura di base.

```text
Uso Kotlin e Spring Boot.
Aggiungi l’autenticazione DAT a Spring Security.

Per prima cosa leggi https://dat.saro.me/llms.txt
e consulta la specifica DAT e l’uso della libreria ufficiale.

Verifica il token Bearer nell’header Authorization
e, se l’autenticazione riesce, inserisci i dati dell’utente nel SecurityContext.

Ho avviato DAT CMS in locale e i certificati vengono salvati in SQLite.
Il servizio di emissione firma i DAT con ML-DSA-65.
Questo server Spring ottiene i certificati di sola verifica tramite l’API del CMS e li usa per verificare i DAT.

Cerca prima nel progetto l’indirizzo del server CMS e la configurazione del token.
Se non li trovi, chiedimeli. Non inventare valori.

Usa la libreria DAT ufficiale per Java/Kotlin
e rispetta la struttura e lo stile del progetto esistente.
```

## Implementazione dettagliata

Usa questa richiesta per specificare in dettaglio come gestire l’autenticazione e gli errori.

```text
Il progetto usa Kotlin, Spring Boot e Spring Security.
Esamina la configurazione di sicurezza attuale e aggiungi l’autenticazione DAT.
L’istanza locale di DAT CMS salva i certificati in SQLite.
Il servizio di emissione firma i DAT con ML-DSA-65.

Per prima cosa leggi https://dat.saro.me/llms.txt
e consulta la specifica DAT, la sincronizzazione dei certificati e l’API della libreria ufficiale.

Requisiti:

- Leggere il DAT dall’header Authorization: Bearer.
- Se il DAT è assente, continuare come richiesta anonima.
- Se il DAT non è valido o è scaduto, rispondere con 401.
- Dopo una verifica riuscita, inserire ID utente e autorizzazioni nel SecurityContext.
- Leggere da plain soltanto i valori che possono essere pubblici.
- Leggere ID utente e autorizzazioni dai dati secure verificati.
- Poiché il server esegue solo la verifica, usare i certificati verify-only di DAT CMS.
- Ricevere indirizzo CMS e token tramite variabili d’ambiente.
- Se la sincronizzazione dei certificati fallisce all’avvio, impedire l’avvio dell’applicazione.
- Aggiornare automaticamente i certificati durante l’esecuzione e chiudere il gestore allo spegnimento.
- Distinguere le cause di errore tramite i codici DAT, non tramite i messaggi.
- Non registrare nei log il DAT originale, il token CMS o dati personali.

Prima esamina la configurazione Spring Security e la struttura di utenti e autorizzazioni del progetto.
Se non riesci a determinare l’indirizzo del CMS, la variabile d’ambiente del token o il formato dei dati secure, fai domande prima di implementare.
Usa esclusivamente l’API pubblica della libreria DAT ufficiale per Java/Kotlin.

Prima di modificare il codice, descrivi brevemente il flusso di autenticazione e i file da cambiare.
```

## Quale esempio scegliere?

- Per ottenere rapidamente codice eseguibile, usa **Implementazione semplice**.
- Scegli **Implementazione dettagliata** per specificare come gestire le richieste anonime, gli errori di verifica e l’aggiornamento dei certificati.

Se l’IA pone domande, indica prima l’indirizzo del CMS, il nome della variabile d’ambiente del token e i dati utente da inserire in `secure`.
