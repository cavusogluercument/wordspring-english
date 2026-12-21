# WordSpring

WordSpring, Türkçe arayüzlü bir İngilizce öğrenme platformu prototipidir.

## Şu an çalışanlar
- Mobil uyumlu tek sayfalı arayüz
- Kelime defteri ve arama
- İngilizce telaffuz (tarayıcı Speech Synthesis)
- Flashcard / aktif hatırlama pratiği
- Öğrenildi işaretleme ve tarayıcıda ilerleme saklama (localStorage)
- Altı kitap için öğrenme alanı iskeleti

## İçerik durumu
Bu ilk GitHub sürümünde 30 örnek hedef kelime bulunur. Altı kitabın tüm hedef kelimeleri, ünite metinleri, okuma parçaları ve sınavları henüz aktarılmamıştır. Bunlar kaynak PDF'ler doğrulanarak aşamalı eklenecektir.

## Ses dosyaları
Volume 5 ve Volume 6 için kullanıcı tarafından sağlanan ZIP arşivleri çalışma alanında incelendi. Kaynak ses kayıtları telif ve depo boyutu nedeniyle bu herkese açık depoya eklenmedi. Ses modülü için lisans/dağıtım izni netleştikten sonra entegrasyon yapılabilir.

## Yerel çalıştırma
`index.html` dosyasını güncel bir tarayıcıda açın. Harici sunucu gerekmez.

## GitHub Pages
Workflow, `main` dalına her push yapıldığında statik siteyi yayınlamayı dener. İlk yayın için GitHub'da **Settings → Pages → Build and deployment → Source → GitHub Actions** seçilmelidir.

## Telif
Kitapların PDF kopyaları veya izinsiz dağıtılabilecek ses kayıtları bu depoya eklenmez. Yalnızca özgün uygulama kodu ve yayınlama hakkı bulunan eğitim materyalleri yayımlanır.
