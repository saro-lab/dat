import type { SharedGuideLocale } from './types'

export const haGuideLocale: SharedGuideLocale = {
  libraryIndex: {
    title: "Dakunan karatu",
    intro: "Zaɓi ɗakin karatun DAT da ya dace da harshen manhajarka. Dukkansu suna bin ƙa’idoji iri ɗaya na DAT da takardun shaida, suna sarrafa takardun a cikin manhajar, kuma suna daidaita su da DAT CMS.",
    criteriaTitle: "Yadda za ka zaɓa",
    criteriaBody: "Sabis da ke bayar da DAT yana buƙatar cikakkun takardun shaida. Sabis da ke tantance sa hannu da warware ɓoyayyun bayanai kawai ya yi amfani da takardun ECDSA/ML-DSA na tantancewa kawai, tare da izinin CMS na wannan aiki.",
    flowTitle: "Tsarin jagorar",
    flowBody: "Kowace jagorar ɗakin karatu ta ƙunshi girkawa, yadda ake bayarwa da tantance DAT, haɗawa da DAT CMS, tsarin daidaita takardun shaida, rufewa da magance kurakurai.",
  },
  library: {
    titleSuffix: "Ɗakin karatu",
    install: "Girkawa",
    quickTitle: "Farawa cikin sauri",
    quickIntro: "Wannan misali yana karɓo takardun shaida daga CMS, ya ƙirƙiri DAT mai ɗauke da bayanan JSON, sannan ya tantance shi.",
    stepTitle: "Mataki zuwa mataki",
    connectTitle: "1. Haɗa da CMS",
    connectBody: "Sabis mai bayar da DAT yana amfani da alamar izinin samun cikakkun takardun shaida. A daidaita takardun da zarar an kunna manhajar domin kada a bayar da DAT kafin su iso.",
    issueTitle: "2. Bayar da DAT",
    issueBody: "Wannan misali yana saka JSON na jama’a a cikin `plain`, ya kuma saka bayanan mai amfani da ake son karewa a matsayin JSON a cikin `secure`.",
    parseTitle: "3. Tantance DAT",
    parseBody: "`parse` yana duba lokacin ƙarewa da sa hannu, sannan ya warware ɓoyayyun bayanan `secure`. Yi amfani da sakamakon da aka samu bayan an yi nasarar tantance shi kawai.",
    functionsTitle: "Manyan ayyuka",
    functionHeader: "Aiki",
    purposeHeader: "Manufa",
    dataTitle: "Sassan bayanai",
    plainBody: "bayit ɗin da aka sanya wa hannu waɗanda ake iya karantawa ba tare da warware wani ɓoye ba.",
    secureBody: "bayit ɗin da aka ɓoye.",
    payloadBody: "a amince da abin da ke ciki bayan `parse` ya yi nasara kawai.",
    optionsTitle: "Wasu hanyoyi ban da JSON",
    optionsBody: "Misalan suna amfani da JSON. Amfani da tsarin binari zai iya rage girman bayanai kuma ya hanzarta sarrafa su saboda babu buƙatar juyawa zuwa JSON da sake fassara shi.",
    formatsBody: "Ajiye ƙimomi masu sauƙi a matsayin rubutu. Za a iya saka bayanai masu tsari a cikin `plain` da `secure` ta amfani da tsarin binari kamar Protobuf ko MessagePack.",
    verifyTitle: "Sabis na tantancewa kawai",
    verifyBody: "Sabis da ba ya bayar da DAT yana amfani da zaɓin tantancewa kawai da alamar izininsa, kuma yana kiran `parse` kawai.",
    lifecycleTitle: "Rufe manhaja da magance kurakurai",
    errorsBefore: "Yi amfani da ",
    errorsLink: "lambobin kuskure da rukunin sake gwadawa",
    errorsAfter: " maimakon dogaro da saƙonnin kuskure.",
  },
  guides: {
    rust: {
      binaryNote: "A yanzu `issue` yana karɓar jerin haruffa. Don isar da kowane irin bayit, juya su zuwa Base64Url ko Hex, sannan a mayar da su yadda suke bayan tantancewa.",
      lifecycle: "Aikin daidaitawa ta atomatik yana ƙarewa idan an saki `Arc<DatCmsManager>` na ƙarshe.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana ƙirƙirar DAT da takardar shaidar bayarwa ta yanzu.", "Yana tantance DAT sannan ya dawo da bayanan da ke ciki.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    java: {
      binaryNote: "Sigar aikin da ke karɓar `ByteArray` tana adanawa da karanta bayit kai tsaye ba tare da juyawa zuwa wani tsari ba.",
      lifecycle: "`DatCmsManager` yana aiwatar da `AutoCloseable`. Rufe shi da `use` ko `close()`.",
      apiPurposes: ["Yana daidaita takardun shaida nan take kuma ya sanar idan hakan ya gaza.", "Yana ƙirƙirar DAT kuma ya dawo da DatResult.", "Yana tantance DAT kuma ya dawo da Payload.", "Yana dawo da kuskuren ƙarshe da ya faru a aikin daidaitawa na bayan fage."],
    },
    javascript: {
      binaryNote: "Miƙa `Uint8Array` ko `ArrayBuffer`, sannan ka karanta bayit na asali ta `plainBytes` da `secureBytes`.",
      lifecycle: "Lokacin rufewa, kira `stop()` domin dakatar da masu ƙidayar lokaci da buƙatun da ake ci gaba da yi.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana ƙirƙirar DAT a matsayin jerin haruffa ba tare da tsaida sauran ayyuka ba.", "Yana tantance DAT kuma ya dawo da DatPayload.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    python: {
      binaryNote: "Miƙa `bytes` kai tsaye, sannan ka karanta su ta `plain_bytes` da `secure_bytes`.",
      lifecycle: "Idan an kunna daidaitawa ta atomatik, kira `stop()` lokacin rufewa.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana ƙirƙirar DAT a matsayin jerin haruffa.", "Yana tantance DAT kuma ya dawo da DatPayload.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    csharp: {
      binaryNote: "Yi amfani da sigar aikin da ke karɓar `byte[]`, sannan ka karanta `PlainBytes` da `SecureBytes`.",
      lifecycle: "Yi amfani da `await using` domin rufe mai sarrafawa da dakatar da aikin daidaitawa na bayan fage.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana ƙirƙirar DAT a matsayin jerin haruffa.", "Yana tantance DAT kuma ya dawo da Payload.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    go: {
      binaryNote: "Jerin haruffan Go zai iya ɗaukar bayit. Miƙa yanki na bayit a matsayin `string`, sannan ka mayar da sakamakon zuwa `[]byte`.",
      lifecycle: "Idan an kunna daidaitawa ta atomatik, yi amfani da `defer cms.Close()` domin tabbatar da sakin albarkatu.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana dawo da jerin haruffan DAT da ƙimar kuskure.", "Yana dawo da Payload da aka tantance da ƙimar kuskure.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    ruby: {
      binaryNote: "Miƙa bayanan binari a matsayin jerin haruffa, sannan ka karanta su ta `plain_bytes` da `secure_bytes`.",
      lifecycle: "Idan an kunna daidaitawa ta atomatik, kira `stop` domin dakatar da zaren aikin bayan fage.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana ƙirƙirar DAT a matsayin jerin haruffa.", "Yana tantance DAT kuma ya dawo da DatPayload.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
    },
    c: {
      binaryNote: "A yanzu API ɗin C na bayar da DAT yana karɓar jerin haruffan da suka ƙare da NUL. Juya kowane irin bayit zuwa Base64Url ko Hex, sannan ka yi amfani da tsawon kowane sashe wajen karanta sakamakon.",
      lifecycle: "Saki `dat`, `payload` da `cms` da aikin sakin albarkatun da ya dace da kowannensu.",
      apiPurposes: ["Yana daidaita takardun shaida nan take.", "Yana keɓe sarari a ƙwaƙwalwar ajiya sannan ya dawo da jerin haruffan DAT.", "Yana keɓe sarari a ƙwaƙwalwar ajiya sannan ya dawo da bayanan da aka tantance.", "Yana dawo da kuskuren daidaitawa na ƙarshe."],
      parse: `dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);
/* Yi amfani da plain_bytes da secure_bytes tare da tsawon kowannensu. */`,
      binary: `/* A fara juya bayanan da ke ɗauke da NUL, domin issue yana karɓar jerin haruffan C. */
const char *secure_hex = "00ff1080";
char *dat = NULL;
err = dat_cms_manager_issue(cms, "01", secure_hex, &dat);

dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);`,
    },
  },
  cms: {
    introBefore: "DAT CMS yana ƙirƙirar takardun shaida, ya adana su a ma’ajiyar bayanai, sannan ya aika takardun da suka dace ga sabis na bayarwa da na tantancewa. Don yadda ƙa’idojin sadarwar ke aiki, duba ",
    specLink: "ƙa’idojin DAT CMS",
    introAfter: ".",
    configTitle: "Shirya saitunan gudanar da manhaja",
    dockerTitle: "Gudanarwa da Docker",
    dockerBody: "Docker da Podman kullum suna amfani da mashigar lamba 80 a cikin kwantena. Buɗe mashiga a kan na’urar da ke ɗaukar kwantena da `-p 8088:80`. `PORT` yana aiki ne kawai idan an gudanar da manhajar kai tsaye a wajen kwantena (ƙimar asali 8088). Gudanar da kwantena a matsayin mai amfani wanda ba root ba. Idan ana amfani da SQLite, haɗa kundin bayanan da ake iya rubutu a ciki. Isar da alamomin izini da kalmomin sirrin ma’ajiyar bayanai ta tsarin shigar da sirri don kada su shiga tarihin umarni.",
    databaseTitle: "Ma’ajiyar bayanai",
    databaseBody1: "Yi amfani da `DB_URI` don saita haɗin SQLite, PostgreSQL ko MySQL. MariaDB yana amfani da ƙa’idar sadarwar MySQL. CMS yana riƙe da kwafin sakamakon neman takardun shaida. Idan an kasa sabunta shi na ɗan lokaci, CMS yana ci gaba da amfani da kwafin ƙarshe da aka karɓa cikin nasara.",
    databaseBody2: "`DB_CACHE_SECS` yana ƙayyade lokacin da ke tsakanin sabunta kwafi, `DB_QUERY_TIMEOUT_SECS` kuma yana iyakance lokacin tambayar sabuntawa. Idan ba a taɓa samun kwafi cikin nasara ba kuma ba za a iya karanta ma’ajiyar ba, sabis zai dawo da `DAT_STORE_UNAVAILABLE`.",
    rolesTitle: "Matsayin izinin shiga",
    roleHeaders: ["Canjin muhalli", "Izini", "Mai amfani da shi"],
    roleRows: [
      ["Rajistar takardun shaida da karɓar bayanan sigar da ke buƙatar izini", "Masu kula da tsarin"],
      ["Karɓar cikakkun takardun shaida", "Sabis masu bayar da DAT"],
      ["Karɓar takardun shaida na tantancewa kawai", "Sabis masu tantancewa da warware ɓoyayyun bayanai"],
    ],
    rolesNote: "Kowane canji yana karɓar alamomin izini masu haruffa da lambobi waɗanda aka raba da waƙafi. Idan jerin alamomin izinin wani matsayi babu komai a cikinsa, ana buɗe hanyoyin API na wannan matsayi ba tare da tantance mai buƙata ba, kuma a rubuta gargaɗi a rajista.",
    certificateTitle: "Ƙirƙirar takardun shaida",
    certificateBody: "Mai babban izini yana rajistar takardar shaida ta hanyar bayyana dabarar sa hannu, dabarar ɓoye bayanai, lokacin jiran rarrabawa, lokacin bayarwa da TTL. A lokacin jiran rarrabawa, sabis suna daidaita sabuwar takardar kafin ta fara bayar da DAT.",
    clientTitle: "Haɗa manhajar abokin hulɗa",
    clientSteps: [
      "Ga sabis masu bayar da DAT, yi amfani da alamar cikakken izini da hanyar API ta cikakkun takardun shaida.",
      "Ga sabis masu tantancewa, yi amfani da alamar izinin tantancewa da zaɓin tantancewa kawai.",
      "Duba sakamakon daidaitawa na farko. Idan gazawar daidaitawa tana nufin kada manhajar ta fara aiki, kira API na daidaitawa nan take.",
      "Idan an kunna daidaitawa ta atomatik, rufe mai sarrafawa lokacin da ake rufe manhajar.",
    ],
    libraryBefore: "Duba ",
    libraryLink: "jagororin dakunan karatu",
    libraryAfter: " don yadda ake gina mai sarrafawa da rufe shi a kowane harshe.",
    operationsTitle: "Abubuwan dubawa yayin gudanarwa",
    operationsItems: [
      "`/health` da `/version/api` suna nuna halin sabis ba tare da neman izini ba.",
      "`/version` yana buƙatar alamar babban izini idan an saita wannan matsayi.",
      "Tattara rajistar ayyuka daga hanyoyin fitar da sakamako da na kurakurai na yau da kullum.",
      "Tura sakonnin dakatarwa, sannan ka ba ma’ajiyar bayanai da mai tsara ayyuka isasshen lokaci su rufe.",
    ],
    kubernetesTitle: "Kubernetes",
    kubernetesBody: "Bar mashigar kwantena, binciken lafiya da `targetPort` na Service a lamba 80. Sauya mashigar da abokan hulɗa ke gani ta hanyar `port` na Service. Ba da izinin `NET_BIND_SERVICE` domin mai amfani wanda ba root ba ya iya buɗe mashiga 80. Haɗa kundin da wannan mai amfani zai iya yin rubutu a ciki, sannan ka shigar da alamomin izini da bayanan shiga ma’ajiyar ta hanyar Secrets.",
  },
}
