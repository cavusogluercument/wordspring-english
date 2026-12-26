# WordSpring English 2.0 — beta sürüm notları

**Durum:** `feature/wordspring-v2` geliştirme dalında beta. Kararlı sürüm ve Play yayını yapılmadı. Bu notlar 26 Aralık 2026 tarihli doğrulamayı temel alır.

## Özellikler

- Kelime Akademisi, akıllı sözlük, tekrar, koleksiyonlar, akademik bağlam ve kelime aileleri.
- YDS, YÖKDİL Fen, Sağlık ve Sosyal için 80'er özgün pilot soru; toplam 320. Resmî sınav sorusu veya uzman onaylı soru bankası değildir.
- Okuma, gramer, dikte, süreli deneme, çalışma planı, performans panelleri ve Focus Studio.
- Android için yerel seslendirme ve konuşma tanıma bağlantısı; çevrimdışı önbelleği olan web sürümü.

## Doğrulanan paketler

| Çıktı | Doğrulama |
| --- | --- |
| [Debug APK](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296564/artifacts/17887152768) | Android iş akışı başarılı; `com.wordspring.english`, sürüm `2.0.0` (`20000`), minSdk 23, targetSdk 35 |
| [İmzasız AAB](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296564/artifacts/17887232342) | Release bundle derlendi; Play'e yüklemeye hazır imzalı paket değildir |
| [Masaüstü ve mobil ekran görüntüleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296601/artifacts/17887376570) | Görsel modül denetimi başarılı; tasarım ve mağaza görselleri insan gözüyle incelenmeli |

[Görsel denetim](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296601), [Android entegrasyon ve paketleme](https://github.com/cavusogluercument/wordspring-english/actions/runs/51884296564), [öğrenme motoru](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640415) ve [smoke testleri](https://github.com/cavusogluercument/wordspring-english/actions/runs/51883640512) geçti. APK, son mobil kaynak değişikliklerini içeren `86307db` commitinden üretildi. Sonraki commitler yalnızca belge ve imzalama betiğini değiştirdi.

## Yayından önce

- [x] Otomatik smoke, öğrenme motoru, entegrasyon ve görsel modül testleri
- [x] Güncel debug APK ve imzasız release AAB derlemesi
- [ ] Fiziksel Android cihazında ilk açılış, ses, mikrofon izinleri, çevrimdışı kullanım ve veri kalıcılığı
- [ ] Mağaza görsellerinin gözle kontrolü
- [ ] Mevcut Play upload anahtarıyla imzalı AAB üretimi ve iç test
- [ ] Bağımsız dilsel içerik incelemesi ve kararlı sürüm kararı

İmzalama adımları [README](README.md#play-yükleme-paketi-imzalama) dosyasındadır. Anahtarı veya parolaları depoya yüklemeyin. Debug APK sadece test içindir; imzalı AAB ve cihaz doğrulaması henüz yapılmadı.

## Önceki beta paketleri

25 Aralık 2026 öncesi paketler ve aşama kayıtları [gelişim notlarında](docs/DEVELOPMENT_HISTORY.md) korunur; güncel test için yukarıdaki APK'yı kullanın.
