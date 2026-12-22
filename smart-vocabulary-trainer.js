/* WordSpring v0.86 — Smart Vocabulary Trainer */
(function(){
"use strict";
var KEY="ws-smart-vocab-v086";
var DATA=[
["abandon","terk etmek","The team decided to abandon the original plan.","Ekip ilk plandan vazgeçmeye karar verdi."],
["accurate","doğru, kesin","Accurate measurements improve the reliability of a study.","Doğru ölçümler bir çalışmanın güvenilirliğini artırır."],
["acquire","edinmek","Children acquire language through social interaction.","Çocuklar dili sosyal etkileşim yoluyla edinir."],
["alter","değiştirmek","The new evidence may alter the conclusion.","Yeni kanıt sonucu değiştirebilir."],
["assess","değerlendirmek","The researchers assessed the risk of bias.","Araştırmacılar yanlılık riskini değerlendirdi."],
["assume","varsaymak","We should not assume that the association is causal.","İlişkinin nedensel olduğunu varsaymamalıyız."],
["beneficial","yararlı","Regular exercise is beneficial to health.","Düzenli egzersiz sağlık için yararlıdır."],
["consequently","sonuç olarak","The sample was small; consequently, the findings were limited.","Örneklem küçüktü; sonuç olarak bulgular sınırlıydı."],
["constitute","oluşturmak","These factors constitute a major challenge.","Bu faktörler önemli bir zorluk oluşturur."],
["considerable","kayda değer","The intervention produced a considerable improvement.","Müdahale kayda değer bir iyileşme sağladı."],
["decline","azalmak; reddetmek","The prevalence declined over time.","Prevalans zamanla azaldı."],
["derive","elde etmek","The estimate was derived from clinical records.","Tahmin klinik kayıtlardan elde edildi."],
["diminish","azaltmak","Early treatment may diminish the risk of complications.","Erken tedavi komplikasyon riskini azaltabilir."],
["emerge","ortaya çıkmak","A clear pattern emerged from the data.","Verilerden belirgin bir örüntü ortaya çıktı."],
["enhance","artırmak, geliştirmek","The method may enhance diagnostic accuracy.","Yöntem tanısal doğruluğu artırabilir."],
["establish","ortaya koymak","Further studies are needed to establish a causal link.","Nedensel bir bağ ortaya koymak için ek çalışmalar gerekir."],
["evident","açık, belirgin","It became evident that the model was insufficient.","Modelin yetersiz olduğu açık hâle geldi."],
["facilitate","kolaylaştırmak","Digital tools facilitate communication.","Dijital araçlar iletişimi kolaylaştırır."],
["indicate","göstermek, işaret etmek","The results indicate a possible association.","Sonuçlar olası bir ilişkiye işaret eder."],
["inevitable","kaçınılmaz","Some uncertainty is inevitable in research.","Araştırmada bir miktar belirsizlik kaçınılmazdır."],
["maintain","sürdürmek; ileri sürmek","The authors maintain that more trials are necessary.","Yazarlar daha fazla çalışmanın gerekli olduğunu ileri sürüyor."],
["obtain","elde etmek","Blood samples were obtained before treatment.","Kan örnekleri tedaviden önce alındı."],
["occur","meydana gelmek","Adverse effects may occur in some patients.","Bazı hastalarda yan etkiler ortaya çıkabilir."],
["predominant","baskın","Viral infections were the predominant cause.","Viral enfeksiyonlar baskın nedendi."],
["relevant","ilgili","Only relevant variables were included.","Yalnızca ilgili değişkenler dahil edildi."],
["require","gerektirmek","Severe cases may require immediate intervention.","Ağır vakalar acil müdahale gerektirebilir."],
["reveal","ortaya çıkarmak","The analysis revealed differences between groups.","Analiz gruplar arasındaki farklılıkları ortaya çıkardı."],
["significant","önemli; istatistiksel anlamlı","The study found a statistically significant difference.","Çalışma istatistiksel olarak anlamlı bir fark buldu."],
["subsequent","sonraki","Subsequent studies confirmed the finding.","Sonraki çalışmalar bulguyu doğruladı."],
["underlie","temelinde yatmak","Several mechanisms may underlie this condition.","Bu durumun temelinde birkaç mekanizma yatıyor olabilir."]
];
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(n){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function fresh(){var x={};DATA.forEach(function(r){x[r[0]]={due:today(),interval:0,ease:2.5,reps:0,known:false};});return{cards:x,goal:20,studied:[],day:today(),total:0};}
function load(){try{var x=JSON.parse(localStorage.getItem(KEY));if(!x||!x.cards)return fresh();DATA.forEach(function(r){if(!x.cards[r[0]])x.cards[r[0]]={due:today(),interval:0,ease:2.5,reps:0,known:false};});return x;}catch(e){return fresh();}}
var state=load(),nav=document.getElementById("nav"),root=document.getElementById("content");
if(!nav||!root||document.getElementById("smart-vocab-nav"))return;
var btn=document.createElement("button");btn.id="smart-vocab-nav";btn.type="button";btn.textContent="◷　Smart Vocabulary Trainer";nav.appendChild(btn);btn.addEventListener("click",open);
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function due(){return DATA.filter(function(r){return state.cards[r[0]].due<=today();});}
function studiedToday(){return state.day===today()?state.studied.length:0;}
function open(){nav.querySelectorAll("button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");document.getElementById("title").textContent="Smart Vocabulary Trainer";document.getElementById("sub").textContent="Aralıklı tekrar ile kelimeleri uzun süreli hafızana taşı.";render();}
function render(){
if(state.day!==today()){state.day=today();state.studied=[];save();}
var d=due();
root.innerHTML='<style>.sv{max-width:950px}.svstats{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}.svstat{background:#14223d;border:1px solid #293a5d;border-radius:12px;padding:12px 16px;min-width:120px}.svstat b{display:block;color:#80e0c0;font-size:23px}.svcard{background:linear-gradient(145deg,#172743,#111d36);border:1px solid #293a5d;border-radius:16px;padding:22px;margin-top:15px}.svmuted{color:#9aaccb;font-size:13px}.svword{font-size:30px;font-weight:850;margin:12px 0}.svactions{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}.svactions button{flex:1;min-width:110px}.svsentence{font-size:17px;line-height:1.7;margin:12px 0}.svprogress{height:9px;background:#293a59;border-radius:9px;overflow:hidden}.svprogress i{display:block;height:100%;background:#80e0c0}.svgrade{background:#203553;border:1px solid #35496c;color:white;border-radius:10px;padding:11px;cursor:pointer}.svgrade:hover{border-color:#80e0c0}.svinput{width:100%;min-height:80px;background:#0c1930;color:white;border:1px solid #35496c;border-radius:10px;padding:12px}.svpill{display:inline-block;border-radius:18px;padding:4px 9px;background:#203553;margin:3px;font-size:12px}@media(max-width:600px){.svcard{padding:15px}.svword{font-size:26px}}</style><div class="sv"><div class="svstats"><div class="svstat"><span class="svmuted">Bugün öğrenilen</span><b>'+studiedToday()+'/'+state.goal+'</b></div><div class="svstat"><span class="svmuted">Tekrar zamanı gelen</span><b>'+d.length+'</b></div><div class="svstat"><span class="svmuted">Toplam tekrar</span><b>'+state.total+'</b></div><div class="svstat"><span class="svmuted">Kelime havuzu</span><b>'+DATA.length+'</b></div></div><div class="svcard"><h3>Günlük hedef</h3><div class="svprogress"><i style="width:'+Math.min(100,studiedToday()/state.goal*100)+'%"></i></div><p class="svmuted">Günlük hedef: <select id="sv-goal" style="width:auto"><option>10</option><option>15</option><option>20</option><option>30</option></select> kelime. Tekrar takvimi cihazındaki tarayıcıda saklanır.</p><button class="btn" id="sv-start">Bugünkü tekrarları başlat ('+d.length+')</button> <button class="btn secondary" id="sv-all">Tüm kelimeler</button></div><div id="sv-stage"></div></div>';
document.getElementById("sv-goal").value=String(state.goal);document.getElementById("sv-goal").addEventListener("change",function(e){state.goal=Number(e.target.value);save();render();});
document.getElementById("sv-start").addEventListener("click",function(){session(due());});
document.getElementById("sv-all").addEventListener("click",function(){session(DATA.slice());});
}
var queue=[],idx=0,show=false;
function session(items){queue=items.slice().sort(function(){return Math.random()-.5;});idx=0;show=false;draw();}
function draw(){
var stage=document.getElementById("sv-stage");if(!stage)return;
if(!queue.length){stage.innerHTML='<div class="svcard"><h2>Bugünlük tekrar tamamlandı!</h2><p class="svmuted">Yeni kelimeler için yarın tekrar gelebilirsin.</p></div>';return;}
if(idx>=queue.length){stage.innerHTML='<div class="svcard"><h2>Oturum tamamlandı</h2><p class="svsentence">'+queue.length+' kelime çalıştın.</p><button class="btn" id="sv-home">Panele dön</button></div>';document.getElementById("sv-home").addEventListener("click",render);return;}
var r=queue[idx],x=state.cards[r[0]];
stage.innerHTML='<div class="svcard"><div class="svmuted">Kart '+(idx+1)+' / '+queue.length+' · Tekrar aralığı: '+(x.interval||0)+' gün</div><div class="svword">'+esc(r[0])+'</div><button class="btn secondary" id="sv-speak">🔊 Telaffuz et</button> <button class="btn secondary" id="sv-reveal">'+(show?"Cevap gizle":"Anlamı ve örneği göster")+'</button>'+(show?'<div class="svcard"><h3>'+esc(r[1])+'</h3><p class="svsentence">'+esc(r[2])+'</p><p class="svmuted">'+esc(r[3])+'</p></div>':'<p class="svmuted">Önce kelimenin anlamını zihninden hatırla. Sonra cevabı aç.</p>')+'<div class="svcard"><b>Cümlede kullanmayı dene</b><textarea class="svinput" id="sv-own" placeholder="Bu kelimeyle kendi İngilizce cümleni yaz..."></textarea><p class="svmuted">Kendi cümleni kurduktan sonra örnekle karşılaştır. Otomatik dilbilgisi puanı verilmez.</p></div><div class="svactions"><button class="svgrade" data-grade="0">Tekrar et<br><small>1 gün</small></button><button class="svgrade" data-grade="1">Zor<br><small>Kısa aralık</small></button><button class="svgrade" data-grade="2">İyi<br><small>Aralığı artır</small></button><button class="svgrade" data-grade="3">Kolay<br><small>Uzun aralık</small></button></div>';
document.getElementById("sv-reveal").addEventListener("click",function(){show=!show;draw();});
document.getElementById("sv-speak").addEventListener("click",function(){if("speechSynthesis" in window){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(r[0]);u.lang="en-US";window.speechSynthesis.speak(u);}else alert("Bu tarayıcı sesli telaffuzu desteklemiyor.");});
stage.querySelectorAll("[data-grade]").forEach(function(b){b.addEventListener("click",function(){grade(r[0],Number(b.dataset.grade));idx++;show=false;draw();});});
}
function grade(word,g){
var x=state.cards[word],interval;
if(g===0){x.interval=1;x.reps=0;x.known=false;}
else if(g===1){x.interval=Math.max(1,Math.round((x.interval||1)*1.2));x.reps++;}
else if(g===2){x.interval=x.reps===0?3:Math.max(3,Math.round((x.interval||1)*x.ease));x.reps++;x.known=true;}
else{x.interval=x.reps===0?7:Math.max(7,Math.round((x.interval||1)*x.ease*1.3));x.ease=Math.min(3,x.ease+0.1);x.reps++;x.known=true;}
x.due=addDays(x.interval);state.total++;if(state.day!==today()){state.day=today();state.studied=[];}if(state.studied.indexOf(word)<0)state.studied.push(word);save();
}
})();