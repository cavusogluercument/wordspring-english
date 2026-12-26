# WordSpring English

![WordSpring logo](wordspring-icon.svg)

Türkçe arayüzlü İngilizce öğrenme, akademik kelime geliştirme ve YDS / YÖKDİL hazırlık uygulaması.

**WordSpring 2.0 — Beta geliştirme sürümü** | Dal: `feature/wordspring-v2` | Kararlı v2.0.0 henüz yayımlanmadı.

[![Learning engine](https://github.com/cavusogluercument/wordspring-english/actions/workflows/learning-engine-v2.yml/badge.svg?branch=feature%2Fwordspring-v2)](https://github.com/cavusogluercument/wordspring-english/actions/workflows/learning-engine-v2.yml)
[![Android APK](https://github.com/cavusogluercument/wordspring-english/actions/workflows/android-v2.yml/badge.svg?branch=feature%2Fwordspring-v2)](https://github.com/cavusogluercument/wordspring-english/actions/workflows/android-v2.yml)

## Güncel V2 durumu — 26 Aralık 2026

| Gösterge | Durum |
| --- | --- |
| YDS / Fen / Sağlık / Sosyal pilot denemeleri | 80 / 80 / 80 / 80; toplam 320 |
| Akademik kelime havuzu | 1.018 benzersiz kayıt (önceki kaynak sayımı) |
| Gramer | 100 soru |
| Akademik okuma | 18 metin, 51 soru |
| Aşama 105 bağlam zenginleştirmesi | 58 yeni bağlam (16 yeni akademik kalıp dahil), 7 karşıtlık, 19 yakın anlam/açıklayıcı karşılık ve 7 yeni kelime ailesi |
| Yayın | Beta; görsel denetim, smoke ve öğrenme motoru testleri başarılı; cihaz testi ve imzalı AAB bekliyor |

Sonraki adımlar: üretilmiş mağaza görsellerini insan gözüyle inceleme, fiziksel cihazda ses/mikrofon ve çevrimdışı kullanım testi, mevcut upload anahtarıyla AAB imzalama, Play iç testi ve yayın kararı. Alttaki aşama kayıtları tarihsel ilerlemeyi gösterir; içlerindeki «CI bekleniyor» gibi ifadeler yazıldıkları tarihteki durumu anlatır.

## WordSpring 2.0 yenilikleri

| Modül | Kapsam |
| --- | --- |
| Akıllı takvim | Sınav geri sayımı, günlük süre dağılımı, hedef puan ve kayıtlı tekrar takvimi |
| Kişisel koleksiyonlar | Özel listeler, favori aktarımı, CSV dışa aktarma, JSON yedekleme, kişisel testler ve aralıklı tekrar |
| Akıllı Sözlük | İngilizce/Türkçe arama, kategori ve mevcut CEFR filtreleri, yerel favoriler, telaffuz |
| Kelime Akademisi | Birleştirilmiş katalog, 10 kelimelik seviyeler, üç ayrı günde doğru cevapla öğrenme |
| Kelime Testleri | Çoktan seçmeli test, eşleştirme, yanlışlar defteri |
| Akademik paketler | YDS, Fen, Sağlık ve Sosyal alanlarında toplam 1.018 benzersiz akademik kelime/kalıp |
| Bağlam testleri | Cümle tamamlama, yakın/zıt anlam ve kelime öbeği; 10 soruya kadar, açıklamalı geri bildirim |
| Akademik bağlam | Çift dilli örnekler, kelime öbekleri ve uygun yakın/karşıt anlamlar; aşama 105 zenginleştirmesi |
| Hafıza hikâyeleri | 76 hikâye kaydı hedefi (36 önceki + 40 yeni aday); emoji çağrışımları, örnekler ve kelime ilişkileri |
| Performans | 7/30 günlük geçmiş, XP, seri, başarı oranı ve tekrar önerileri |
| Mobil | Alt hızlı navigasyon, dokunma hedefleri ve güvenli ekran alanı |
| PWA | Manifest, service worker, temel kaynak önbelleği |
| Android | Capacitor 7, Java 21, API 35; güncel debug APK ve imzasız release AAB derlemesi başarılı |

Akademik kayıtlar genel katalogla örtüşebilir; 6.000 benzersiz kelime ve 600 seviye geliştirme hedefidir, tamamlanmış kapsam değildir.

## Android APK

[Android iş akışının](https://github.com/cavusogluercument/wordspring-english/actions/workflows/android-v2.yml?query=branch%3Afeature%2Fwordspring-v2) en son **başarılı** çalıştırmasındaki `wordspring-android-debug` arşivini indirin, ZIP'i açın ve `app-debug.apk` dosyasını test cihazına yükleyin. İş akışı ayrıca doğrulama için **imzasız** bir AAB üretir; bu dosya Play'e yüklenemez. GitHub oturumu gerekebilir. Gerçek cihaz testi ve imzalı Google Play AAB henüz tamamlanmamıştır.

Yerel Android derlemesi (Node 22, Java 21, Android SDK 35 gerekir):

```bash
git clone -b feature/wordspring-v2 https://github.com/cavusogluercument/wordspring-english.git
cd wordspring-english
# CI ile aynı güvenlik güncellemesi ve Capacitor bağımlılıkları
npm init -y
npm pkg set 'overrides.tar=8.0.2'
npm install --save-exact @capacitor/core@7 @capacitor/cli@7 @capacitor/android@7
npm audit --audit-level=high
node scripts/prepare-android-web.cjs
npx cap add android
npx cap sync android
node scripts/android-branding.cjs
node scripts/android-audio.cjs
node scripts/android-version.cjs
cd android
./gradlew assembleDebug bundleRelease
```

Windows'ta son komut `gradlew.bat assembleDebug bundleRelease` olarak çalıştırılabilir. `assembleDebug` test APK'sı, `bundleRelease` imzasız AAB üretir; Play paketi için aşağıdaki imzalama adımı gerekir.

## Play yükleme paketi imzalama

Mevcut **Play upload keystore** dosyanızı güvenli bir yerde tutun. [Güncel Android çalıştırmasından](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883174162) `wordspring-android-unsigned-release-bundle` arşivini indirip içindeki AAB dosyasını çıkarın. JDK 21 ve `jarsigner` bulunan bilgisayarda:

```bash
export WS_UNSIGNED_AAB=/path/to/app-release.aab
export WS_SIGNED_AAB=/path/to/wordspring-2.0.0-signed.aab
export WS_KEYSTORE_PATH=/path/to/existing-upload-key.jks
export WS_KEY_ALIAS=your-upload-alias
read -rs -p 'Keystore parolası: ' WS_STORE_PASS; echo
read -rs -p 'Anahtar parolası: ' WS_KEY_PASS; echo
export WS_STORE_PASS WS_KEY_PASS
bash scripts/sign-android-bundle.sh
unset WS_STORE_PASS WS_KEY_PASS
```

Betik mevcut çıktı dosyasını ezmez; imzayı doğrular ve SHA-256 özetini verir. Anahtar veya parolaları depoya, GitHub Actions loglarına ya da sohbete yüklemeyin. Play Console üzerinde önce iç test ve cihaz doğrulaması yapın; imzalı AAB henüz üretilmiş değildir.

## Mimari

```mermaid
flowchart TD
 A[Web / Android UI] --> B[Learning engine]
 A --> C[Quiz engine]
 B --> D[Shared vocabulary catalog]
 C --> D
 B --> E[Local storage]
 C --> E
 E --> F[Performance dashboard]
 A --> G[Service worker / offline cache]
```

## Yol haritası

- [x] Öğrenme ve test motoru
- [x] PWA ve Android debug APK altyapısı
- [x] Mobil navigasyon ve marka kaynakları
- [ ] 6.000 benzersiz kelime hedefi ve içerik incelemesi
- [ ] Son sürümün cihaz ve çevrimdışı testleri
- [x] Güncel masaüstü ve mobil ekran görüntüleri ([görsel test paketi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51882963718/artifacts/17886771593)); mağaza görselleri ayrıca incelenmeli
- [ ] İmzalı AAB ve kararlı v2.0.0 sürümü

## V2 testleri

```bash
node tests/learning-engine-v2.cjs
node tests/learning-quiz-v2.cjs
node tests/smoke.cjs
```

26 Aralık 2026 doğrulaması: [görsel modül denetimi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51882963718), [Android derlemesi ve entegrasyon testi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883174162), [öğrenme motoru](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640415) ve [smoke testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640512) başarılıdır. Yeni kod commitleri için sonuçları Actions sekmesinden yeniden kontrol edin. V2 ilerleme kayıtları ayrı localStorage anahtarlarında tutulur; eski yedekleme modülü bunların tamamını kapsamayabilir. PWA ilk çevrimiçi yükleme ve HTTPS gerektirir; seslendirme cihaz desteğine bağlıdır.

## Önceki sürümden korunan modüller

## İçerik ve özellikler

| Modül | Mevcut kapsam |
| --- | --- |
| Temel kelime | 6 kitap, 180 ünite, 3595 kelime kaydı (kaynak karşılaştırması tamamlanmadı) |
| Akademik kelime | 117 benzersiz kayıt, 117 otomatik bağlam sorusu |
| Grammar | A1–C2, 43 konu, 43 temel alıştırma, 43 ayrıntılı konu kartı |
| Tense Academy | 12 zaman/görünüş yapısı, karşılaştırmalı tablo, 12 açıklamalı alıştırma |
| Connectors Academy | 34 bağlayıcı ifade, 8 kategori, 12 açıklamalı alıştırma |
| Cloze Test Academy | Bağlam içinde boşluk doldurma; bağlaç, relative clause, zaman ve anlam ilişkisi soruları; açıklamalı cevaplar |
| Cloze Practice Lab | B1–C2 filtreleri, etkileşimli çoktan seçmeli pratik, anlık açıklama, yanlış soru listesi ve yerel başarı takibi |
| Vocabulary Intelligence | 30 akademik kelime; İngilizce tanım, Türkçe anlam, eş/zıt anlam, kelime ailesi, akademik örnek, arama, kelime testi ve yerel tekrar listesi |
| Smart Vocabulary Trainer | 30 kelimelik günlük çalışma havuzu, aralıklı tekrar, günlük hedef, örnek cümle, kişisel cümle yazma alanı ve tarayıcı destekli telaffuz |
| Listening & Pronunciation Academy | A1–C2 dinleme metinleri, tarayıcı seslendirmesi, hız ayarı, dictation alanı, metin/çeviri açma ve yaklaşık kelime eşleşmesi kontrolü |
| Speaking & Pronunciation Coach | A1–C1 rol yapma senaryoları, doktor-hasta diyalogları, konuşma kalıpları, isteğe bağlı tarayıcı mikrofon tanıma ve yazılı pratik |
| Paragraph Academy | Paragraf tamamlama, ana fikir ve paragraf bütünlüğü odaklı özgün alıştırmalar |
| YDS / YÖKDİL | V2 pilot bankasında dört alanda 80’er özgün soru (320 toplam); eski bankalar ayrıca korunur |
| Deneme | 20/40/80 karma soru; 80 soruluk eğitim profili, 180 dakika |
| Reading / Listening | Seviye bazlı özgün metinler, tarayıcı seslendirmesi |
| Writing / Speaking | Yazma görevleri, yerel taslaklar, desteklenen tarayıcılarda konuşma tanıma |
| Writing & Grammar Intelligence | 8 gramer konu rehberi, 12 açıklamalı çoktan seçmeli soru, A2–C1 yazma görevleri, yerel taslak kaydı ve temel kelime/cümle göstergeleri |
| Personal Learning Intelligence | Ana ilerleme verileriyle kişisel panel, günlük hedef, aktif seri, son 7 gün etkinliği, konu yeterliliği, zayıf konu önerisi ve modül bazlı kayıt özeti |
| Tekrar | Aralıklı tekrar, adaptif soru seçimi, yanlış ve boş sorular |
| Planlama | Günlük hedef, sınav tarihi, zayıf kategori önerileri |
| Analitik | Deneme geçmişi, 7/30 günlük rapor, kategori performansı |

## Kurulum

```bash
git clone -b feature/wordspring-v2 https://github.com/cavusogluercument/wordspring-english.git
cd wordspring-english
python -m http.server 8000
```

Tarayıcıda http://localhost:8000 adresini açın. Harici paket kurulumu gerekmez.

## Test

```bash
node tests/smoke.cjs
```

GitHub Actions smoke ve Pages iş akışları depoda bulunur. Son iş akışı sonuçlarını Actions sekmesinden kontrol edin. Son gramer güncellemesinde JavaScript çalışma zamanı, konu/alıştırma eşleşmesi ve C2 görünümü simüle edilmiş DOM ortamında doğrulandı; tam tarayıcı testi yapılmadı.

## Gizlilik ve sınırlamalar

- İlerleme, notlar ve sınav kayıtları localStorage alanında saklanır. Tarayıcı verileri silinirse kaybolabilir; kullanıcı hesabı ve bulut eşitleme yoktur.
- Sınav kotaları eğitim amaçlıdır; resmî ÖSYM dağılımı olarak doğrulanmamıştır. 100 puan bir hedeftir, garanti değildir.
- Kelime çevirileri ve soru çözümlerinin kapsamı eşit değildir; kaynak doğrulaması ve bağımsız dil incelemesi sürmektedir.
- C2 kapsamı başlangıç niteliğindedir; tam CEFR müfredatı değildir.
- Konuşma tanıma tarayıcı desteğine bağlıdır; telaffuzun klinik veya uzman değerlendirmesi değildir.
- Kitap PDF ve telifli ses dosyaları yayımlanmaz.

## Ekran görüntüleri

[Modül tasarım önizlemesi](docs/screenshots/module-overview.svg) vektörel çizimdir. [Gerçek masaüstü ve mobil modül ekran görüntüleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51882963718/artifacts/17886771593) GitHub Actions ZIP arşivindedir; mağaza görselleri olarak kullanılmadan önce görsel inceleme gerekir.

## GitHub Pages

Settings → Pages → Source: GitHub Actions seçilerek dağıtım yapılandırılabilir. Canlı dağıtım durumu Actions üzerinden doğrulanmalıdır.


### Master Academy v0.91
YDS/YÖKDİL seçimi, alan ve 70–100 hedef puanı, hedef altındaki ölçülmüş kategoriler, adaptif tekrar ve süreli pratik. Mevcut özgün soru bankasını kullanır; resmi sınav simülasyonu veya AI soru üretimi değildir.


### Medical English Academy
24 bilingual terms, 8 paediatric history questions, 6 original quiz questions and local progress tracking. Language education only.


### Academic & Engineering English
20 bilingual technical terms, five paper-section guides, three interview prompts, saved abstract draft and YÖKDİL Fen practice.


### Smart Learning System
Daily 15–120 minute planner, manual task completion, seven-day tracking, existing vocabulary and mistake review counts, adaptive exam and four-skill shortcuts.


### Responsive UI v0.96
Collapsible mobile navigation, scrollable desktop sidebar, 44px minimum button height, responsive answer layout and keyboard focus indicators. Device testing pending.


### 4K vocabulary data
- `data/oxford-3000-en-tr.js`: Oxford 3000 English–Turkish project source (`ibrahimaykutbas/the-oxford-dictionary`, `api/db.json`) plus 227 WordSpring-curated medical and engineering headwords; source project describes an Oxford 3000 word list.
- `data/english-turkish-1000.js`: 709 unique English headwords extracted from `appsinacup/polyglot-dictionaries` (`1000_words/words_tr.csv`), a Wiktionary-derived dataset.
- Both are loaded into the shared vocabulary, dictionary search and spaced-repetition pool. The CI smoke test loads the dictionaries and requires at least 4,000 unique single-word headwords after deduplication.
- Some translations are source-provided or curated and may need contextual editorial review. CEFR levels are not assigned to all imported words.


### CEFR and example sentence enrichment
- `data/vocabulary-enrichment.js` adds curated CEFR labels and bilingual English–Turkish example sentences for 60 high-value YDS/YÖKDİL, medical and engineering headwords.
- The dictionary detail cards display the CEFR estimate, English example and Turkish translation for enriched entries. The label is an editorial estimate, not an official Oxford/CEFR classification.
- CI checks that the enrichment dataset loads and that the `diagnosis` entry has a B2 label and bilingual example.


### Vocabulary Pronunciation Lab
- `vocabulary-pronunciation-lab.js` adds a pronunciation practice screen backed by the full shared dictionary (not a separate 30-word list).
- Uses browser speech synthesis for normal and slow US-English playback, plus example-sentence playback where available.
- Learners can reveal Turkish meanings, mark words as learned, or send difficult words to the shared due-review queue.
- Review scheduling is shared with the main spaced-repetition engine (1, 3, 7, 14, 30, 60-day intervals for remembered words; immediate retry for missed words).
- CI verifies the full pool is available and that a missed word enters the shared review queue.

### Timed exam reliability
- Timed practice uses 180 minutes per 80 questions, prorated to the actual question count. Shorter generated exams are explicitly identified. These are original practice questions, not a guarantee of official exam distribution.
- Smoke tests check field filtering, question uniqueness and requested maximum length for 20/40/80-question practice.
- Pronunciation reads the current shared vocabulary and enrichment rather than an initialization snapshot.

### Progress backup
The Yedekleme menu exports the main local progress database as versioned JSON and restores it after validation and confirmation. Restore replaces main progress; separate module storage is not included. No cloud upload is performed.

### Visual module audit
The [Visual module audit workflow](https://github.com/cavusogluercument/wordspring-english/actions/workflows/visual-audit.yml) captures desktop and mobile screenshots of navigation modules and uploads PNGs and a JSON report as a downloadable artifact. It checks horizontal overflow, empty content and JavaScript errors; visual design quality still requires human review.


### Unit catalogue integrity and translation coverage
- CI audits all 180 units across six books and requires exactly 20 target words per unit (3,600 entries total).
- Unit 1 is initialized synchronously to avoid a zero-word display while its JSON fetch is pending or unavailable.
- All 3,600 unit entries have a Turkish meaning (CI enforces this). Meanings in `data/unit-translations-tr.js` are machine-drafted and may need editorial review.
- The final units of Books 4, 5 and 6 were reconciled with their source books and their missing five headwords restored.

### YÖKDİL Fen 70+ merkezi
- Ana ekran: ölçülen doğruluk oranına dayalı kaba puan tahmini, 8 soru tipinde çalışma, sınav geri sayımı ve taktikler.
- `data/yokdil-fen-set1.js`: resmî soru tipi dağılımında 80 özgün soruluk Fen denemesi (ÖSYM sorusu değildir; yapay zekâ ile hazırlanmıştır, uzman incelemesinden geçmemiştir).
- Telefonda alt gezinme çubuğu ve her ekranda tek soru gösteren deneme görünümü.
- YDS modu: `data/yds-set1.js` içinde YDS dağılımında 80 özgün soru (aynı uyarılar geçerli).
- Pomodoro: 25/5/15 dakika (ayarlanabilir), sayfa yenilense de süren zamanlayıcı.

### Adaptif çalışma planı
Son 7 günlük başarı ve en az 20 işlem üzerinden kural tabanlı süre önerisi; yanlış kelimeler öncelik listesinde gösterilir. Sınav puanı tahmini değildir.

### Deneme sınavları 2.0
80 soru ve 180 dakika destekleyen motor; mevcut akademik paketlerden 20 soruya kadar kelime mini denemeleri, süre, sonuç ve yerel geçmiş kaydı. Tam kapsamlı sınav bankası henüz hazır değildir.

Karma akademik mini deneme: 10 özgün soru, 6 kategori, açıklamalı cevaplar ve kategori sonuçları. Resmi sınav soruları değildir.

Sınav merkezi: yerel deneme geçmişi, puan çubukları, kategori sonuçları, soru işaretleme, tek aktif denemeyi sürdürme ve yanlış/boş soruları yeniden çözme. Sınav süresi çıkışta durmaz.

### Akademik kelime genişletmesi
YDS, Fen, Sağlık ve Sosyal paketlerine toplam 100 aday terim eklendi; paket içi tekrarlar otomatik elenir. 6.000 kelime hedefi devam etmektedir.

### Derinlemesine kelime öğrenme
12 akademik kelime ailesi, örnek cümle, Türkçe çeviri, collocation ve uygun olduğunda yakın anlam ve ek açıklaması sözlükte gösterilir.

### Akademik Okuma 2.0
Fen, Sağlık ve Sosyal alanlarında 3 özgün B1–B2 metin, 6 açıklamalı soru, metin sözlüğü, tahmini okuma hızı ve yerel sonuç kaydı.

### Grammar Academy 2.0
9 gramer konusu, Türkçe kural özeti, özgün açıklamalı soru, konu bazlı yerel başarı ve öncelikli tekrar önerisi.

### Entegrasyon denetimi
Çevrimdışı önbellek 41 yerel script ve 3 temel dosyayı kapsar. Entegrasyon testi script varlığı, JavaScript sözdizimi ve okuma/gramer soru bütünlüğünü denetler. Gerçek cihazda çevrimdışı çalışma henüz doğrulanmadı.

### Güncel Android beta adayı
Tarihsel APK kaydı: kaynak `3eff8f8`. Güncel paket için üstteki **Android APK** bölümünü ve [sürüm notlarını](RELEASE_NOTES_V2.md) kullanın. Fiziksel cihaz testi bekliyor.

### Android ses düzeltmesi
Android yerel TextToSpeech köprüsü, Web Speech API kullanan modüllere uyumluluk katmanı sağlar. İngilizce ses paketi gereklidir. Fiziksel cihazda ses ve mikrofon testi henüz yapılmadı.

### Android konuşma tanıma
Yerel Android konuşma tanıma ekranı konuşma koçuna bağlandı. cc3dfff kaynaklı Android, smoke ve öğrenme motoru derlemeleri başarılı. Fiziksel cihaz testi bekliyor. Görsel denetimde modül başına 5 saniye etkileşim zaman aşımı uygulanır.

### Ses ayarları
4000 kelime ortak telaffuz fonksiyonu için en-US/en-GB ve dört hız seçeneği, ses deneme ekranı. İngiliz aksanı cihazdaki ses paketine bağlıdır. Önceki mobil görsel denetim 51792816101 başarılı.

4000 kelime ünitelerinde ardışık dinleme, 1–3 tekrar, 1,5/3/5 saniye ara ve durdurma eklendi. Zamanlayıcı tabanlı oynatma; gerçek ses bitişi cihazda doğrulanmalıdır.

### Akıllı ünite dinleme
Gerçek ses bitişi bildirimi, duraklatma (kelime başından devam), önceki/sonraki, döngü, ilerleme, rastgele sıra, öğrenilmemiş kelime filtresi ve örnek cümle seslendirme. Fiziksel cihaz doğrulaması bekleniyor.

Kişisel koleksiyonlarda sesli çalışma: kayıtlı aksan/hız, otomatik ilerleme, duraklatma, sonraki kelime ve başa dönme. Modülden çıkışta ses iptal edilir.

Kişisel koleksiyonlarda isteğe bağlı İngilizce kelime + Türkçe anlam seslendirmesi. Türkçe ses paketi yoksa İngilizce çalışma devam eder.

### Dinleme ve Dikte 2.0
10 kelimelik sesli yazım testi, hız seçimi, kayıtlı aksan, yanlış kelimelerin tekrar edilmesi ve performans kaydı.

Aşama 56: YDS, Fen, Sağlık ve Sosyal paketlerine 15'er aday terim eklendi; paket içi tekrarlar otomatik elenir.

Aşama 57: karma deneme bankası 26 özgün, beş seçenekli ve açıklamalı soruya genişletildi; kelime bilgisi ve anlam bütünlüğü kategorileri eklendi. Tam 80 soruluk deneme henüz hazır değil.

## Görsel denetim ve kurulum
- [Gerçek tarayıcı ekran görüntüleri (ZIP)](https://github.com/cavusogluercument/wordspring-english/actions/runs/51796046660/artifacts/17852608346) — 27,6 MB, başarılı görsel denetim.
- [Android derlemeleri](https://github.com/cavusogluercument/wordspring-english/actions/workflows/android-v2.yml): başarılı çalıştırmayı seç, artifact ZIP dosyasını indir, APK'yı çıkar ve Android cihazında kur. Debug sürümdür; fiziksel cihaz doğrulaması bekleniyor.
- 025d37f: smoke, öğrenme motoru ve görsel denetim başarılı. Android Java hatası sonraki commit ile düzeltildi; yeni derleme sonucu bekleniyor.

## Aşama 60 — Beta sürüm adayı
[Sürüm notları ve kabul kontrol listesi](RELEASE_NOTES_V2.md). Son Android derleme: [51796217005](https://github.com/cavusogluercument/wordspring-english/actions/runs/51796217005). Kararlı yayın, fiziksel cihaz testi ve içerik hedefleri henüz tamamlanmadı.

Verified Android debug APK (37182b8): https://github.com/cavusogluercument/wordspring-english/actions/runs/51796217005/artifacts/17851554606
Gradle build and artifact upload passed; physical device validation remains pending.

Aşama 62: dört akademik pakete 60 aday terim daha eklendi. Paket içi tekrarlar elenir; 6000 benzersiz akademik kelime hedefi henüz tamamlanmadı.

Aşama 63: akademik bağlam veri tabanı 18'den 42 kayda genişletildi; 24 örnek cümle, Türkçe çeviri ve kalıp, uygun eş ve zıt anlamlar eklendi.

Aşama 64: Akademik Okuma 2.0, 9 özgün metin ve 24 açıklamalı soruya genişletildi (Fen, Sağlık, Sosyal).

Aşama 65: Grammar Academy 2.0 dokuz konuda 27 açıklamalı alıştırmaya genişletildi (18 yeni soru).

Aşama 66: karma deneme bankası 46 özgün açıklamalı soruya genişletildi; paragraf tamamlama kategorisi eklendi. 80 soruluk hedef ve ayrı sınav dağılımları henüz tamamlanmadı.

Aşama 67: karma deneme bankası 80 özgün soruya ulaştı. Yakın anlam ve diyalog tamamlama eklendi. Bu banka resmi sınav dağılımına göre doğrulanmış bir YDS/YÖKDİL denemesi değildir.

Aşama 68: kelime aileleri 12'den 36'ya genişletildi; 24 yeni aile, örnek cümle, çeviri, kalıp ve ek açıklamaları eklendi.

Aşama 69: hafıza hikâyeleri 12'den 36'ya genişletildi; 24 yeni çağrışım, örnek cümle, çeviri, kalıp ve emoji eklendi. Görsel dosyalar eklenmedi.

Aşama 70: 60 aday terim eklendi. Kaynak dizilerinin tekilleştirilmiş sayımı: YDS 88, Fen 81, Sağlık 82, Sosyal 75; paketler genelinde 326 benzersiz kelime/kalıp. Bu sayım genel 4000 kelime modülünü kapsamaz.

Aşama 71: YDS ve üç YÖKDİL alanı için 40 soruluk hedefli pratik modu eklendi (20 alan kelimesi + 20 karma soru, 90 dakika). Resmi sınav dağılımı değildir; kelime soruları mevcut dört seçenekli motoru kullanır.

Aşama 72: önceki smoke, öğrenme motoru ve görsel denetim başarılı. Okuma, gramer, bağlam, hafıza ve kelime ailesi veri bütünlüğü kontrolleri genişletildi; çevrimdışı önbellek sürümü yenilendi. Yeni kontrollerin CI sonucu bekleniyor.


### 25 Aralık 2026 – Güncel Android beta
- [APK arşivi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51803157247/artifacts/17855886131) — 4.085.526 bayt, derleme 51803157247 başarılı.
- Kaynak commit: a1736ab; 80 karma soru, 27 gramer sorusu, 9 okuma metni, 36 kelime ailesi, 36 hafıza hikâyesi ve 326 benzersiz akademik kelime/kalıp.
- Arşiv son erişim tarihi: 25 Mart 2027 (GitHub saklama süresine bağlı).
- Fiziksel cihaz ses, mikrofon ve çevrimdışı testleri ile üretim imzası bekliyor.

Aşama 75: 80 aday terim eklendi; kaynak dizilerinin tekilleştirilmiş sayımı 326 → 386. Paketler: {"yds":101,"fen":97,"saglik":98,"sosyal":91}. Önceki APK bu değişikliği içermez.

Aşama 76: 160 aday terim eklendi; tekilleştirilmiş kaynak sayımı 386 → 524. Paketler: {"yds":141,"fen":127,"saglik":133,"sosyal":125}. Yeni APK ve içerik doğrulama testleri bekleniyor.

Aşama 77: 36 akademik bağlam eklendi; toplam 78 bağlam. Yeni kayıtlarda 29 yakın anlam ve 24 karşıtlık ilişkisi, 36 kalıp, örnek cümle ve çeviri bulunuyor. Teknik karşıtlıklar her bağlamda sözlük antonimi değildir.

Aşama 78: 36 yeni akademik kelime kalıbı, örnek cümle ve Türkçe çeviri eklendi. Toplam bağlam kaydı 114. Mevcut bağlam testi ve sözlük altyapısı kullanılır.

Aşama 79: 73 yeni beş seçenekli gramer sorusu eklendi; toplam 100 (önceki 27 soru dört seçenekli). Dokuz konu başlığı tekilleştirildi, konu içi karışık sırada soru çözümü ve sonraki soru düğmesi eklendi. CI ve dilsel kalite denetimi bekleniyor.

Aşama 80: 9 özgün B2 akademik metin, 27 beş seçenekli soru, Türkçe açıklamalar ve 45 sözlük kaydı eklendi. Toplam 18 metin (alan başına 6), 51 soru. Yeni metinler mevcut okuma modülünü kullanır; CI ve APK doğrulaması bekleniyor.

Aşama 81: çevrimdışı önbellek v12, akademik içerik ve öğrenme modülü değişikliklerinde Android CI tetikleyicileri, 524 benzersiz akademik kelime, 114 bağlam, 100 gramer sorusu, 18 metin ve 51 okuma sorusu için minimum entegrasyon kontrolleri eklendi. Yeni derleme sonucu bekleniyor.

Aşama 83: `data/exam-practice-osym-v2.json` dosyasında 12 özgün, beş seçenekli B2 pilot soru (YDS, Fen, Sağlık, Sosyal) hazırlandı. Henüz uygulama arayüzüne bağlanmadı; mevcut 80 soruluk deneme bankası değişmedi. Referans: https://www.osym.gov.tr/2025yds1-temel-soru-kitapciklarinin-yayimlanmasi-10 ve https://osym.gov.tr/2025yokdil1-temel-soru-kitapciklarinin-yayimlanmasi-10 . ÖSYM soruları kopyalanmadı.

Aşama 84: ÖSYM tarzı 12 özgün pilot soru Deneme Sınavları 2.0 ekranına bağlandı. Alan ve soru türü filtreleri, karışık seçenekler, mevcut süre/sonuç/yanlış tekrar altyapısı, çevrimdışı önbellek v13 ve entegrasyon kontrolleri eklendi. Tam ÖSYM denemesi değildir; CI ve cihaz doğrulaması bekleniyor.

Aşama 85: 12 özgün soru eklendi (çeviri, paragraf tamamlama, anlam bütünlüğü, YDS yakın anlam ve diyalog). Pilot toplam 24 soru; alan ve kategori filtreleri mevcut altyapıdan beslenir. Cloze test ve kalite denetimi sonraki aşamada.

Aşama 86: dört sınav alanına birer özgün beş boşluklu cloze metni (20 soru) eklendi. Pilot banka 44 soru, alan başına 11. Cloze soruları aynı metin altında ardışık tutulur; seçenekler karıştırılır. CI ve cihaz doğrulaması bekleniyor.

Aşama 87: dört özgün akademik okuma metni ve 13 soru eklendi (YDS 4, her YÖKDİL alanı 3). Pilot toplam 57 soru. Ana fikir, ayrıntı, çıkarım, yazar tutumu ve bağlamda kelime anlamı ölçülür. Mevcut grup sıralama altyapısı kullanılır; CI ve cihaz doğrulaması bekleniyor.

Aşama 88: seçili soru kökleri ve anlam bütünlüğü çeldiricileri gözden geçirildi. 57 pilot soru için benzersiz kök, beş farklı seçenek, geçerli cevap, alan/seviye ve metin grubu bütünlüğü kontrolleri genişletildi. Psikometrik zorluk ve tek doğru cevap garantisi otomatik kontrollerle sağlanamaz; uzman incelemesi ve CI sonucu bekleniyor.

Aşama 89: 43 özgün kelime, gramer ve cümle tamamlama sorusu eklendi. Pilot banka 100 soruya ulaştı (YDS, Fen, Sağlık, Sosyal 25'er). Veri yapısı ve benzersiz soru kökleri yazım sırasında kontrol edildi; resmi sınav dağılımı veya psikometrik eşdeğerlik iddiası yoktur.

Aşama 90: alan denemesi oluşturucu eklendi. Soru türlerine göre sıralama, metin gruplarını koruma, başlamadan önce dağılım/süre gösterimi ve yetersiz içerik uyarısı. Şu an alan başına 25 soru, 57 dakika; resmi 80 soru dağılımı henüz doğrulanmadı. Çevrimdışı v14, entegrasyon testleri eklendi; CI sonucu bekleniyor.

Aşama 91: hedef puan (55–100), kategori doğruluğu, yanlış/boş sayısı, gereken ek doğru, 80 soru hedefi ve 30–120 dakikalık ağırlıklı çalışma önerisi sınav sonuçlarına eklendi. Hedef cihazda saklanır; kısa test puanı gerçek sınav tahmini değildir. Kural tabanlı analiz, çevrimdışı v15 ve testler eklendi; CI bekleniyor.

Aşama 92: 240 aday akademik terim eklendi; tekrarlar ayıklandı. Benzersiz akademik havuz 731 kelime ({"yds":193,"fen":185,"saglik":179,"sosyal":178}). 1000 kelime hedefi devam ediyor; CI ve dilsel uzman incelemesi bekleniyor.

Aşama 93: 320 aday terim eklendi. Benzersiz akademik havuz 1018; alan dağılımı {"yds":271,"fen":262,"saglik":248,"sosyal":242}. Sayımlar kaynak kayıtlarından tekrarlar ayıklanarak hesaplandı; dilsel uzman denetimi ve CI bekleniyor.

Aşama 94: dört alanda 48 yeni akademik bağlam kaydı, örnek cümle, Türkçe çeviri ve kalıp eklendi; uygun olanlarda yakın anlam verildi. Bağlam bankası hedefi 162 kayıt; uzman incelemesi ve CI bekleniyor.

Aşama 95: 32 bağlam kaydı ve 28 karşıt/kontrast ilişkisi adayı eklendi; teknik terimlerde yanıltıcı eş anlamlardan kaçınıldı. Mevcut bağlam testleri bu kayıtları kullanır. Bazı kayıtlar önceki kelimeleri günceller; CI ve dilsel inceleme bekleniyor.

Aşama 96: 44 çok sözcüklü akademik ifade, örnek cümle ve Türkçe çeviri bağlam bankasına eklendi. Bazı ifadelerin çekimli biçimleri mevcut tam eşleşmeli cloze üreticisinde otomatik soru oluşturmayabilir; ayrı UI ve CI doğrulaması bekleniyor.

Aşama 97: 16 özgün ileri seviye soru (C1 hedefli, uzman seviye doğrulaması yapılmadı) eklendi. Pilot banka 116 soru, her alan 29 soru. Beş seçenek ve Türkçe açıklamalar mevcut; CI bekleniyor.

Aşama 98: 40 kelime ailesi kaydı eklendi/güncellendi; türevler, örnek cümleler, Türkçe çeviriler ve kalıplar mevcut. Her türev için ayrı sözcük türü etiketi henüz eklenmedi. CI ve dilsel inceleme bekleniyor.

Aşama 99: 40 yeni hafıza hikâyesi, emoji çağrışımı, örnek cümle ve çeviri eklendi. Görseller emoji tabanlıdır; bağımsız çizim dosyaları eklenmedi. CI ve cihaz doğrulaması bekleniyor.

Aşama 100: GitHub Actions 51810732162 denetiminde altı v2 test adımı başarılı; entegrasyon 99/100 benzersiz gramer sorusu nedeniyle durdu. Tekrarlanan soru metni düzeltildi (cd53ddb). Yeni CI ve APK sonucu bekleniyor; fiziksel cihaz ses/mikrofon testi yapılmadı.

Aşama 100 doğrulama: [V2 testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51810890512), [smoke](https://github.com/cavusogluercument/wordspring-english/actions/runs/51810890508) ve [Android debug APK](https://github.com/cavusogluercument/wordspring-english/actions/runs/51810890543/artifacts/17857039923) başarılı. Ses testi mock köprü ile yapılmıştır; fiziksel cihaz, gerçek mikrofon ve çevrimdışı kullanım doğrulaması bekleniyor. Üretim imzası yoktur.

Aşama 101: YDS alanına 12 özgün soru eklendi. YDS havuzu 41/80, pilot banka 128 soru. Tam 80 soruluk deneme henüz tamamlanmadı; yeni CI bekleniyor.

Aşama 101 devamı: iki özgün okuma metni (8 soru) ve bir 5 boşluklu cloze metni eklendi. YDS 54/80, pilot banka 141 soru. Yapısal kontrol başarılı; CI ve dilsel inceleme bekleniyor.

Aşama 101.3: YDS havuzu 80 özgün soruya ulaştı (180 dakika); pilot banka 167 soru. Dağılım resmi ÖSYM sınavıyla birebir aynı değildir. Yapısal kontrol başarılı, yeni CI ve uzman incelemesi bekleniyor.

Aşama 102: YÖKDİL Fen havuzuna 12 özgün soru eklendi. Fen 41/80, YDS 80/80, pilot banka 179 soru. Yapısal kontrol başarılı; CI ve uzman incelemesi bekleniyor.

Aşama 102.2: Fen alanına üç okuma metni (9 soru) ve iki cloze metni (10 soru) eklendi. Fen 60/80, pilot banka 198 soru. Yapısal kontrol başarılı; CI ve uzman incelemesi bekleniyor.

Aşama 102.3: Fen havuzu 80 özgün soruya, pilot banka 218 soruya ulaştı. YDS ve Fen tam uzunlukta; dağılımlar resmi ÖSYM ile birebir değildir. Yapısal kontrol başarılı, CI ve uzman incelemesi bekleniyor.

Aşama 103: Sağlık alanına 15 özgün soru eklendi. Sağlık 44/80, pilot banka 233 soru. Yapısal kontrol başarılı; CI ve uzman incelemesi bekleniyor.

Aşama 103.2: Sağlık alanına dört okuma metni (12 soru) ve iki cloze metni (10 soru) eklendi. Sağlık 66/80, pilot banka 255 soru. Yapısal kontrol başarılı; CI ve uzman incelemesi bekleniyor.

Aşama 103.3: Sağlık havuzu 80 özgün soruya, pilot banka 269 soruya ulaştı. YDS, Fen ve Sağlık tam uzunlukta. Dağılımlar resmi ÖSYM ile birebir değildir; yapısal kontrol başarılı, CI ve uzman incelemesi bekleniyor.

Aşama 104: Sosyal alanına 15 özgün soru eklendi (bir okuma metni dahil). Sosyal 44/80, pilot banka 284 soru. Yapısal kontrol başarılı; CI ve uzman incelemesi bekleniyor.

Aşama 104.2: Psikoloji, antropoloji, hukuk, coğrafya ve uluslararası ilişkiler alanlarında 5 özgün okuma metni (15 soru) ve psikoloji/coğrafya alanlarında 2 cloze metni (10 soru) eklendi. Sosyal 69/80, pilot banka 309/320. Tüm 309 soruda benzersiz soru kökü, beş farklı seçenek, geçerli cevap ve açıklama kontrolleri başarılı. Kaynak commit: fcc2212. CI, bağımsız uzman incelemesi ve güncel APK doğrulaması bekleniyor. Aşama 104.3 için 11 soru kaldı.

Aşama 104.3: Sosyal alanına 11 özgün açıklamalı soru eklendi. Dört alanın her biri 80 soruya, pilot banka 320/320 soruya ulaştı. Tüm 320 soruda benzersiz soru kökü, beş farklı seçenek, geçerli cevap ve açıklama kontrolleri başarılı. Kaynak commit: d142c91. Resmi ÖSYM dağılımıyla birebir eşdeğerlik iddiası yoktur; CI, bağımsız dil uzmanı incelemesi ve güncel APK doğrulaması bekleniyor. Sonraki aşama 105: akademik kelime ve bağlam zenginleştirmesi.

Aşama 105.1: Mevcut akademik paketlerdeki 20 terim (10 Sosyal, 10 Sağlık) için bağlam kaydı eklendi: İngilizce örnek, Türkçe çeviri, kalıp ve uygun yakın anlam. Yeni benzersiz kelime sayısı olarak raporlanmaz. Kaynak commit: b696140. CI, dilsel inceleme ve arayüz doğrulaması bekleniyor.

Aşama 105.2: 11 YDS ve 11 Fen terimine yeni bağlam kaydı eklendi (22 toplam; 105.1 ile 42 yeni kayıt). Önceden mevcut bağlamlar atlandı. İngilizce örnek, Türkçe çeviri, akademik kalıp ve uygun yakın anlam içerir. Kaynak commit: b96b96c. CI ve dilsel/arayüz incelemesi bekleniyor.

Aşama 105.3: Mevcut bağlam kayıtlarına 7 yeni karşıtlık ilişkisi eklendi; mevcut eş anlamlar ve karşıtlıklar korundu. Bazıları bağlamsal karşıtlıktır, mutlak sözlük antonimi değildir. Kaynak commit: 6182f85. CI ve dilsel inceleme bekleniyor; daha geniş eş anlam kapsamı sonraki içerik çalışmalarında geliştirilebilir.


Aşama 105.3 devamı: 19 mevcut bağlam kaydına yakın anlam veya açıklayıcı İngilizce karşılık eklendi; önceki kayıtlar korundu. Kaynak commit: 34889fc. README üst özeti V2 kapsamına göre güncellendi. CI ve bağımsız dilsel inceleme bekleniyor.

Aşama 105.4: vary, consistent, valid, precise, efficient, stable ve immune için 7 yeni kelime ailesi ve 28 türev kaydı eklendi. Her aile örnek, çeviri, kalıp ve morfoloji açıklaması içerir. Mevcut aileler korunarak tekrarlar atlandı. Kaynak commit: e26af54. CI ve arayüz doğrulaması bekleniyor.

Aşama 105.5: 16 özgün akademik kalıp için çift dilli bağlam kaydı eklendi. Tekrar ve kayıt biçimi kontrolleri başarılı. Bu kayıtların katalog ve alıştırma arayüzünde erişilebilirliği 105.6 entegrasyonunda doğrulanmalıdır. Kaynak commit: 81e3f27.

Aşama 105.6: 320 soru, alan başına 80 soru, 180 dakika, benzersiz seçenekler, yeni bağlamlar, kelime aileleri ve bağlam alıştırmaları için regresyon testleri eklendi. Kaynak commit: 362c58e. CI sonucu henüz görünmüyor; sözlük arayüzü ve cihaz doğrulaması tamamlanmadı.

Aşama 105.6 CI doğrulaması: learning engine 51822344546 ve smoke 51822344572 başarılı; fiziksel cihaz ve sözlük arayüzü doğrulaması bekliyor. Aşama 106.1: aynı sınav etiketindeki son 10 sonuç için ortalama, en iyi puan, son değişim ve grafik; 70/80/90 hedef karşılaştırması eklendi. Kaynak 6788afa, arayüz 77c569f, test 5d4c4bc. Yeni CI ve tarayıcı doğrulaması bekliyor. Farklı etiketler karıştırılmaz; aynı etiketli farklı zorluktaki denemeler eşdeğer kabul edilmemelidir.

Aşama 106.2: Tek alanlı pilot sınav sonuçlarından yanlış/boş kategorilerine göre en fazla 20 soruluk adaptif pratik önerisi eklendi. Alan izolasyonu ve paragraf/cloze gruplarının bölünmemesi için testler eklendi. Daha önce çözülmüş sorular tekrar gelebilir; karma veya alan etiketsiz sınavlarda öneri sunulmaz. Kaynak ee244a6, arayüz 3749f41, test fb7414c. CI ve tarayıcı doğrulaması bekliyor.

Aşama 106.3: yanlış/boş sorular hemen, doğru tekrarlar 1/3/7/14/30 gün sonra planlanır; hata seriyi sıfırlar. Eski yanlış kayıtları hazır kabul edilir. Yerel kayıt sınırı 500, oturum sınırı 80; tekrar soruları tekil olarak seçilir, paragraf grupları bu modda garanti edilmez. Kaynak ab5c748, arayüz 25ad697, test 09c996a. CI ve cihaz doğrulaması bekliyor.

Aşama 106.4: Son deneme, hedef puan, 15–240 dakika bütçe ve hazır tekrar sayısına göre günlük çalışma planı eklendi. Tekrarlar bütçenin en fazla yarısını kullanır; kalan süre kategori analizine dağıtılır. Geçmiş yoksa genel pratik önerilir. Hedef ve süre yerel saklanır. Tamamlanma takibi ve bildirim yoktur; CI/tarayıcı doğrulaması bekliyor. Kaynak 89c1498, arayüz 5adc37a, test d41c4b8.

Aşama 106.5: Sınav türü filtresi, son 10 aynı etiketli denemenin kategori grafikleri, soru sayısıyla ağırlıklandırılmış başarı ve ilk/son ölçüm farkı eklendi. Eksik kategori ölçümleri sıfır kabul edilmez. Kaynak fe3afa0, arayüz 2ae54b1, test 205e851. Yeni CI ve tarayıcı doğrulaması bekliyor; farklı zorluklar normalize edilmez.

Aşama 106.6: 106.1–106.5 learning engine (51823252063) ve smoke (51823252007) başarılı. Adaptif seçim → yanlış kayıt → günlük plan → doğru tekrar → sonraki gün hazır olma zinciri ve arayüz çağrıları için yeni entegrasyon testi eklendi (057af24). Yeni testin CI sonucu, APK ve gerçek tarayıcı/cihaz doğrulaması bekliyor. Aşama 107 görsel hafıza materyalleri sonraki geliştirme adımıdır.

Aşama 107.1: convene, defer, confine, dysuria, correlation için beş yeni sembol destekli hafıza hikâyesi eklendi. Mevcut üç kayıt tekrar eklenmedi. Kaynak eee3aff, test 82a3d7f. Bunlar emoji/sembol ve metin kayıtlarıdır, özel çizim değildir. CI ve katalog üzerinden erişim doğrulaması bekliyor.

Aşama 107.2: Beş kelime için özgün basit SVG çağrışım çizimleri Kelime Akademisi kartlarına eklendi. Çizimler ağ isteği gerektirmez; alternatif metin ve diğer kartlar için emoji yedeği bulunur. Kaynak 287693d, test 900558b. Tarayıcıda görünüm, CSP uyumluluğu, katalog erişimi ve CI henüz doğrulanmadı.

Aşama 107.3: Akıllı Sözlük kelime aileleri için açılır, mobil uyumlu zihin haritası; türevlerin katalogda mevcut anlamları, ek bilgisi ve doğrudan arama bağlantıları eklendi. Katalogda bulunmayan türevlerin anlamı uydurulmaz. Kaynak ed93531, kaynak kontrol testi 8a7982c. CI ve gerçek tarayıcı doğrulaması bekliyor.

Aşama 107.4: Görsel Hafıza Oyunu menüsü, en fazla 10 rastgele kelime, dönüşümlü sembol/hikâyeden kelime ve kelimeden sembol/hikâye seçimi, rastgele seçenekler, anlık cevap ve örnek cümle geri bildirimi eklendi. Puan oturum içidir; özel SVG eşleştirmesi ve kalıcı skor henüz yoktur. Kaynak a641840, kaynak kontrolü 6c4d63f. CI ve tarayıcı doğrulaması bekliyor.

Aşama 107.5: Görsel Hafıza Merkezi üzerinden oyun, Kelime Akademisi ve Akıllı Sözlük erişimi; tamamlanan son 100 oyunun cihazda saklanması, toplam soru/doğru oranı ve son 10 oyun geçmişi eklendi. Yarım kalan oyunlar kaydedilmez; cihazlar arası senkronizasyon yoktur. Kaynak da8df7b, kaynak kontrolü eb1488f. CI ve tarayıcı doğrulaması bekliyor.

Aşama 107.6: Önceki 107.5 test commitinde öğrenme motoru (51827233614), smoke (51827233671) ve Android debug APK (51827233744) başarılı. İzole DOM ile 10 soruluk oyun, seçenek kilitleme, sonuç kaydı, merkezde istatistik ve yarım kalan oyunun kaydedilmemesi için davranış testi e687d58 eklendi. Yeni test sonucu ve fiziksel cihaz doğrulaması bekliyor.

Aşama 108.1: Mevcut en-US/en-GB ve 0.6/0.85/1/1.2 hız tercihleri merkezi WordSpringAudioSettingsV2 API üzerinden Kelime Akademisi ve Akıllı Sözlük ile birleştirildi. Geçersiz ayarlar varsayılana döner; tarayıcıda uygun ses varsa seçilir. Android köprüsü korunur. Kaynak 2d6e2ff, 065919d, 44a5047; izole ses testi 383ec33. Gerçek aksan, cihaz sesi, diğer modüller ve CI doğrulaması bekliyor.

Aşama 108.2: Dinleme Akademisi ve Dikte 2.0 merkezi ses API'sine bağlandı. Global aksan ve başlangıç hızı korunur; alıştırma içi geçici hız 0.6/0.85/1/1.2 seçilebilir. Soru geçişlerinde ses iptal edilir. Kaynak 83327e7, 549644b, f0ed9d0; test 1959202. Gerçek ses ve CI doğrulaması bekliyor.

Aşama 108.3: Speaking Coach merkezi aksan ve seslendirme tercihlerini kullanır; eski mikrofon oturumlarının gecikmiş olaylarına karşı koruma ve örnek cümleyle kelime sırasına duyarlı metin eşleşmesi eklendi. Fonetik telaffuz puanı değildir; yazılı cevap da değerlendirilebilir. Kaynak 49f526a, test 1613dc8. CI, mikrofon izinleri ve gerçek cihaz doğrulaması bekliyor.

Aşama 108.4: Merkezi ses API'sinde iptal, eski ses olaylarının yok sayılması, boş metin kontrolü ve Türkçe hata açıklamaları; Speaking Coach'ta çift mikrofon başlatma koruması, menüden ayrılınca ve sayfa gizlenince durdurma eklendi. Kaynak e708747, 4e8312d; test fe0a2ff. CI ve gerçek cihaz izin/yaşam döngüsü doğrulaması bekliyor.

Aşama 108.5: Android JavaScript ses köprüsünde gecikmiş TTS başlatma iptali, hız/dil doğrulaması, native çağrı hatası ve konuşma tanıma oturumu kurtarma eklendi. Native köprü simülasyon testi b8f4602, kaynak 9252407. Android Java katmanı değiştirilmedi; çevrimdışı ses, gerçek mikrofon izinleri ve CI doğrulaması bekliyor.

### Aşama 108.6 ve 109.1 — CI onayı ve Android debug APK

Commit `0aee042` üzerinde [V2 testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51864666530), [smoke testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51864666565) ve [Android debug derlemesi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51864666526) başarılı. [Debug APK ZIP](https://github.com/cavusogluercument/wordspring-english/actions/runs/51864666526/artifacts/17878797548) (4.20 MB arşiv, 25 Mart 2027 son kullanma). Test cihazında ZIP'i açıp APK'yı kurun; yalnızca güvenilir kaynaktan kurulum izni verin. Fiziksel cihaz kabul listesi: ilk açılış, kelime kartı, sözlük, sınav, US/GB TTS, dört hız, dikte, mikrofon izin reddi/kabulü, arka plana geçiş, uçak modu, yeniden açılışta ilerleme. Her madde cihaz/Android sürümü ve PASS/FAIL ile kaydedilmeli. Bunlar henüz cihazda doğrulanmadı. Debug APK Google Play üretim paketi değildir.

### 109A — Sıralı YDS/YÖKDİL eğitim yol haritası
109A.1: `learning-roadmap-v2.js` 12 haftalık ortak müfredat, dört sınav rotası, günlük kelime/tekrar/okuma görevleri ve %80 başarı eşiğine göre sıradaki hafta seçimini sağlar. YDS'ye özgü diyalog/yakın anlam diğer rotalardan çıkarılır. Kaynak 132daea, test 1b94600. Bu aşama veri ve motor katmanıdır; arayüz, seviye tespit, kalıcı ilerleme, konu içeriği eşleştirmesi ve sınav tarihine göre takvim sonraki aşamalardır. CI bekleniyor.

109A.2: `learning-placement-v2.js` 20 özgün tanılayıcı soru (5 gramer, 5 kelime, 5 çeviri, 5 okuma), beceri puanları, açıklamalı cevaplar ve en erken eksik haftaya göre başlangıç önerisi sağlar. Tam doğruysa 8. hafta önerilir; eksik cevaplarda öneri verilmez. Ortak pilot testtir, resmi ÖSYM/CEFR ölçümü değildir ve otomatik konu muafiyeti sağlamaz. Kaynak 9891630, test 33e72a8. Arayüz ve CI doğrulaması bekleniyor.

109A.3: Sınav Çalışma Merkezi menüsü, 80 soru üzerinden doğru × 1,25 puan hesabı, hedef doğru sayısı, tarih/süre/rota ile 12 modülün takvime dağıtımı ve mevcut Pomodoro paneli kısayolu eklendi. Sınav günü çalışma süresine dahil edilmez. Kısa takvimler yoğunlaştırılır. PWA önbelleği güncellendi. Kaynak 2a53460, ef3c24d; index 2f07b59, cache 4ffe286. Seviye tespit ekranı, takvim kalıcı kaydı ve görev takibi henüz bağlı değil; CI ve cihaz doğrulaması bekliyor.

### Focus Studio — Motivasyon kütüphanesi
16 kayıt: 12 özgün çift dilli mesaj ve 4 kaynak bağlantılı tarihî söz (Erbakan 1, Atatürk 2, Mehmet Âkif 1). Erbakan kaydı ikincil atıf olarak etiketlenir; birincil kayıt doğrulanmamıştır. Pomodoro günlük söz, yeni söz ve kaynak bağlantısı sunar. İngilizce çeviriler WordSpring çevirisidir. Hedef 300 kayıt; favoriler, odak sesleri, CI ve cihaz doğrulaması bekleniyor. Kaynak 2452189, arayüz d9ee4bc.

### Focus Studio — Odak sesleri
Web Audio ile yerel üretilen White, yaklaşık Pink, Brown, yağmur ve dalga benzeri sesler; sessiz mod, ses seviyesi, ön dinleme ve yerel tercihler eklendi. Odak başlatma/duraklatma/atlama/sıfırlama/bitiş ile ses yaşam döngüsü bağlandı. Sesler gerçek doğa kaydı değildir; Lo-Fi, arka planda ekran kapalı oynatma ve gerçek cihaz ses doğrulaması bekliyor. Kaynak 19262ae, Pomodoro 34291cf. PWA cache güncellendi; CI bekleniyor.

Focus Studio genişletme: orman/şömine benzeri prosedürel sesler ve özgün 8 saniyelik döngüsel Lo-Fi tarzı melodi; 25/5, 50/10, 90/20 hazır süre seçenekleri. Aktif/duraklatılmış sayaçta preset değişimi engellenir. Kaynak 37d620e, UI 1d92e24. Mevcut örnek üretim testi yeni modları da kapsar; CI ve gerçek ses kalitesi doğrulaması bekleniyor. Ses karıştırıcısı henüz yoktur.

Focus Studio mixer: en fazla üç eşzamanlı ses katmanı, ayrı katman seviyesi, ana ses seviyesi, yerel karışım tercihi ve sayaç yaşam döngüsüyle durdurma. Kaynak ea2d694, arayüz 54cec99. Hazır karışım favorileri, tam ekran ve gerçek cihaz/CI doğrulaması henüz tamamlanmadı.

Focus Studio immersive mode: CSS tabanlı tam ekran paneli, Escape ile çıkış, üç hazır ses karışımı (derin odak, gece, doğa), bir yerel favori karışım kaydetme/yükleme. Kaynak e268b16. Sistem seviyesinde tam ekran değildir; erişilebilirlik, CI ve Android cihaz doğrulaması bekleniyor. Motivasyon kişiselleştirme ve çalışma istatistikleri sonraki aşamalardır.

Motivasyon kişiselleştirme: kişi filtresi, Türkçe/İngilizce gösterim, yerel favoriler, favori görünümü ve cihaz TTS ile sesli okuma. Kaynak 59fb706. Seslendirme cihazın dil desteğine bağlıdır; UI/CI doğrulaması bekleniyor. Arşiv 16 kayıt, 300 hedefi henüz tamamlanmadı.

Focus Studio istatistikleri: tamamlanan odak oturumlarının yerel kaydı (son 5000), bugün/7/30 gün/toplam dakika, seri, günlük hedef ve tamamlanma saati dağılımı. Kaynak 0f1e804, Pomodoro 957738f. Tamamlanan planlı süre ölçülür; gerçek dikkat veya verimlilik ölçülmez. Yarım oturumlar ve eski geçmiş dahil değildir. Grafik, sınav geri sayımı, rozetler ve CI/cihaz doğrulaması bekliyor.

Focus Studio: son 7 günlük gerçek oturum verilerinden yatay çubuk grafik, dört koşullu başarı rozeti ve yerel sınav tarihi geri sayımı eklendi (fac206a). Rozetler güncel istatistikten hesaplanır, kalıcı ödül geçmişi değildir. Sınav tarihi elle seçilir; çalışma merkeziyle ortak tarih senkronizasyonu ve CI/Android doğrulaması bekliyor.

Focus Studio / sınav çalışma merkezi: ortak yerel sınav tarihi ve günlük hedef köprüsü, merkezde bugün/seri özeti, ayar değişikliği olayları ve mobil panel kaydırma desteği (8ef63d2, bf7593c). Takvim hedefi 240 dk ile sınırlı, Focus Studio 480 dk destekler; özet oturum bitişinde canlı güncellenmez, ekran yeniden açıldığında veya ayar değiştiğinde yenilenir. CI ve cihaz doğrulaması bekliyor.

### 109A.4 — Günlük çalışma koçu
5 günlük görev, 15–240 dk dağılımı, manuel zayıf alan önceliği, yerel tamamlanma kaydı, görev başına 10 koç XP, 100 XP/seviye, gün başına tek ödül. Kaynak 29478c7, UI 12069f6. Görevler manuel işaretlenir; otomatik seviye/deneme analizi, gerçek çalışma doğrulaması ve mevcut genel XP sistemiyle birleşim henüz yok. CI bekleniyor.

Menü sadeleştirme: telaffuz modülleri ortak başlıkta, görsel hafıza Kelime Akademisi içinde, altı sınav/planlama girişi YDS/YÖKDİL Sınav Merkezi altında (b8e86d4). Alt ekranlar ve ayrı yerel veri kayıtları korunuyor; işlevsel veri birleşimi ve mobil/CI doğrulaması bekliyor.

Profil ve İlerleme: progress/backup/Performans 2.0 ortak menü grubu (f81e06b); performans ekranında kelime XP/seviye/rozetleri, Focus Studio süreleri ve ana eğitim özeti (8a8ca24). Ayrı veri kaynakları toplanmaz, tek XP altyapısına geçilmedi. Yedekleme kapsamı değişmedi. CI ve cihaz testi bekliyor.

Altı ana menü: Ana Sayfa, Eğitim Merkezi, Kelime Akademisi, YDS/YÖKDİL Sınav Merkezi, Focus Studio, Profil ve İlerleme (51d7d2f). Mevcut düğmeler taşınır, bilinmeyenler Eğitim Merkezi altında korunur. Mobil hızlı erişim sınavlara yönelir. Alt modüller ve kayıtlar silinmedi; tarayıcı/Android doğrulaması bekliyor.

Performans: Pomodoro 1 saniye kontrol, görünmeyen panelde istatistik hesaplaması atlanır; oturum bitiminde senkronizasyon (d1d6eac), tek geçişli günlük toplamlar (93ada07). Kelime akademisi, sözlük ve testlerde kaynak referanslarına göre ortak katalog ve ilk kullanımda oluşturma (eb8b1b4, 1104f0e, 6c76814, 3cd99ea). Kaynak JS dosyaları hâlâ başlangıçta yüklenir; hız/bellek ölçümü ve CI bekliyor.
