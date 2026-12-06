# Vibe coding kwa AI

Maombi haya mawili yanaonyesha jinsi ya kuunganisha huduma ya Spring Boot na DAT CMS inayoendeshwa kwenye kompyuta yako. CMS huhifadhi vyeti katika hifadhidata ya SQLite kwenye kompyuta hiyo. Usipoweka `DB_URI`, hutumia faili `./data/data.db`. Huduma ya Spring Boot hupata vyeti vya uthibitishaji pekee kupitia API ya CMS na kuvitumia kuthibitisha DAT katika maombi yanayoingia.

Kwa matumizi katika mazingira ya uzalishaji, unahitaji kusakinisha DAT CMS mwenyewe na kusanidi hifadhidata ya vyeti na tokeni za ufikiaji kwa kila jukumu. Angalia [mwongozo wa kusanidi DAT CMS](./svc/docker-saro-lab-dat-cms) kwa mipangilio ya seva na hatua za kuianzisha.

## Utekelezaji rahisi

Tumia ombi hili ukitaka kuandaa haraka mfumo wa msingi wa uthibitishaji.

```text
Ninatumia Kotlin na Spring Boot.
Ongeza uthibitishaji wa DAT kwenye Spring Security.

Kwanza soma https://dat.saro.me/llms.txt na uhakiki
kiwango cha DAT na matumizi ya maktaba rasmi.

Thibitisha tokeni ya Bearer katika kichwa cha Authorization,
na uthibitishaji ukifaulu weka taarifa za mtumiaji katika SecurityContext.

Nimeanzisha DAT CMS kwenye kompyuta yangu, na inahifadhi vyeti katika SQLite.
Huduma inayotoa DAT hutia sahihi tokeni hizo kwa ML-DSA-65.
Seva hii ya Spring hupata vyeti vya uthibitishaji pekee kupitia API ya CMS na kuvitumia kuthibitisha DAT.

Kwanza tafuta anwani ya seva ya CMS na mipangilio ya tokeni katika mradi.
Usipozipata, niulize. Usibuni thamani.

Tumia maktaba rasmi ya Java/Kotlin DAT,
na utekeleze kulingana na muundo na mtindo wa msimbo uliopo wa mradi.
```

## Utekelezaji wa kina

Tumia ombi hili ukitaka kubainisha jinsi ya kuthibitisha maombi na kushughulikia hitilafu.

```text
Mradi huu unatumia Kotlin, Spring Boot na Spring Security.
Kagua usanidi wa sasa wa usalama kisha ongeza uthibitishaji wa DAT.
DAT CMS inaendeshwa kwenye kompyuta yangu na inahifadhi vyeti katika SQLite.
Huduma inayotoa DAT hutia sahihi tokeni hizo kwa ML-DSA-65.

Kwanza soma https://dat.saro.me/llms.txt na uhakiki
kiwango cha DAT, mbinu ya kusawazisha vyeti na API rasmi ya maktaba.

Masharti ya utekelezaji ni haya.

- Soma DAT kutoka kichwa cha Authorization: Bearer.
- Ikiwa hakuna DAT, endelea kama ombi lisilotambulishwa.
- Ikiwa DAT si sahihi au imeisha, jibu kwa 401.
- Uthibitishaji ukifaulu, weka kitambulisho na ruhusa za mtumiaji katika SecurityContext.
- Soma kutoka plain thamani ambazo ni salama kufichuliwa pekee.
- Soma kitambulisho na ruhusa za mtumiaji kutoka data ya secure iliyothibitishwa.
- Kwa kuwa seva hii ni ya uthibitishaji pekee, tumia vyeti vya verify-only vya DAT CMS.
- Pokea anwani ya CMS na tokeni kupitia vigezo vya mazingira.
- Usawazishaji wa vyeti ukishindwa wakati wa kuanza, programu pia isianze.
- Sasisha vyeti kiotomatiki wakati wa utekelezaji na ufunge kidhibiti wakati wa kuzima.
- Tofautisha sababu za kushindwa kwa msimbo wa kosa la DAT, si ujumbe wa kosa.
- Usiandike DAT ghafi, tokeni ya CMS au taarifa binafsi katika kumbukumbu.

Kwanza kagua mipangilio ya Spring Security na muundo wa watumiaji na ruhusa wa mradi.
Ikiwa anwani ya CMS, kigezo cha mazingira cha tokeni au umbizo la data ya secure halijulikani, uliza kabla ya kutekeleza.
Tumia API ya umma ya maktaba rasmi ya Java/Kotlin DAT pekee.

Kabla ya kubadilisha msimbo, eleza kwa kifupi mtiririko wa uthibitishaji na faili zitakazobadilishwa.
```

## Nichague mfano upi?

- Ukitaka kuanza na msimbo unaofanya kazi, tumia **Utekelezaji rahisi**.
- Tumia **Utekelezaji wa kina** ili kubainisha jinsi ya kushughulikia maombi yasiyotambulishwa na hitilafu za uthibitishaji, na jinsi ya kusasisha vyeti.

AI ikiuliza, anza kwa kujibu anwani ya CMS, jina la kigezo cha mazingira chenye tokeni, na taarifa za mtumiaji zitakazowekwa katika data ya `secure`.
