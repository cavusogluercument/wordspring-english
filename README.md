# WordSpring

Türkçe arayüzlü, mobil uyumlu İngilizce öğrenme uygulaması. Kelime öğrenimini grammar, reading, listening, writing ve speaking becerileriyle bir araya getiren modüler bir çalışma alanı.

## Çalıştırma
1. Depoyu klonlayın veya ZIP olarak indirin.
2. `index.html` dosyasını güncel bir tarayıcıda açın.
3. Kelime dersi JSON dosyasını yüklemek için dosyayı bir statik web sunucusu üzerinden açmanız önerilir; örneğin `python -m http.server 8000`.

## Mevcut çalışan özellikler
- Ana panel ve modül navigasyonu.
- Altı kitap / 30 ünite gezinme iskeleti.
- Book 1 Unit 1 için 10 kelimelik kaynaklı ders: Türkçe karşılık, İngilizce tanım, örnek cümle, kullanım ipucu ve tarayıcı telaffuzu.
- Kelimeyi öğrendim olarak işaretleme ve kişisel not saklama.
- Book 1 Unit 1 kelimelerinden 10 soruluk Türkçe anlam testi ve puan kaydı.
- Grammar modülünde sekiz temel konu özeti.
- Reading modülünde özgün metin ve açıklamalı çoktan seçmeli sorular.
- Listening / Writing / Speaking için çalışma görevleri.
- Kelime defteri, tekrar havuzu, kişisel çalışma hedefi ve ilerleme göstergeleri.

## İçerik kapsamı ve sınırlamalar
Bu depo bir MVP'dir. Şu an yalnızca Book 1 Unit 1'in kelime verisi ayrıntılı olarak eklenmiştir. Diğer üniteler, altı kitabın tüm kelimeleri, kapsamlı özgün okuma/dinleme içerikleri, seviye bazlı tam grammar müfredatı, gerçek konuşma değerlendirmesi, kullanıcı hesabı ve bulut senkronizasyonu henüz tamamlanmamıştır. Modül menüsünde görünmeleri bu içeriklerin tamamlandığı anlamına gelmez.

## Veri ve gizlilik
Öğrenme işaretleri, notlar ve hedefler tarayıcının `localStorage` alanında saklanır; sunucuya gönderilmez. Tarayıcı verileri temizlenirse yerel kayıtlar kaybolabilir.

## GitHub Pages
`.github/workflows/pages.yml` statik siteyi GitHub Actions ile yayımlamak için kullanılır. Repository Settings → Pages bölümünde Source olarak **GitHub Actions** seçilmelidir. Dağıtımın başarılı olduğunu Actions sekmesinden doğrulayın.

## Ekran görüntüleri
`docs/screenshots/module-overview.svg` modül arayüzünün vektörel tasarım önizlemesidir; tüm sayfaların tarayıcıdan alınmış gerçek ekran görüntüsü değildir.

## Telif
Telif hakkı korunan kitap PDF'leri veya ses dosyaları depoya eklenmez. Yalnızca uygun kullanım hakkına sahip veya özgün hazırlanmış içerikler yayımlanmalıdır.
