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
["substantial","kayda değer","The treatment led to a substantial improvement.","Tedavi kayda değer bir iyileşme sağladı.","Küçük bir fidenin büyük bir ağaca dönüştüğünü düşün.","considerable, significant","negligible","substantial evidence","🌳"]
];
const data=Object.fromEntries(rows.map(([word,tr,example,translation,story,synonyms,antonyms,collocation,symbol])=>[word,{word,tr,example,translation,story,synonyms,antonyms,collocation,symbol}]));
if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringMemoryStoriesV2=data;
})(typeof globalThis!=="undefined"?globalThis:this);
