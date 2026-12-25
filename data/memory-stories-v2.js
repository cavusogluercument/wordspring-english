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
],...[["discern","ayırt etmek","Researchers discern patterns in noisy data.","Araştırmacılar gürültülü verilerde örüntüleri ayırt eder.","Sisli bir camın ardından giderek belirginleşen bir şekli hayal et.","distinguish, detect","","discern a pattern","🔍"],["dwindle","giderek azalmak","Water reserves dwindle during droughts.","Kuraklıkta su rezervleri giderek azalır.","Her gün biraz daha boşalan bir su deposu düşün.","decline, decrease","increase","dwindling resources","💧"],["curtail","kısıtlamak","The policy aims to curtail waste.","Politika israfı kısıtlamayı amaçlar.","Uzun bir kurdeleyi makasla kısalttığını düşün.","restrict, reduce","expand","curtail expenditure","✂️"],["dispel","gidermek","Evidence can dispel doubts.","Kanıtlar şüpheleri giderebilir.","Güneş doğunca dağılan sis bulutunu düşün.","remove, eliminate","","dispel doubts","☀️"],["concur","aynı görüşte olmak","The reviewers concur with the conclusion.","Hakemler sonuçla aynı görüştedir.","Aynı anda başını onaylayarak sallayan iki hakem düşün.","agree","disagree","concur with a conclusion","🤝"],["deplete","tüketmek","Overuse can deplete resources.","Aşırı kullanım kaynakları tüketebilir.","Şarjı giderek sıfıra inen bir pil düşün.","exhaust, drain","replenish","deplete reserves","🔋"],["devise","tasarlamak","Engineers devise new solutions.","Mühendisler yeni çözümler tasarlar.","Boş bir kağıda çözümün çizimini yapan mühendis düşün.","design, formulate","","devise a method","📐"],["deteriorate","kötüleşmek","Road conditions deteriorate after heavy rain.","Şiddetli yağmurdan sonra yol koşulları kötüleşir.","Yağmurla çukurları giderek büyüyen bir yol düşün.","worsen","improve","deteriorate rapidly","🛣️"],["circumvent","dolaylı yoldan aşmak","The design circumvents a technical limitation.","Tasarım teknik bir sınırlamayı aşar.","Kapalı bir yolun çevresinden geçen alternatif güzergah düşün.","bypass","","circumvent restrictions","↪️"],["disclose","açıklamak","Authors disclose conflicts of interest.","Yazarlar çıkar çatışmalarını açıklar.","Kapalı bir zarfın açılıp içindeki bilginin gösterildiğini düşün.","reveal","conceal","disclose information","✉️"],["annealing","tavlama","Annealing can reduce residual stress.","Tavlama kalıntı gerilmeyi azaltabilir.","Isıtılıp kontrollü soğutulan bir metal parçası düşün.","","","annealing process","🔥"],["cavitation","kavitasyon","Cavitation may damage pump surfaces.","Kavitasyon pompa yüzeylerine zarar verebilir.","Pompanın içinde oluşup çöken buhar kabarcıklarını düşün.","","","cavitation damage","🫧"],["diffusion","difüzyon","Diffusion spreads molecules through a medium.","Difüzyon molekülleri ortam içinde yayar.","Suya damlatılan mürekkebin kendiliğinden yayıldığını düşün.","","","molecular diffusion","🟣"],["condensation","yoğuşma","Condensation forms droplets on cold surfaces.","Yoğuşma soğuk yüzeylerde damlacıklar oluşturur.","Soğuk bir bardağın dışındaki su damlalarını düşün.","","evaporation","surface condensation","🥛"],["evaporation","buharlaşma","Evaporation removes water from wet surfaces.","Buharlaşma ıslak yüzeylerden suyu uzaklaştırır.","Güneşte kuruyan ıslak bir havlu düşün.","vaporization","condensation","rate of evaporation","☀️"],["insulator","yalıtkan","An insulator restricts electric charge flow.","Yalıtkan elektrik yükü akışını sınırlar.","Elektrik kablosunu çevreleyen plastik kılıfı düşün.","","","electrical insulator","🔌"],["laminar flow","laminer akış","Laminar flow involves orderly fluid layers.","Laminer akış düzenli akışkan tabakaları içerir.","Birbirine paralel ilerleyen renkli su şeritlerini düşün.","","","steady laminar flow","〰️"],["calibrate","kalibre etmek","Technicians calibrate instruments before testing.","Teknisyenler testten önce cihazları kalibre eder.","Teraziyi bilinen bir ağırlıkla karşılaştıran teknisyen düşün.","","","calibrate a sensor","⚖️"],["half-life","yarı ömür","Half-life describes the time for half of radioactive nuclei to decay.","Yarı ömür radyoaktif çekirdeklerin yarısının bozunma süresini ifade eder.","Her eşit zaman aralığında kalan noktaların yarısının silindiği bir tablo düşün.","","","radioactive half-life","⏳"],["dissipation","enerji yitimi","Friction causes mechanical energy dissipation.","Sürtünme mekanik enerji yitimine neden olur.","Ellerini birbirine sürttüğünde oluşan sıcaklığı düşün.","","","energy dissipation","♨️"],["angiogenesis","anjiyogenez","Angiogenesis contributes to tissue blood supply.","Anjiyogenez dokuların kanlanmasına katkı sağlar.","Bir ağacın dalları gibi yeni damarların uzadığını düşün.","","","tumor angiogenesis","🌳"],["apoptosis","apoptoz","Apoptosis helps regulate cell populations.","Apoptoz hücre topluluklarının düzenlenmesine yardımcı olur.","Bir hücrenin kontrollü biçimde küçük paketlere ayrıldığını düşün.","programmed cell death","","induce apoptosis","🧩"],["atelectasis","atelektazi","Atelectasis involves collapse of lung tissue.","Atelektazi akciğer dokusunun çökmesini içerir.","Havası azalmış bir balonun büzüldüğünü düşün.","","","postoperative atelectasis","🎈"],["cholestasis","kolestaz","Cholestasis involves impaired bile flow.","Kolestaz safra akımının bozulmasını içerir.","Akışı yavaşlamış sarı renkli bir sıvı kanalını düşün.","","","neonatal cholestasis","🟡"],["hemoptysis","hemoptizi","Hemoptysis is coughing up blood from the respiratory tract.","Hemoptizi solunum yollarından gelen kanın öksürükle çıkarılmasıdır.","Akciğer simgesiyle öksürük simgesini yan yana düşün.","","","evaluate hemoptysis","🫁"],["bradypnea","bradipne","Bradypnea is an abnormally slow respiratory rate.","Bradipne anormal derecede yavaş solunum hızıdır.","Aralarında uzun boşluklar olan solunum dalgalarını düşün.","","tachypnea","marked bradypnea","🐢"],["catabolism","katabolizma","Catabolism breaks down complex molecules.","Katabolizma karmaşık molekülleri parçalar.","Büyük bir yapbozun küçük parçalara ayrıldığını düşün.","breakdown","anabolism","protein catabolism","🧱"],["bioavailability","biyoyararlanım","Bioavailability describes the fraction reaching systemic circulation.","Biyoyararlanım sistemik dolaşıma ulaşan fraksiyonu ifade eder.","Bir dozun yalnızca bir bölümünün kan dolaşımına ulaştığı şema düşün.","","","oral bioavailability","💊"],["comorbidity","eşlik eden hastalık","Comorbidity can complicate care.","Eşlik eden hastalık bakımı güçleştirebilir.","Aynı hasta dosyasında iki ayrı tanı kartı düşün.","","","multiple comorbidities","📋"],["demyelination","demiyelinizasyon","Demyelination impairs nerve conduction.","Demiyelinizasyon sinir iletimini bozar.","Yalıtım kılıfı hasarlanmış bir kabloyu benzetme olarak düşün.","","","central demyelination","⚡"],["austerity","kemer sıkma","Austerity may reduce public spending.","Kemer sıkma kamu harcamalarını azaltabilir.","Bütçe defterindeki harcamaların kısaltıldığını düşün.","","","fiscal austerity","📉"],["alienation","yabancılaşma","Alienation may reduce social participation.","Yabancılaşma toplumsal katılımı azaltabilir.","Bir grubun uzağında duran tek bir sandalye düşün.","estrangement","","social alienation","🪑"],["externality","dışsallık","Pollution can create a negative externality.","Kirlilik negatif dışsallık oluşturabilir.","Bir fabrikanın dumanının komşu bahçeye ulaştığını düşün.","","","negative externality","🏭"],["arbitration","tahkim","Arbitration can resolve disputes.","Tahkim uyuşmazlıkları çözebilir.","İki tarafı dinleyip karar veren bağımsız hakem düşün.","","","international arbitration","⚖️"],["gentrification","soylulaştırma","Gentrification may displace low-income residents.","Soylulaştırma düşük gelirli sakinleri yerinden edebilir.","Yenilenen mahallede kiraların yükseldiği bir sokak düşün.","","","urban gentrification","🏘️"],["emancipation","özgürleşme","Emancipation can expand individual freedoms.","Özgürleşme bireysel özgürlükleri genişletebilir.","Açılan bir kilit ve önünde uzanan yolu düşün.","liberation","","political emancipation","🔓"],["centralization","merkezileşme","Centralization concentrates authority.","Merkezileşme yetkiyi bir merkezde toplar.","Birçok okun tek bir merkez kutuya yöneldiğini düşün.","","decentralization","administrative centralization","🎯"],["exclusion","dışlanma","Exclusion limits participation.","Dışlanma katılımı sınırlar.","Bir dairenin dışında bırakılmış bir noktayı düşün.","","inclusion","social exclusion","⭕"],["affluence","refah","Affluence influences consumption patterns.","Refah tüketim biçimlerini etkiler.","Temel ihtiyaçların karşılandığı ve birikim yapılabilen bir bütçe düşün.","prosperity","poverty","relative affluence","💰"],["cooperate","iş birliği yapmak","Institutions cooperate to improve services.","Kurumlar hizmetleri iyileştirmek için iş birliği yapar.","Bir köprünün iki ucunu birlikte tamamlayan ekipler düşün.","collaborate","","cooperate with institutions","🤝"]]
];
rows.push(...[
  [
    "convene",
    "toplanmak",
    "The committee convened to discuss the proposal.",
    "Komite öneriyi görüşmek için toplandı.",
    "Bir masanın çevresinde toplanan üyeleri düşün.",
    "assemble",
    "adjourn",
    "convene a meeting",
    "🪑"
  ],
  [
    "defer",
    "ertelemek",
    "The board deferred the decision.",
    "Kurul kararı erteledi.",
    "Takvimde bir toplantıyı sonraki güne taşıdığını düşün.",
    "postpone",
    "expedite",
    "defer a decision",
    "📅"
  ],
  [
    "confine",
    "sınırlamak",
    "The study was confined to one region.",
    "Çalışma bir bölgeyle sınırlandırıldı.",
    "Haritada yalnızca bir bölgenin çerçeve içine alındığını düşün.",
    "restrict",
    "expand",
    "confine the scope",
    "🗺️"
  ],
  [
    "dysuria",
    "ağrılı idrar yapma",
    "Dysuria may occur with urinary tract infections.",
    "İdrar yolu enfeksiyonlarında ağrılı idrar yapma görülebilir.",
    "İdrar yaparken yanma tarif eden bir hastayı düşün.",
    "painful urination",
    "",
    "report dysuria",
    "🚻"
  ],
  [
    "correlation",
    "korelasyon",
    "The study found a correlation between the variables.",
    "Çalışma değişkenler arasında korelasyon buldu.",
    "Birlikte yükselen iki veri dizisini düşün; bu tek başına nedensellik değildir.",
    "association",
    "",
    "positive correlation",
    "📊"
  ]
]);
const data=Object.fromEntries(rows.map(([word,tr,example,translation,story,synonyms,antonyms,collocation,symbol])=>[word,{word,tr,example,translation,story,synonyms,antonyms,collocation,symbol}]));
if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringMemoryStoriesV2=data;
})(typeof globalThis!=="undefined"?globalThis:this);
