# WordSpring English 2.0 — Beta release candidate

## Features
- Vocabulary academy, spaced repetition, quizzes, dictionary, personal collections, academic context and word families.
- Reading, grammar, dictation, study planner, performance analytics and timed exams.
- Android native speech synthesis and recognition, unit playback controls, bilingual personal collection playback.
- PWA offline cache and Android debug build workflow.
- 26 original mixed exam questions; four curated academic vocabulary packs.

## Verification
- Smoke and learning-engine tests passed at 9ea06df.
- Browser visual audit passed at 025d37f: [screenshots](https://github.com/cavusogluercument/wordspring-english/actions/runs/51796046660/artifacts/17852608346).
- Android Java syntax fix at 37182b8: [build verification](https://github.com/cavusogluercument/wordspring-english/actions/runs/51796217005). Check conclusion before installing.

## Release acceptance checklist
- [x] Automated smoke and learning engine tests
- [x] Browser visual audit
- [x] Final Android build confirmation
- [ ] Physical device audio, recognition, Turkish voice and offline checks
- [ ] Signed production release and store publication
- [ ] 6000-word target and full 80-question exam bank

This is a beta candidate on feature/wordspring-v2, not a stable release. Main remains unchanged. Debug APKs are for testing only.

Verified Android debug APK (37182b8): https://github.com/cavusogluercument/wordspring-english/actions/runs/51796217005/artifacts/17851554606
Gradle build and artifact upload passed; physical device validation remains pending.


### 25 Aralık 2026 – Güncel Android beta
- [APK arşivi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51803157247/artifacts/17855886131) — 4.085.526 bayt, derleme 51803157247 başarılı.
- Kaynak commit: a1736ab; 80 karma soru, 27 gramer sorusu, 9 okuma metni, 36 kelime ailesi, 36 hafıza hikâyesi ve 326 benzersiz akademik kelime/kalıp.
- Arşiv son erişim tarihi: 25 Mart 2027 (GitHub saklama süresine bağlı).
- Fiziksel cihaz ses, mikrofon ve çevrimdışı testleri ile üretim imzası bekliyor.
