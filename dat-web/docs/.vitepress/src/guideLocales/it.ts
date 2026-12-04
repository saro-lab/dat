import type { SharedGuideLocale } from './types'

export const itGuideLocale: SharedGuideLocale = {
  libraryIndex: {
    title: 'Librerie',
    intro: 'Scegli il client DAT per il linguaggio della tua applicazione. Tutti i client usano lo stesso formato per token e certificati e consentono sia la gestione locale dei certificati sia la sincronizzazione con DAT CMS.',
    criteriaTitle: 'Come scegliere',
    criteriaBody: 'Un servizio che emette DAT richiede certificati completi. Per verificare e decifrare usa certificati ECDSA o ML-DSA di sola verifica e il relativo ruolo CMS.',
    flowTitle: 'Contenuto delle guide',
    flowBody: 'Ogni guida descrive installazione, emissione, verifica, collegamento a DAT CMS, sincronizzazione, arresto e gestione degli errori.',
  },
  library: {
    titleSuffix: '– libreria',
    install: 'Installazione',
    quickTitle: 'Avvio rapido',
    quickIntro: 'Questo esempio recupera i certificati dal CMS, emette un DAT con dati JSON e lo verifica.',
    stepTitle: 'Procedura',
    connectTitle: '1. Connettersi al CMS',
    connectBody: 'Il servizio emittente usa un token per i certificati completi. Sincronizza i certificati all’avvio, prima della prima emissione.',
    issueTitle: '2. Emettere un DAT',
    issueBody: 'L’esempio inserisce i dati JSON pubblici in `plain` e le informazioni riservate dell’utente in `secure`.',
    parseTitle: '3. Verificare un DAT',
    parseBody: '`parse` controlla la scadenza e la firma, quindi decifra `secure`. Usa il contenuto restituito solo dopo la verifica.',
    functionsTitle: 'Funzioni principali',
    functionHeader: 'Funzione',
    purposeHeader: 'Scopo',
    dataTitle: 'Campi dati',
    plainBody: 'byte firmati, leggibili in chiaro.',
    secureBody: 'byte cifrati.',
    payloadBody: 'utilizzabile dopo il successo di `parse`.',
    optionsTitle: 'Formati alternativi a JSON',
    optionsBody: 'Gli esempi usano JSON. Un formato binario può ridurre la dimensione dei dati e il costo di serializzazione e analisi.',
    formatsBody: 'Inserisci valori semplici come testo oppure dati strutturati in Protobuf o MessagePack nei campi `plain` e `secure`.',
    verifyTitle: 'Servizi di sola verifica',
    verifyBody: 'Per verificare DAT, configura l’opzione e il token di sola verifica e chiama `parse`.',
    lifecycleTitle: 'Arresto e gestione degli errori',
    errorsBefore: 'Per gestire un errore consulta la tabella dei ',
    errorsLink: 'codici e dei criteri per un nuovo tentativo',
    errorsAfter: '.',
  },
  guides: {
    rust: {
      binaryNote: '`issue` accetta stringhe. Codifica i byte in Base64Url o esadecimale e decodificali dopo la verifica.',
      lifecycle: 'La sincronizzazione automatica termina al rilascio dell’ultimo `Arc<DatCmsManager>`.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Emette un DAT con il certificato corrente.', 'Verifica il DAT e ne restituisce il contenuto.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    java: {
      binaryNote: 'L’overload `ByteArray` consente di scrivere e leggere i byte direttamente.',
      lifecycle: '`DatCmsManager` implementa `AutoCloseable`. Usa `use` oppure `close()`.',
      apiPurposes: ['Sincronizza subito i certificati e segnala eventuali errori.', 'Emette un DAT e restituisce un DatResult.', 'Verifica il DAT e restituisce un Payload.', 'Restituisce l’ultimo errore di sincronizzazione in background.'],
    },
    javascript: {
      binaryNote: 'Passa un `Uint8Array` o un `ArrayBuffer` e leggi i byte da `plainBytes` e `secureBytes`.',
      lifecycle: 'All’arresto chiama `stop()` per rimuovere i timer e interrompere le richieste in corso.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Crea una stringa DAT in modo asincrono.', 'Verifica il DAT e restituisce un DatPayload.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    python: {
      binaryNote: 'Passa direttamente oggetti `bytes` e recuperali tramite `plain_bytes` e `secure_bytes`.',
      lifecycle: 'Se la sincronizzazione automatica è attiva, chiama `stop()` all’arresto.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Crea una stringa DAT.', 'Verifica il DAT e restituisce un DatPayload.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    csharp: {
      binaryNote: 'Usa l’overload `byte[]` e le proprietà `PlainBytes` e `SecureBytes`.',
      lifecycle: 'Usa `await using` per rilasciare il gestore e terminare la sincronizzazione in background.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Crea una stringa DAT.', 'Verifica il DAT e restituisce un Payload.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    go: {
      binaryNote: 'Le stringhe Go possono contenere byte. Converti la slice in `string` e riconverti il risultato in `[]byte`.',
      lifecycle: 'Con la sincronizzazione automatica usa `defer cms.Close()` per liberare le risorse.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Restituisce una stringa DAT e un errore.', 'Restituisce il contenuto verificato e un errore.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    ruby: {
      binaryNote: 'Usa stringhe binarie e recupera i dati con `plain_bytes` e `secure_bytes`.',
      lifecycle: 'Se la sincronizzazione automatica è attiva, chiama `stop` per terminare il thread in background.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Crea una stringa DAT.', 'Verifica il DAT e restituisce un DatPayload.', 'Restituisce l’ultimo errore di sincronizzazione.'],
    },
    c: {
      binaryNote: 'L’API C per l’emissione accetta stringhe terminate da NUL. Codifica i dati binari in Base64Url o esadecimale e usa le lunghezze del payload per leggere il risultato.',
      lifecycle: 'Rilascia `dat`, `payload` e `cms` con le rispettive funzioni di pulizia.',
      apiPurposes: ['Sincronizza subito i certificati.', 'Alloca e restituisce una stringa DAT.', 'Alloca e restituisce il contenuto verificato.', 'Restituisce l’ultimo errore di sincronizzazione.'],
      parse: `dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);
/* Leggi plain_bytes e secure_bytes usando le rispettive lunghezze. */`,
      binary: `/* Codifica i dati contenenti NUL prima di passarli a issue. */
const char *secure_hex = "00ff1080";
char *dat = NULL;
err = dat_cms_manager_issue(cms, "01", secure_hex, &dat);

dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);`,
    },
  },
  cms: {
    introBefore: 'DAT CMS genera i certificati, li conserva nel database e li distribuisce ai servizi di emissione e verifica secondo il loro ruolo. Il protocollo è descritto nella ',
    specLink: 'specifica di DAT CMS',
    introAfter: '.',
    configTitle: 'Creare la configurazione',
    dockerTitle: 'Esecuzione con Docker',
    dockerBody: 'Il container Docker o Podman ascolta sulla porta 80. Pubblica la porta sull’host con `-p 8088:80`. Per il binario autonomo, `PORT` ha valore predefinito 8088. Avvia il container come utente senza privilegi. Con SQLite monta una directory scrivibile. Fornisci token e password del database tramite un gestore di segreti.',
    databaseTitle: 'Database',
    databaseBody1: 'Imposta `DB_URI` per connetterti a SQLite, PostgreSQL o MySQL. MariaDB usa il protocollo MySQL. Il CMS conserva una copia dei risultati e continua a servire l’ultima copia valida durante un errore temporaneo di lettura.',
    databaseBody2: '`DB_CACHE_SECS` imposta l’intervallo di aggiornamento e `DB_QUERY_TIMEOUT_SECS` limita la durata della query. Se il database non è leggibile e manca una copia valida, il servizio restituisce `DAT_STORE_UNAVAILABLE`.',
    rolesTitle: 'Ruoli di accesso',
    roleHeaders: ['Variabile di ambiente', 'Permesso', 'Utilizzatore'],
    roleRows: [
      ['Registrare certificati e leggere la versione protetta', 'Operatori'],
      ['Scaricare certificati completi', 'Servizi emittenti'],
      ['Scaricare certificati di sola verifica', 'Servizi di verifica e decifratura'],
    ],
    rolesNote: 'Ogni variabile accetta token alfanumerici separati da virgole. Un elenco vuoto rende pubblici gli endpoint del ruolo e produce un avviso nel log.',
    certificateTitle: 'Generazione dei certificati',
    certificateBody: 'Il ruolo master registra un certificato specificando gli algoritmi di firma e cifratura, il ritardo di propagazione, il periodo di emissione e il TTL. Durante il ritardo, i servizi sincronizzano il certificato prima che inizi il periodo di emissione.',
    clientTitle: 'Integrazione del client',
    clientSteps: ['Per emettere DAT usa il token e l’endpoint dei certificati completi.', 'Per verificare usa il token e l’opzione di sola verifica.', 'Controlla l’esito della prima sincronizzazione. Se un errore deve bloccare l’avvio, chiama l’API di sincronizzazione immediata.', 'Se la sincronizzazione automatica è attiva, chiudi il gestore all’arresto dell’applicazione.'],
    libraryBefore: 'Consulta le ',
    libraryLink: 'guide alle librerie',
    libraryAfter: ' per la configurazione e l’arresto in ciascun linguaggio.',
    operationsTitle: 'Controlli operativi',
    operationsItems: ['`/health` e `/version/api` sono accessibili senza autenticazione.', '`/version` richiede il token master quando il ruolo è configurato.', 'Raccogli i log dallo standard output e dallo standard error.', 'Inoltra i segnali di arresto e lascia al database e allo scheduler il tempo di chiudersi.'],
    kubernetesTitle: 'Kubernetes',
    kubernetesBody: 'Imposta la porta del container, le probe e il `targetPort` del Service su 80. Scegli la porta esposta con `port` del Service. Concedi `NET_BIND_SERVICE` per l’uso della porta 80 senza privilegi di root. Monta una directory scrivibile dall’utente del container e fornisci token e credenziali tramite Secret.',
  },
}
