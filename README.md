# WordSpring English

Türkçe arayüzlü, mobil uyumlu İngilizce öğrenme ve YDS / YÖKDİL hazırlık uygulaması.

**Sürüm: v0.97 — Verified 4K Vocabulary Expansion**

**Katkı ve veri incelemesi:** [Katkı rehberi](CONTRIBUTING.md) · [Veri kaynağı ve inceleme durumu](docs/DATA_PROVENANCE.md). Mevcut eğitim verilerinin kullanım izinleri kayıt bazında bağımsız olarak doğrulanmamıştır.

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
| YDS / YÖKDİL | 200 merkezi özgün soru, ek akademi alıştırmaları |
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
git clone https://github.com/cavusogluercument/wordspring-english.git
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

[Modül tasarım önizlemesi](docs/screenshots/module-overview.svg) — vektörel önizleme, gerçek tarayıcı ekran görüntüsü değildir. Güncel modüllerin gerçek ekran görüntüleri henüz eklenmedi.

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

## Kalan geliştirme yol haritası — Aşama 104.2–108

| Deneme | Özgün pilot soru sayısı |
| --- | ---: |
| YDS | 80/80 |
| YÖKDİL Fen | 80/80 |
| YÖKDİL Sağlık | 80/80 |
| YÖKDİL Sosyal | 44/80 |
| Toplam | 284/320 (%88,75) |

Aşama 104 sonrasında kalan soru sayısı 36'dır. Bu sayılar önceki içerik ilerleme kaydına dayanır; bu README güncellemesinde soru bankası yeniden test edilmemiştir.

- [ ] **104.2:** Psikoloji, antropoloji, hukuk, coğrafya ve uluslararası ilişkiler için özgün akademik okuma metinleri ve Cloze Test soruları.
- [ ] **104.3:** Sosyal bilimler havuzunu 80 soruya, pilot bankayı 320 soruya tamamla; Türkçe açıklamalar, seçenek bütünlüğü ve tekrar kontrolü.
- [ ] **105:** Akademik kelime bankasını eş anlamlar, örnek cümleler, kelime aileleri ve akademik kalıplarla genişlet.
- [ ] **106:** Soru tipi ve konu bazlı performans analizi, kişiselleştirilmiş çalışma önerileri.
- [ ] **107:** Görsel hafıza materyalleri, kelime kartları ve aralıklı tekrar entegrasyonu.
- [ ] **108:** Ses modülleri, hata kontrolleri, otomatik testler, mobil uyumluluk, APK derlemesi ve Google Play yayın hazırlıkları.

**Sürüm kabul ölçütleri:** İçeriklerin bağımsız uzman incelemesi, başarılı CI sonuçları, tarayıcı ve cihaz testleri, doğrulanmış APK ve yayın gereksinimlerinin kontrolü. Google Play yayını ayrıca hesap ve yayın onayı gerektirir.

**Durum:** Bu güncelleme yalnızca dokümantasyon değişikliğidir. Yeni soru, özellik, test sonucu veya APK teslimi olarak değerlendirilmemelidir. Önceki içerik durumunu belgeleyen commit: `8d4a858`.
