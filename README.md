# WordSpring

Türkçe arayüzlü, mobil uyumlu İngilizce öğrenme uygulaması. Hedef; kelime öğrenimini grammar, reading, listening, writing ve speaking becerileriyle bir araya getiren modüler bir öğrenme alanı oluşturmaktır.

## Çalıştırma
- Depoyu klonlayın veya ZIP olarak indirin.
- `index.html` dosyasını güncel bir tarayıcıda açın.
- Temel arayüz ve yerel ilerleme takibi için derleme adımı gerekmez.

## Modüller
- **Genel bakış:** çalışma panosu ve modül navigasyonu.
- **Kitaplar / üniteler:** altı kitap ve ünite gezinme iskeleti.
- **Kelime çalışma:** kelime kartı, tarayıcı seslendirmesi, kişisel anlam/not ve öğrenildi işaretleme.
- **Pratik merkezi:** flashcard, yazım, dinleme ve çoktan seçmeli pratik girişleri.
- **Grammar, Reading, Listening, Writing, Speaking:** modül giriş ekranları ve öğrenme hedefleri. Ayrıntılı konu içerikleri ve kapsamlı alıştırma bankaları geliştirme aşamasındadır.
- **Tekrar sistemi, kelime defteri, çalışma planı ve ilerleme:** yerel kullanıcı takibi.

## Veri ve gizlilik
İlerleme ve notlar tarayıcının `localStorage` alanında saklanır. Sunucuya gönderilmez. Tarayıcı verileri silinirse bu bilgiler de silinebilir.

## GitHub Pages
`.github/workflows/pages.yml` GitHub Actions ile statik site dağıtımı yapar. Repository Settings → Pages bölümünde Source değerini **GitHub Actions** olarak seçin. Ardından Actions sekmesinden dağıtım sonucunu kontrol edin.

## İçerik ve telif
Telif hakkı korunan kitap PDF'leri veya ses dosyaları depoya eklenmez. Kelime verisi ve eğitim materyalleri yalnızca uygun kullanım hakkı bulunan kaynaklardan veya özgün hazırlanmış içeriklerden eklenmelidir.

## Durum
Bu sürüm bir MVP / arayüz prototipidir; tüm kitapların tam kelime listeleri, kitap açıklamaları, özgün okuma-dinleme materyalleri, ayrıntılı grammar müfredatı ve kapsamlı değerlendirme sistemi henüz tamamlanmamıştır.

## Module overview

![WordSpring module overview](docs/screenshots/module-overview.svg)

The SVG is a visual overview of the module layout, not a browser-captured screenshot. Individual module captures can be added under `docs/screenshots/` as PNG files.
