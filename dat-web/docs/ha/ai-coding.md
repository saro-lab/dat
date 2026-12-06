# Vibe coding da AI

A misalan nan biyu, ana tambayar AI ya haɗa sabis na Spring Boot da DAT CMS da ka riga ka kunna a kwamfutarka. CMS yana adana takardun shaida a rumbun SQLite na kwamfutar. Idan ba ka saita `DB_URI` ba, yana amfani da fayil ɗin `./data/data.db`. Sabis na Spring Boot yana karɓar takardun shaida da aka keɓe don tabbatarwa ta API na CMS, sannan ya yi amfani da su don tabbatar da DAT da ke cikin kowace buƙata.

Don amfani da DAT CMS a muhallin samarwa, ka girka shi da kanka, ka saita rumbun da zai adana takardun shaida, sannan ka saita token na shiga ga kowane matsayi. [Jagorar saita DAT CMS](./svc/docker-saro-lab-dat-cms) ta bayyana yadda ake kunna sabar da kuma daidaita saitunanta.

## Aiwatarwa mai sauƙi

Yi amfani da wannan buƙatar idan kana son gina tsarin farko cikin sauri.

```text
Ina amfani da Kotlin da Spring Boot.
Ƙara tantancewar DAT zuwa Spring Security.

Da farko karanta https://dat.saro.me/llms.txt sannan ka duba
ƙa'idar DAT da yadda ake amfani da ɗakin karatu na hukuma.

Tabbatar da Bearer token a Authorization header,
kuma idan tantancewa ta yi nasara saka bayanan mai amfani a SecurityContext.

Na kunna DAT CMS a kwamfutata, kuma yana adana takardun shaida a SQLite.
Sabis ɗin da ke bayar da DAT yana sa musu hannu da ML-DSA-65.
Wannan sabar Spring tana karɓar takardun shaida da aka keɓe don tabbatarwa ta API na CMS, sannan ta yi amfani da su don tabbatar da DAT.

Da farko nemo adireshin sabar CMS da saitunan token a cikin aikin,
idan ba ka same su ba ka tambaye ni. Kada ka ƙirƙiri ƙima da kanka.

Yi amfani da ɗakin karatu na Java/Kotlin DAT na hukuma,
kuma ka aiwatar daidai da tsarin aiki da salon coding na yanzu.
```

## Cikakkiyar aiwatarwa

Yi amfani da wannan buƙatar idan kana son fayyace yadda za a tantance mai amfani da yadda za a magance kurakurai.

```text
Wannan aiki yana amfani da Kotlin, Spring Boot da Spring Security.
Duba saitunan tsaro na yanzu sannan ka ƙara tantancewar DAT.
DAT CMS da ke aiki a kwamfutata yana adana takardun shaida a SQLite.
Sabis ɗin da ke bayar da DAT yana sa musu hannu da ML-DSA-65.

Da farko karanta https://dat.saro.me/llms.txt sannan ka duba
ƙa'idar DAT, hanyar daidaita takardun shaida da API na ɗakin karatu na hukuma.

Bi waɗannan sharuɗɗa.

- Karanta DAT daga Authorization: Bearer header.
- Idan babu DAT, ci gaba a matsayin buƙatar da ba a tantance ba.
- Idan DAT ba daidai ba ne ko ya ƙare, amsa da 401.
- Idan tabbatarwa ta yi nasara, saka ID da izinin mai amfani a SecurityContext.
- Karanta daga plain ƙimomin da babu matsala a bayyana kawai.
- Karanta ID da izinin mai amfani daga bayanan secure da aka tabbatar.
- Wannan sabar tabbatarwa kaɗai take yi. Ka yi amfani da takardun shaida na verify-only da take karɓa ta API na DAT CMS.
- Karɓi adireshin CMS da token ta environment variables.
- Idan daidaita takardun shaida ya gaza a farawa, hana manhajar farawa.
- Sabunta takardun shaida ta atomatik yayin aiki, sannan ka rufe manaja lokacin kashe manhajar.
- Bambanta dalilin gazawa da lambar kuskuren DAT, ba saƙon kuskure ba.
- Kada ka rubuta DAT na asali, CMS token ko bayanan mutum a log.

Da farko duba saitunan Spring Security da tsarin masu amfani da izini na aikin.
Idan ba a san adireshin CMS, environment variable na token ko tsarin bayanan secure ba, tambaya kafin aiwatarwa.
Yi amfani da public API na ɗakin karatu na Java/Kotlin DAT na hukuma kawai.

Kafin canza code, bayyana a taƙaice hanyar tantancewa da fayilolin da za a canza.
```

## Wane misali zan zaɓa?

- Idan kana son fara da code mai aiki, yi amfani da **Aiwatarwa mai sauƙi**.
- Idan kana son aiwatar da yadda za a sarrafa buƙatun da ba a tantance masu aikawa ba, da yadda za a magance gazawar tabbatarwa da sabunta takardun shaida, ka zaɓi **Cikakkiyar aiwatarwa**.

Idan AI ta tambaya, fara da bayar da adireshin CMS, sunan environment variable da ke ɗauke da token, da bayanan mai amfani da za a saka a `secure`.
