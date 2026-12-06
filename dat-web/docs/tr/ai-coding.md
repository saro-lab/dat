# AI ile vibe coding

Aşağıdaki iki örnekte yapay zekâdan bir Spring Boot servisini yerel ortamda çalışan DAT CMS’ye bağlaması istenir. CMS, sertifikaları yerel bir SQLite veritabanında saklar. `DB_URI` belirtilmezse varsayılan dosya `./data/data.db` olur. Spring Boot servisi, CMS API’sinden yalnızca doğrulama için kullanılan sertifikaları alır ve bunlarla gelen isteklerdeki DAT’ları doğrular.

Üretim ortamında DAT CMS’yi kendiniz kurmalı, sertifikaların saklanacağı veritabanını ve her rolün erişim belirtecini yapılandırmalısınız. Sunucunun nasıl başlatılacağı ve hangi ayarların yapılacağı [DAT CMS yapılandırma kılavuzunda](./svc/docker-saro-lab-dat-cms) açıklanmıştır.

## Basit uygulama

Temel yapıyı hızlıca kurmak için bu istemi kullanın.

```text
Kotlin ve Spring Boot kullanıyorum.
Spring Security'ye DAT kimlik doğrulaması ekle.

Önce https://dat.saro.me/llms.txt adresini oku ve
DAT standardını ve resmî kütüphanenin kullanımını incele.

Authorization başlığındaki Bearer belirtecini doğrula.
Kimlik doğrulama başarılı olursa kullanıcı bilgilerini SecurityContext’e ekle.

DAT CMS’yi yerel ortamda çalıştırdım ve sertifikalar SQLite’ta saklanıyor.
DAT düzenleyen servis, belirteçleri ML-DSA-65 ile imzalar.
Bu Spring sunucusu, CMS API’sinden yalnızca doğrulama için kullanılan sertifikaları alıyor ve bunlarla DAT’ları doğruluyor.

Önce projede CMS sunucu adresini ve erişim belirtecinin ayarlarını ara.
Bulamazsan bana sor. Rastgele değerler oluşturma.

Resmî Java/Kotlin DAT kütüphanesini kullan ve
uygulamayı mevcut proje yapısına ve kodlama stiline uygun yaz.
```

## Ayrıntılı uygulama

Kimlik doğrulamanın ve hata yönetiminin nasıl işleyeceğini ayrıntılı olarak belirtmek için bu istemi kullanın.

```text
Bu proje Kotlin, Spring Boot ve Spring Security kullanıyor.
Mevcut güvenlik yapılandırmasını inceleyip DAT kimlik doğrulaması ekle.
Yerel ortamda çalışan DAT CMS, sertifikaları SQLite’ta saklıyor.
DAT düzenleyen servis, belirteçleri ML-DSA-65 ile imzalar.

Önce https://dat.saro.me/llms.txt adresini oku ve
DAT standardını, sertifika eşitleme yöntemini ve resmî kütüphane API'sini incele.

Uygulama koşulları şöyle:

- DAT'yi Authorization: Bearer başlığından oku.
- DAT yoksa anonim istek olarak devam et.
- DAT bozuksa veya süresi dolmuşsa 401 yanıtı ver.
- Doğrulama başarılıysa kullanıcı kimliğini ve yetkileri SecurityContext'e koy.
- plain alanından yalnızca açıklanması sakıncalı olmayan değerleri oku.
- Kullanıcı kimliğini ve yetkileri doğrulanmış secure verisinden oku.
- Bu sunucu yalnızca doğrulama yaptığı için DAT CMS'nin verify-only sertifikalarını kullan.
- CMS adresini ve tokenı ortam değişkenlerinden al.
- Başlangıçta sertifika eşitlemesi başarısız olursa uygulama da başlamasın.
- Çalışırken sertifikaları otomatik yenile ve kapanışta yöneticiyi kapat.
- Başarısızlık nedenini hata mesajıyla değil DAT hata koduyla ayırt et.
- Günlüklere ham DAT'yi, CMS tokenını veya kişisel bilgileri yazma.

Önce projenin Spring Security ayarlarını ve kullanıcı/yetki yapısını incele.
CMS adresi, token ortam değişkeni veya secure veri biçimi anlaşılmıyorsa uygulamadan önce sor.
Yalnızca resmî Java/Kotlin DAT kütüphanesinin herkese açık API'sini kullan.

Kodu değiştirmeden önce kimlik doğrulama akışını ve değiştirilecek dosyaları kısaca açıkla.
```

## Hangi örneği seçmeliyim?

- Önce çalışan bir kod görmek istiyorsanız **Basit uygulama** istemini kullanın.
- Anonim isteklerin ve doğrulama hatalarının nasıl ele alınacağını, sertifikaların nasıl güncelleneceğini belirtmek için **Ayrıntılı uygulama** istemini kullanın.

Yapay zekâ soru sorarsa önce CMS adresini, erişim belirtecini tutacak ortam değişkeninin adını ve `secure` alanına eklenecek kullanıcı bilgilerini belirtin.
