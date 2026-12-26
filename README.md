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
| Mobil | Tek alt gezinme çubuğu, dokunma hedefleri ve güvenli ekran alanı |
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

Mevcut **Play upload keystore** dosyanızı güvenli bir yerde tutun. [Güncel Android çalıştırmasından](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296564) `wordspring-android-unsigned-release-bundle` arşivini indirip içindeki AAB dosyasını çıkarın. JDK 21 ve `jarsigner` bulunan bilgisayarda:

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
- [x] Güncel masaüstü ve mobil ekran görüntüleri ([görsel test paketi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296601/artifacts/17887376570)); mağaza görselleri ayrıca incelenmeli
- [ ] İmzalı AAB ve kararlı v2.0.0 sürümü

## V2 testleri

```bash
node tests/learning-engine-v2.cjs
node tests/learning-quiz-v2.cjs
node tests/smoke.cjs
```

26 Aralık 2026 doğrulaması: [görsel modül denetimi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296601), [Android derlemesi ve entegrasyon testi](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296564), [öğrenme motoru](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640415) ve [smoke testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640512) başarılıdır. Yeni kod commitleri için sonuçları Actions sekmesinden yeniden kontrol edin. V2 ilerleme kayıtları ayrı localStorage anahtarlarında tutulur; eski yedekleme modülü bunların tamamını kapsamayabilir. PWA ilk çevrimiçi yükleme ve HTTPS gerektirir; seslendirme cihaz desteğine bağlıdır.

## Web sürümünü yerelde çalıştırma

```bash
git clone -b feature/wordspring-v2 https://github.com/cavusogluercument/wordspring-english.git
cd wordspring-english
python -m http.server 8000
```

Tarayıcıda [http://localhost:8000](http://localhost:8000) adresini açın. Web sürümü için npm paketi gerekmez.

## Gizlilik ve sınırlar

İlerleme ve sınav kayıtları tarayıcının yerel depolamasında tutulur; tarayıcı verileri silinirse kaybolabilir. Yedekleme ana ilerleme verilerini dışa aktarır, ayrı modüllerin tüm kayıtlarını kapsamayabilir. Hesap veya bulut eşitleme bulunmaz. Pilot sınav soruları özgündür ve resmî ÖSYM sorusu değildir; içerik ve çeviriler bağımsız dil incelemesi gerektirir. Cihazdaki ses ve mikrofon özellikleri platform desteğine bağlıdır.

## Proje geçmişi

Ayrıntılı modül açıklamaları, eski sürüm notları ve aşama kayıtları [gelişim notlarında](docs/DEVELOPMENT_HISTORY.md) korunur. [Sürüm notları](RELEASE_NOTES_V2.md) ayrı tutulur.
