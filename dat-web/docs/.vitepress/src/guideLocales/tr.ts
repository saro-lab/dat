import type { SharedGuideLocale } from './types'

export const trGuideLocale: SharedGuideLocale = {
  libraryIndex: {
    title: "Kütüphaneler",
    intro: "Uygulamanızın diline uygun DAT istemcisini seçin. Tüm istemciler aynı DAT ve sertifika biçimlerini kullanır, sertifikaları yerel olarak yönetir ve DAT CMS ile eşitler.",
    criteriaTitle: "Seçim ölçütleri",
    criteriaBody: "DAT üreten bir servis tam sertifika kullanabilmelidir. Yalnızca doğrulama ve şifre çözme yapan servisler, ECDSA/ML-DSA doğrulama sertifikalarını ve CMS’nin yalnızca doğrulamaya ayrılmış rolünü kullanmalıdır.",
    flowTitle: "Kılavuzların kapsamı",
    flowBody: "Her kütüphane kılavuzu kurulumu, temel üretim ve doğrulama akışını, DAT CMS bağlantısını, eşitleme politikasını, kapanışı ve hata yönetimini anlatır.",
  },
  library: {
    titleSuffix: "Kütüphanesi",
    install: "Kurulum",
    quickTitle: "Hızlı başlangıç",
    quickIntro: "Bu örnekte CMS’den sertifikalar alınır, JSON verisi içeren bir DAT üretilir ve doğrulanır.",
    stepTitle: "Adım adım",
    connectTitle: "1. CMS’ye bağlanın",
    connectBody: "DAT üreten servis, tam sertifikalara erişim belirtecini kullanır. Başlangıçta hemen eşitleme yaparak sertifikalar gelmeden DAT üretilmesini önleyin.",
    issueTitle: "2. DAT üretin",
    issueBody: "Bu örnekte herkese açık JSON `plain` alanına, korunacak kullanıcı bilgileri ise JSON olarak `secure` alanına yazılır.",
    parseTitle: "3. DAT’ı doğrulayın",
    parseBody: "`parse` süreyi ve imzayı denetler, ardından `secure` alanının şifresini çözer. Yalnızca başarılı doğrulamadan sonra dönen veriyi kullanın.",
    functionsTitle: "Temel işlevler",
    functionHeader: "İşlev",
    purposeHeader: "Amaç",
    dataTitle: "Veri alanları",
    plainBody: "imzalanan, şifrelenmeden saklanan baytlar.",
    secureBody: "şifrelenmiş baytlar.",
    payloadBody: "yalnızca `parse` başarılı olduktan sonra güvenin.",
    optionsTitle: "JSON dışındaki seçenekler",
    optionsBody: "Örneklerde JSON kullanılır. İkili veri kullanmak JSON serileştirme ve ayrıştırma adımlarını kaldırabilir, veri boyutunu küçültebilir ve işlemeyi hızlandırabilir.",
    formatsBody: "Basit değerleri metin olarak saklayın. Yapılandırılmış veriyi Protobuf veya MessagePack gibi ikili biçimlerde `plain` ve `secure` alanlarına yazabilirsiniz.",
    verifyTitle: "Yalnızca doğrulama yapan servisler",
    verifyBody: "DAT üretmeyen bir servis yalnızca doğrulama seçeneğini ve buna ait erişim belirtecini kullanır, yalnızca `parse` çağırır.",
    lifecycleTitle: "Kapanış ve hatalar",
    errorsBefore: "Hata iletileri yerine ",
    errorsLink: "hata kodlarını ve yeniden deneme sınıflarını",
    errorsAfter: " kullanın.",
  },
  guides: {
    rust: {
      binaryNote: "`issue` şu anda karakter dizisi kabul eder. İsteğe bağlı baytları Base64Url veya onaltılık biçimde kodlayın ve doğrulamadan sonra çözün.",
      lifecycle: "Son `Arc<DatCmsManager>` bırakıldığında otomatik eşitleme görevi sona erer.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Geçerli üretim sertifikasıyla bir DAT oluşturur.", "DAT’ı doğrular ve içeriğini döndürür.", "Son eşitleme hatasını döndürür."],
    },
    java: {
      binaryNote: "`ByteArray` alan sürüm, ek bir biçime dönüştürmeden baytları doğrudan yazar ve okur.",
      lifecycle: "`DatCmsManager`, `AutoCloseable` uygular. Kapatmak için `use` veya `close()` kullanın.",
      apiPurposes: ["Sertifikaları hemen eşitler ve başarısızlığı bildirir.", "Bir DAT oluşturur ve DatResult döndürür.", "DAT’ı doğrular ve Payload döndürür.", "Arka plandaki son eşitleme hatasını döndürür."],
    },
    javascript: {
      binaryNote: "Bir `Uint8Array` veya `ArrayBuffer` verin. Özgün baytları `plainBytes` ve `secureBytes` ile alın.",
      lifecycle: "Kapanışta zamanlayıcıları ve sürmekte olan istekleri temizlemek için `stop()` çağırın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Eşzamansız olarak bir DAT karakter dizisi oluşturur.", "DAT’ı doğrular ve DatPayload döndürür.", "Son eşitleme hatasını döndürür."],
    },
    python: {
      binaryNote: "Doğrudan `bytes` verin ve baytları `plain_bytes` ile `secure_bytes` üzerinden alın.",
      lifecycle: "Otomatik eşitleme etkinse kapanışta `stop()` çağırın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Bir DAT karakter dizisi oluşturur.", "DAT’ı doğrular ve DatPayload döndürür.", "Son eşitleme hatasını döndürür."],
    },
    csharp: {
      binaryNote: "`byte[]` alan sürümü ve `PlainBytes` ile `SecureBytes` özelliklerini kullanın.",
      lifecycle: "Yöneticiyi kapatmak ve arka plandaki eşitlemeyi sonlandırmak için `await using` kullanın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Bir DAT karakter dizisi oluşturur.", "DAT’ı doğrular ve Payload döndürür.", "Son eşitleme hatasını döndürür."],
    },
    go: {
      binaryNote: "Go karakter dizileri bayt içerebilir. Bir bayt dilimini `string` olarak verin, ardından sonucu yeniden `[]byte` türüne dönüştürün.",
      lifecycle: "Otomatik eşitleme etkinse kaynakların serbest bırakılması için `defer cms.Close()` kullanın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Bir DAT karakter dizisi ve hata değeri döndürür.", "Doğrulanmış bir Payload ve hata değeri döndürür.", "Son eşitleme hatasını döndürür."],
    },
    ruby: {
      binaryNote: "İkili karakter dizilerini verin ve bunları `plain_bytes` ile `secure_bytes` üzerinden alın.",
      lifecycle: "Otomatik eşitleme etkinse arka plan iş parçacığını bitirmek için `stop` çağırın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Bir DAT karakter dizisi oluşturur.", "DAT’ı doğrular ve DatPayload döndürür.", "Son eşitleme hatasını döndürür."],
    },
    c: {
      binaryNote: "C’deki DAT üretim API’si NUL ile sonlanan karakter dizilerini kabul eder. İsteğe bağlı baytları Base64Url veya onaltılık biçime kodlayın, sonucu içerik alanlarının uzunluklarını kullanarak okuyun.",
      lifecycle: "`dat`, `payload` ve `cms` için ilgili kaynak bırakma işlevlerini çağırın.",
      apiPurposes: ["Sertifikaları hemen eşitler.", "Bir DAT karakter dizisi için bellek ayırır ve diziyi döndürür.", "Doğrulanmış içerik için bellek ayırır ve içeriği döndürür.", "Son eşitleme hatasını döndürür."],
      parse: `dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);
/* plain_bytes ve secure_bytes alanlarını kendi uzunluklarıyla kullanın. */`,
      binary: `/* issue C karakter dizilerini kabul ettiğinden NUL içeren veriyi önce kodlayın. */
const char *secure_hex = "00ff1080";
char *dat = NULL;
err = dat_cms_manager_issue(cms, "01", secure_hex, &dat);

dat_payload_t *payload = NULL;
err = dat_cms_manager_parse(cms, dat, &payload);`,
    },
  },
  cms: {
    introBefore: "DAT CMS sertifika oluşturur, veritabanında saklar ve uygun sertifikaları üretim ve doğrulama servislerine iletir. Protokolün işleyişi için ",
    specLink: "DAT CMS belirtimine",
    introAfter: " bakın.",
    configTitle: "Çalışma zamanı yapılandırması oluşturun",
    dockerTitle: "Docker ile çalıştırma",
    dockerBody: "Docker ve Podman, kapsayıcının içinde her zaman 80 numaralı bağlantı noktasını kullanır. Ana makinede bir bağlantı noktası yayımlamak için `-p 8088:80` kullanın. `PORT` yalnızca bağımsız çalıştırılabilir dosyalar için geçerlidir (varsayılan 8088). Kapsayıcıyı root olmayan bir kullanıcıyla çalıştırın. SQLite kullanırken yazılabilir bir veri dizini bağlayın. Belirteçleri ve veritabanı parolalarını komut geçmişine yazmadan bir gizli bilgi yönetim mekanizmasıyla aktarın.",
    databaseTitle: "Veritabanı",
    databaseBody1: "SQLite, PostgreSQL veya MySQL bağlantısını `DB_URI` ile yapılandırın. MariaDB, MySQL protokolü üzerinden bağlanır. CMS, sertifika sorgularının sonuçlarını anlık görüntü olarak önbelleğe alır. Veritabanı geçici olarak okunamazsa son başarılı görüntüyü sunmayı sürdürür.",
    databaseBody2: "`DB_CACHE_SECS` anlık görüntünün yenileme aralığını, `DB_QUERY_TIMEOUT_SECS` yenileme sorgularının zaman sınırını belirler. Başarılı bir görüntü henüz yoksa ve depo okunamıyorsa servis `DAT_STORE_UNAVAILABLE` döndürür.",
    rolesTitle: "Erişim rolleri",
    roleHeaders: ["Ortam değişkeni", "Yetki", "Kullanan"],
    roleRows: [
      ["Sertifika kaydetme ve korumalı sürüm bilgisini alma", "İşletim ekibi"],
      ["Tam sertifikaları alma", "DAT üreten servisler"],
      ["Yalnızca doğrulama sertifikalarını alma", "Doğrulama ve şifre çözme servisleri"],
    ],
    rolesNote: "Her değişken virgülle ayrılmış, harf ve rakamlardan oluşan belirteçler kabul eder. Bir rolün belirteç listesi boşsa o role ait uç noktalara kimlik doğrulaması olmadan erişilebilir ve günlüğe bir uyarı yazılır.",
    certificateTitle: "Sertifika üretimi",
    certificateBody: "Ana rol, imza ve şifreleme algoritmalarını, dağıtım gecikmesini, üretim süresini ve TTL’yi belirterek sertifikayı kaydeder. Servisler dağıtım gecikmesi boyunca yeni sertifikayı eşitler ve bu sürenin sonunda DAT üretmeye başlayabilir.",
    clientTitle: "İstemci entegrasyonu",
    clientSteps: [
      "DAT üreten servislerde tam erişim belirtecini ve tam sertifika uç noktasını kullanın.",
      "Doğrulama servislerinde doğrulama belirtecini ve yalnızca doğrulama seçeneğini kullanın.",
      "İlk eşitlemenin sonucunu denetleyin. Hata durumunda uygulamanın başlamaması gerekiyorsa hemen eşitleme yapan API’yi çağırın.",
      "Otomatik eşitleme etkinse uygulama kapanırken yöneticiyi kapatın.",
    ],
    libraryBefore: "Her dilde yöneticinin nasıl oluşturulup kapatıldığını öğrenmek için ",
    libraryLink: "kütüphane kılavuzlarına",
    libraryAfter: " bakın.",
    operationsTitle: "İşletim denetimleri",
    operationsItems: [
      "`/health` ve `/version/api` kimlik doğrulaması olmadan durum bilgisi verir.",
      "Ana rol yapılandırıldığında `/version` için ana belirteç gerekir.",
      "Günlükleri standart çıktıdan ve standart hata akışından toplayın.",
      "Kapatma sinyallerini iletin ve veritabanının ve zamanlayıcının kapanması için süre tanıyın.",
    ],
    kubernetesTitle: "Kubernetes",
    kubernetesBody: "Kapsayıcı bağlantı noktasını, sağlık denetimlerini ve Service `targetPort` değerini 80 olarak tutun. İstemcilere açık bağlantı noktasını Service `port` ile değiştirin. Root olmayan kullanıcının 80 numaralı bağlantı noktasına bağlanmasına izin vermek için `NET_BIND_SERVICE` yetkisini verin. Bu kullanıcının yazabildiği bir veri dizini bağlayın ve belirteçlerle veritabanı kimlik bilgilerini Secrets üzerinden aktarın.",
  },
}
