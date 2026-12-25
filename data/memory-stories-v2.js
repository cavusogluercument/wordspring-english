(function(root){
"use strict";
const rows=[
["mitigate","hafifletmek","A barrier mitigates the impact of waves.","Bir bariyer dalgaların etkisini hafifletir.","Bir dalgakıranın büyük dalgaları küçülttüğünü hayal et.","alleviate, lessen","aggravate","mitigate the risk","🌊"],
["acquire","edinmek","Students acquire skills through practice.","Öğrenciler pratik yoluyla beceri edinir.","Boş bir alet çantasına her gün yeni bir alet koyduğunu düşün.","obtain, gain","lose","acquire knowledge","🧰"],
["enhance","geliştirmek","The filter enhances image quality.","Filtre görüntü kalitesini artırır.","Bulanık bir fotoğrafın netleştiğini düşün.","improve, boost","impair","enhance performance","🔍"],
["assess","değerlendirmek","Clinicians assess the severity of symptoms.","Klinisyenler belirtilerin şiddetini değerlendirir.","Bir doktorun bulguları kontrol listesinde değerlendirdiğini düşün.","evaluate, appraise","","assess the risk","📋"],
["facilitate","kolaylaştırmak","A ramp facilitates access to the building.","Rampa binaya erişimi kolaylaştırır.","Merdivenin yanına bir rampa eklendiğini hayal et.","ease, assist","hinder","facilitate learning","♿"],
["obtain","elde etmek","Researchers obtained consent from participants.","Araştırmacılar katılımcılardan onam aldı.","Bir araştırmacının imzalı onam formunu teslim aldığını düşün.","acquire, secure","","obtain evidence","📄"],
["maintain","sürdürmek","The device maintains a constant temperature.","Cihaz sabit sıcaklığı korur.","Bir termostatın sıcaklığı sabit tuttuğunu düşün.","preserve, sustain","","maintain stability","🌡️"],
["reveal","ortaya çıkarmak","The scan revealed a hidden defect.","Tarama gizli bir kusuru ortaya çıkardı.","Bir tarayıcının görünmeyen çatlağı gösterdiğini hayal et.","disclose, uncover","conceal","reveal a pattern","🔦"],
["decline","azalmak","The incidence declined over time.","İnsidans zamanla azaldı.","Aşağı doğru eğimli bir grafik düşün.","decrease, diminish","increase","decline sharply","📉"],
["require","gerektirmek","The procedure requires careful preparation.","İşlem dikkatli hazırlık gerektirir.","Bir deneyin başlaması için gerekli araçların tamamlanmasını düşün.","necessitate, need","","require attention","🧪"],
["inevitable","kaçınılmaz","Some uncertainty is inevitable.","Bir miktar belirsizlik kaçınılmazdır.","Güneşin batmasını engelleyemediğini düşün.","unavoidable","avoidable","inevitable consequence","🌇"],
["substantial","kayda değer","The treatment led to a substantial improvement.","Tedavi kayda değer bir iyileşme sağladı.","Küçük bir fidenin büyük bir ağaca dönüştüğünü düşün.","considerable, significant","negligible","substantial evidence","🌳"],
...[
  [
    "alleviate",
    "hafifletmek",
    "Rest may alleviate discomfort.",
    "Dinlenme rahatsızlığı hafifletebilir.",
    "Omzundaki ağır çantayı yere bıraktığını düşün.",
    "ease, relieve",
    "aggravate",
    "alleviate symptoms",
    "🎒"
  ],
  [
    "bolster",
    "güçlendirmek",
    "Evidence can bolster an argument.",
    "Kanıt bir savı güçlendirebilir.",
    "Eğilen bir ağaca destek direği koyduğunu düşün.",
    "strengthen, support",
    "undermine",
    "bolster confidence",
    "🪵"
  ],
  [
    "deter",
    "caydırmak",
    "Warning signs may deter trespassing.",
    "Uyarı levhaları izinsiz girişi caydırabilir.",
    "Kapıdaki uyarıyı görüp geri dönen birini düşün.",
    "discourage",
    "encourage",
    "deter crime",
    "🚧"
  ],
  [
    "scrutinize",
    "titizlikle incelemek",
    "Scientists scrutinize the results.",
    "Bilim insanları sonuçları titizlikle inceler.",
    "Bir büyüteçle belgedeki her harfi kontrol ettiğini düşün.",
    "examine, inspect",
    "",
    "scrutinize evidence",
    "🔎"
  ],
  [
    "undermine",
    "zayıflatmak",
    "Repeated errors undermine confidence.",
    "Tekrarlanan hatalar güveni zayıflatır.",
    "Bir kum kalesinin temelinden kum çekildiğini düşün.",
    "weaken, erode",
    "strengthen",
    "undermine trust",
    "🏰"
  ],
  [
    "ambiguous",
    "belirsiz",
    "The instruction was ambiguous.",
    "Talimat belirsizdi.",
    "İki farklı yönü gösteren tek bir tabela düşün.",
    "unclear, equivocal",
    "unambiguous",
    "ambiguous wording",
    "↔️"
  ],
  [
    "attenuation",
    "zayıflama",
    "Signal attenuation increases with distance.",
    "Sinyal zayıflaması mesafeyle artar.",
    "Uzaklaştıkça sesi azalan bir hoparlör düşün.",
    "",
    "",
    "signal attenuation",
    "🔉"
  ],
  [
    "buoyancy",
    "kaldırma etkisi",
    "Buoyancy helps a boat float.",
    "Kaldırma etkisi teknenin yüzmesine yardım eder.",
    "Suya bastırdığın topun yeniden yüzeye çıktığını düşün.",
    "",
    "",
    "positive buoyancy",
    "🛟"
  ],
  [
    "conductivity",
    "iletkenlik",
    "Copper has high electrical conductivity.",
    "Bakırın elektriksel iletkenliği yüksektir.",
    "Bakır kablonun bir lambayı yakmasını düşün.",
    "",
    "",
    "electrical conductivity",
    "💡"
  ],
  [
    "friction",
    "sürtünme",
    "Friction slows the moving object.",
    "Sürtünme hareket eden cismi yavaşlatır.",
    "Halı üzerinde kayan bir kutunun durduğunu düşün.",
    "",
    "",
    "reduce friction",
    "📦"
  ],
  [
    "equilibrium",
    "denge",
    "The system reaches equilibrium.",
    "Sistem dengeye ulaşır.",
    "İki kefesi aynı yükseklikte duran terazi düşün.",
    "balance",
    "imbalance",
    "thermal equilibrium",
    "⚖️"
  ],
  [
    "inertia",
    "eylemsizlik",
    "Inertia resists changes in motion.",
    "Eylemsizlik hareket değişimine karşı koyar.",
    "Otobüs aniden durduğunda öne doğru hareket ettiğini düşün.",
    "",
    "",
    "moment of inertia",
    "🚌"
  ],
  [
    "dyspnea",
    "nefes darlığı",
    "The patient reported dyspnea.",
    "Hasta nefes darlığı bildirdi.",
    "Nefes almakta zorlanan birinin bunu doktora anlattığını düşün.",
    "breathlessness",
    "",
    "exertional dyspnea",
    "🫁"
  ],
  [
    "jaundice",
    "sarılık",
    "Jaundice can cause yellow discoloration of the sclera.",
    "Sarılık sklerada sarı renk değişikliğine neden olabilir.",
    "Göz akında sarı renk fark eden bir hekimi düşün.",
    "",
    "",
    "neonatal jaundice",
    "🟡"
  ],
  [
    "dysphagia",
    "yutma güçlüğü",
    "Dysphagia requires evaluation.",
    "Yutma güçlüğü değerlendirme gerektirir.",
    "Yiyeceği yutmakta zorlandığını anlatan bir hastayı düşün.",
    "",
    "",
    "progressive dysphagia",
    "🥛"
  ],
  [
    "auscultation",
    "oskültasyon",
    "Auscultation helps assess heart sounds.",
    "Oskültasyon kalp seslerini değerlendirmeye yardımcı olur.",
    "Stetoskopla kalp seslerini dinleyen doktoru düşün.",
    "",
    "",
    "cardiac auscultation",
    "🩺"
  ],
  [
    "perfusion",
    "perfüzyon",
    "Adequate perfusion supports tissue function.",
    "Yeterli perfüzyon doku işlevini destekler.",
    "Dallara su taşıyan bir sulama ağı düşün.",
    "",
    "",
    "tissue perfusion",
    "🩸"
  ],
  [
    "atrophy",
    "atrofi",
    "Prolonged disuse may cause muscle atrophy.",
    "Uzun süre kullanılmama kas atrofisine neden olabilir.",
    "Uzun süre hareketsiz kalan kasın küçüldüğünü düşün.",
    "wasting",
    "",
    "muscle atrophy",
    "💪"
  ],
  [
    "consensus",
    "uzlaşı",
    "The group reached consensus.",
    "Grup uzlaşıya vardı.",
    "Toplantıdaki herkesin ortak kararda buluştuğunu düşün.",
    "agreement",
    "disagreement",
    "reach consensus",
    "🤝"
  ],
  [
    "autonomy",
    "özerklik",
    "Autonomy involves independent decision-making.",
    "Özerklik bağımsız karar vermeyi içerir.",
    "Kendi rotasını seçen bir gezgin düşün.",
    "self-governance",
    "",
    "individual autonomy",
    "🧭"
  ],
  [
    "cohesion",
    "bütünleşme",
    "Shared goals can strengthen cohesion.",
    "Ortak hedefler bütünleşmeyi güçlendirebilir.",
    "Birlikte çekildiğinde sağlamlaşan halat liflerini düşün.",
    "unity",
    "fragmentation",
    "social cohesion",
    "🧵"
  ],
  [
    "deprivation",
    "yoksunluk",
    "Deprivation can limit opportunities.",
    "Yoksunluk fırsatları sınırlayabilir.",
    "Temel ihtiyaçların eksik olduğu boş bir raf düşün.",
    "lack",
    "abundance",
    "material deprivation",
    "🗄️"
  ],
  [
    "hierarchy",
    "hiyerarşi",
    "The organization has a clear hierarchy.",
    "Kuruluşun belirgin bir hiyerarşisi vardır.",
    "Basamaklardan oluşan bir organizasyon şeması düşün.",
    "",
    "",
    "organizational hierarchy",
    "🪜"
  ],
  [
    "reciprocity",
    "karşılıklılık",
    "Reciprocity can support cooperation.",
    "Karşılıklılık iş birliğini destekleyebilir.",
    "Birbirine sırayla yardım eden iki komşu düşün.",
    "mutual exchange",
    "",
    "social reciprocity",
    "🔄"
  ]
]
];
const data=Object.fromEntries(rows.map(([word,tr,example,translation,story,synonyms,antonyms,collocation,symbol])=>[word,{word,tr,example,translation,story,synonyms,antonyms,collocation,symbol}]));
if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringMemoryStoriesV2=data;
})(typeof globalThis!=="undefined"?globalThis:this);
