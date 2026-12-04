import type { SharedGuideLocale } from './types'

export const swGuideLocale: SharedGuideLocale = {
  libraryIndex: {
    title: "Maktaba",
    intro: "Chagua kiteja cha DAT kinacholingana na lugha ya programu yako. Viteja vyote hutumia vipimo sawa vya DAT na vyeti, hudhibiti vyeti ndani ya programu na kuvisawazisha na DAT CMS.",
    criteriaTitle: "Jinsi ya kuchagua",
    criteriaBody: "Huduma inayotoa DAT inahitaji vyeti kamili. Huduma inayothibitisha na kusimbua tu itumie vyeti vya ECDSA/ML-DSA vya uthibitishaji pekee pamoja na jukumu la CMS la uthibitishaji pekee.",
    flowTitle: "Yaliyomo katika mwongozo",
    flowBody: "Kila mwongozo wa maktaba unaeleza usakinishaji, jinsi ya kutoa na kuthibitisha DAT, kuunganisha DAT CMS, sera ya usawazishaji, kufunga huduma na kushughulikia hitilafu.",
  },
  library: {
    titleSuffix: "Maktaba",
    install: "Usakinishaji",
    quickTitle: "Mwanzo wa haraka",
    quickIntro: "Mfano huu hupakua vyeti kutoka CMS, huunda DAT yenye data ya JSON na kuithibitisha.",
    stepTitle: "Hatua kwa hatua",
    connectTitle: "1. Unganisha na CMS",
    connectBody: "Huduma inayotoa DAT hutumia tokeni ya kufikia vyeti kamili. Sawazisha vyeti mara tu programu inapoanza ili huduma isitoe DAT kabla ya kuvipata.",
    issueTitle: "2. Toa DAT",
    issueBody: "Mfano huu huweka JSON ya umma katika `plain` na taarifa za mtumiaji zinazolindwa kama JSON katika `secure`.",
    parseTitle: "3. Thibitisha DAT",
    parseBody: "`parse` hukagua muda wa matumizi na sahihi, kisha husimbua `secure`. Tumia maudhui yaliyorejeshwa baada tu ya uthibitishaji kufaulu.",
    functionsTitle: "Vitendaji muhimu",
    functionHeader: "Kitendaji",
    purposeHeader: "Kusudi",
    dataTitle: "Sehemu za data",
    plainBody: "baiti zilizosainiwa ambazo hazikusimbwa kwa njia fiche.",
    secureBody: "baiti zilizosimbwa kwa njia fiche.",
    payloadBody: "yaamini maudhui baada tu ya `parse` kufaulu.",
    optionsTitle: "Chaguo mbadala za JSON",
    optionsBody: "Mifano inatumia JSON. Umbizo la jozi linaweza kupunguza ukubwa wa data na kuharakisha uchakataji kwa kuondoa hatua za kuandika na kuchanganua JSON.",
    formatsBody: "Hifadhi thamani rahisi kama maandishi. Kwa data yenye muundo, tumia umbizo la jozi kama Protobuf au MessagePack katika `plain` na `secure`.",
    verifyTitle: "Huduma za uthibitishaji pekee",
    verifyBody: "Huduma isiyotoa DAT hutumia chaguo na tokeni ya uthibitishaji pekee, kisha huita `parse` pekee.",
    lifecycleTitle: "Kufunga huduma na kushughulikia hitilafu",
    errorsBefore: "Tumia ",
    errorsLink: "misimbo ya hitilafu na aina za majaribio ya kurudia",
    errorsAfter: " badala ya kutegemea ujumbe wa hitilafu.",
  },
  guides: {
    rust: {
      binaryNote: "Kwa kuwa `issue` kwa sasa hupokea mifuatano ya herufi, wakilisha baiti zozote kwa Base64Url au Hex, kisha zirejeshe katika umbo la awali baada ya uthibitishaji.",
      lifecycle: "Kazi ya usawazishaji wa kiotomatiki huisha rejeleo la mwisho la `Arc<DatCmsManager>` linapoachiliwa.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Huunda DAT kwa kutumia cheti cha sasa cha utoaji.", "Huthibitisha DAT na kurejesha maudhui yake.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    java: {
      binaryNote: "Toleo la kitendaji linalopokea `ByteArray` huhifadhi na kusoma baiti moja kwa moja bila kuzigeuza kuwa umbizo jingine.",
      lifecycle: "`DatCmsManager` hutekeleza `AutoCloseable`. Ifunge kwa `use` au `close()`.",
      apiPurposes: ["Husawazisha vyeti mara moja na kuripoti hitilafu ikitokea.", "Huunda DAT na kurejesha DatResult.", "Huthibitisha DAT na kurejesha Payload.", "Hurejesha hitilafu ya mwisho ya usawazishaji wa chinichini."],
    },
    javascript: {
      binaryNote: "Pitisha `Uint8Array` au `ArrayBuffer`, kisha soma baiti za awali kupitia `plainBytes` na `secureBytes`.",
      lifecycle: "Wakati wa kufunga programu, ita `stop()` ili kusimamisha vipima muda na kughairi maombi yanayoendelea.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Huunda mfuatano wa herufi wa DAT kwa njia isiyozuia kazi nyingine.", "Huthibitisha DAT na kurejesha DatPayload.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    python: {
      binaryNote: "Pitisha `bytes` moja kwa moja na uzisome kupitia `plain_bytes` na `secure_bytes`.",
      lifecycle: "Ikiwa usawazishaji wa kiotomatiki umewashwa, ita `stop()` wakati wa kufunga programu.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Huunda mfuatano wa herufi wa DAT.", "Huthibitisha DAT na kurejesha DatPayload.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    csharp: {
      binaryNote: "Tumia toleo linalopokea `byte[]`, kisha soma `PlainBytes` na `SecureBytes`.",
      lifecycle: "Tumia `await using` kufunga kidhibiti na kusitisha usawazishaji wa chinichini.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Huunda mfuatano wa herufi wa DAT.", "Huthibitisha DAT na kurejesha Payload.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    go: {
      binaryNote: "Mifuatano ya herufi ya Go inaweza kuwa na baiti zozote. Pitisha kipande cha baiti kama `string`, kisha geuza matokeo yawe `[]byte`.",
      lifecycle: "Usawazishaji wa kiotomatiki ukiwa umewashwa, tumia `defer cms.Close()` ili kuachilia rasilimali.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Hurejesha mfuatano wa herufi wa DAT na thamani ya hitilafu.", "Hurejesha Payload iliyothibitishwa na thamani ya hitilafu.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    ruby: {
      binaryNote: "Pitisha mifuatano ya baiti na uisome kupitia `plain_bytes` na `secure_bytes`.",
      lifecycle: "Usawazishaji wa kiotomatiki ukiwa umewashwa, ita `stop` ili kusitisha uzi wa kazi ya chinichini.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Huunda mfuatano wa herufi wa DAT.", "Huthibitisha DAT na kurejesha DatPayload.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
    },
    c: {
      binaryNote: "API ya C ya kutoa DAT hupokea mifuatano ya herufi inayoishia kwa NUL. Wakilisha baiti zozote kwa Base64Url au Hex na usome matokeo kwa kutumia urefu wa kila sehemu ya maudhui.",
      lifecycle: "Achilia `dat`, `payload` na `cms` kwa kutumia kitendaji cha kuachilia rasilimali cha kila moja.",
      apiPurposes: ["Husawazisha vyeti mara moja.", "Hutenga kumbukumbu na kurejesha mfuatano wa herufi wa DAT.", "Hutenga kumbukumbu na kurejesha maudhui yaliyothibitishwa.", "Hurejesha hitilafu ya mwisho ya usawazishaji."],
      parse: `dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);
/* Tumia plain_bytes na secure_bytes pamoja na urefu wa kila sehemu. */`,
      binary: `/* Wakilisha kwanza data yenye NUL kwa umbizo lingine kwa sababu issue hupokea mifuatano ya herufi ya C. */
const char *secure_hex = "00ff1080";
char *dat = NULL;
err = dat_cms_manager_issue(cms, "01", secure_hex, &dat);

dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);`,
    },
  },
  cms: {
    introBefore: "DAT CMS huunda vyeti, huvihifadhi kwenye hifadhidata na kupeleka vyeti vinavyofaa kwa huduma za utoaji na uthibitishaji. Kwa maelezo ya jinsi itifaki inavyofanya kazi, soma ",
    specLink: "vipimo vya DAT CMS",
    introAfter: ".",
    configTitle: "Unda usanidi wa mazingira ya uendeshaji",
    dockerTitle: "Endesha kwa Docker",
    dockerBody: "Docker na Podman hutumia mlango 80 ndani ya kontena kila wakati. Chapisha mlango wa mashine mwenyeji kwa `-p 8088:80`. `PORT` inatumika tu unapotekeleza faili ya programu nje ya kontena (chaguo-msingi 8088). Endesha kontena kwa mtumiaji asiye root. Ukitumia SQLite, ambatisha saraka ya data inayoweza kuandikwa. Wasilisha tokeni na nywila za hifadhidata kupitia mfumo wa kuingiza siri bila kuziandika katika historia ya amri.",
    databaseTitle: "Hifadhidata",
    databaseBody1: "Tumia `DB_URI` kusanidi muunganisho wa SQLite, PostgreSQL au MySQL. MariaDB huunganishwa kwa itifaki ya MySQL. CMS huweka nakala ya matokeo ya utafutaji wa vyeti katika kache. Ikishindwa kusoma hifadhi kwa muda, huendelea kutumia nakala ya mwisho iliyopatikana kwa mafanikio.",
    databaseBody2: "`DB_CACHE_SECS` huweka muda kati ya usasishaji wa nakala, na `DB_QUERY_TIMEOUT_SECS` huweka kikomo cha muda kwa hoja za usasishaji. Ikiwa hakuna nakala iliyopatikana kwa mafanikio na hifadhi haisomeki, huduma hurejesha `DAT_STORE_UNAVAILABLE`.",
    rolesTitle: "Majukumu ya ufikiaji",
    roleHeaders: ["Kigezo cha mazingira", "Ruhusa", "Watumiaji"],
    roleRows: [
      ["Kusajili vyeti na kupata taarifa ya toleo linalohitaji uthibitishaji", "Timu ya uendeshaji"],
      ["Kupata vyeti kamili", "Huduma zinazotoa DAT"],
      ["Kupata vyeti vya uthibitishaji pekee", "Huduma za uthibitishaji na usimbuaji"],
    ],
    rolesNote: "Kila kigezo hupokea tokeni za herufi na tarakimu zilizotenganishwa kwa koma. Orodha ya tokeni ya jukumu ikiwa tupu, ncha za API za jukumu hilo hufunguliwa bila uthibitishaji na onyo huandikwa kwenye kumbukumbu.",
    certificateTitle: "Kuunda vyeti",
    certificateBody: "Jukumu kuu husajili cheti kwa kubainisha algoriti ya sahihi, algoriti ya usimbaji fiche, muda wa kusubiri usambazaji, kipindi cha utoaji na TTL. Wakati wa kusubiri usambazaji, huduma husawazisha cheti kipya kabla ya kuanza kukitumia kutoa DAT.",
    clientTitle: "Kuunganisha kiteja",
    clientSteps: [
      "Kwa huduma zinazotoa DAT, tumia tokeni ya ufikiaji kamili na ncha ya API ya vyeti kamili.",
      "Kwa huduma zinazothibitisha DAT, tumia tokeni ya uthibitishaji na chaguo la uthibitishaji pekee.",
      "Kagua matokeo ya usawazishaji wa kwanza. Ikiwa hitilafu inapaswa kuzuia programu kuanza, ita API ya usawazishaji wa papo hapo.",
      "Usawazishaji wa kiotomatiki ukiwa umewashwa, funga kidhibiti programu inapozimwa.",
    ],
    libraryBefore: "Angalia ",
    libraryLink: "miongozo ya maktaba",
    libraryAfter: " kwa maelezo ya jinsi ya kuunda na kufunga kidhibiti katika kila lugha.",
    operationsTitle: "Ukaguzi wa uendeshaji",
    operationsItems: [
      "`/health` na `/version/api` huripoti hali bila uthibitishaji wa utambulisho.",
      "Jukumu kuu likisanidiwa, `/version` huhitaji tokeni yake.",
      "Kusanya kumbukumbu kutoka kwenye mkondo wa kawaida wa matokeo na mkondo wa kawaida wa hitilafu.",
      "Peleka ishara za kusitisha na uruhusu hifadhidata na kiratibu cha kazi vipate muda wa kufungwa.",
    ],
    kubernetesTitle: "Kubernetes",
    kubernetesBody: "Acha mlango wa kontena, vikaguzi vya afya na `targetPort` ya Service zikiwa 80. Badilisha mlango wa kufikiwa na viteja kupitia `port` ya Service. Toa ruhusa ya `NET_BIND_SERVICE` ili mtumiaji asiye root aweze kufungua mlango 80. Ambatisha saraka ya data ambayo mtumiaji huyo anaweza kuandikia na upitishe tokeni na taarifa za kuingia kwenye hifadhidata kupitia Secrets.",
  },
}
