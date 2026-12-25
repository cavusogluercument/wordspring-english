/* WordSpring v0.87 — Listening & Pronunciation Academy */
(function(){
"use strict";
var LESSONS=[
{level:"A1",title:"Daily routine",text:"I usually wake up at seven o'clock and have breakfast before I go to work.",tr:"Genellikle saat yedide uyanırım ve işe gitmeden önce kahvaltı yaparım.",focus:"usually = genellikle; before = -den önce"},
{level:"A2",title:"At the library",text:"I borrowed two books from the library because I need to prepare for my English exam.",tr:"İngilizce sınavıma hazırlanmak için kütüphaneden iki kitap ödünç aldım.",focus:"borrow = ödünç almak; prepare for = -e hazırlanmak"},
{level:"A2",title:"Making an appointment",text:"Could you tell me what time the doctor is available tomorrow afternoon?",tr:"Doktorun yarın öğleden sonra saat kaçta müsait olduğunu söyleyebilir misiniz?",focus:"Could you tell me...? = Kibar soru kalıbı"},
{level:"B1",title:"Healthy habits",text:"Regular physical activity can improve sleep quality and reduce the risk of several chronic diseases.",tr:"Düzenli fiziksel aktivite uyku kalitesini artırabilir ve çeşitli kronik hastalıkların riskini azaltabilir.",focus:"reduce the risk of = riskini azaltmak"},
{level:"B1",title:"Learning a language",text:"Although learning a new language requires patience, consistent practice can lead to significant progress.",tr:"Yeni bir dil öğrenmek sabır gerektirse de düzenli pratik önemli ilerleme sağlayabilir.",focus:"Although = -mesine rağmen; consistent = düzenli"},
{level:"B1",title:"A delayed train",text:"The train was delayed due to severe weather conditions, so passengers were advised to wait inside the station.",tr:"Şiddetli hava koşulları nedeniyle tren gecikti, bu yüzden yolculara istasyonun içinde beklemeleri tavsiye edildi.",focus:"due to = nedeniyle; advise = tavsiye etmek"},
{level:"B2",title:"Clinical research",text:"The findings suggest that early intervention may improve outcomes, particularly among patients with multiple risk factors.",tr:"Bulgular, özellikle birden fazla risk faktörü bulunan hastalarda erken müdahalenin sonuçları iyileştirebileceğini düşündürmektedir.",focus:"suggest = düşündürmek; particularly = özellikle"},
{level:"B2",title:"Environmental change",text:"Unless governments adopt effective policies, the consequences of environmental degradation are likely to become more severe.",tr:"Hükümetler etkili politikalar benimsemedikçe çevresel bozulmanın sonuçlarının daha ağır hâle gelmesi muhtemeldir.",focus:"unless = -medikçe; degradation = bozulma"},
{level:"B2",title:"Academic discussion",text:"The extent to which these results can be generalised remains uncertain because the sample was relatively small.",tr:"Örneklem görece küçük olduğu için bu sonuçların ne ölçüde genellenebileceği belirsizliğini korumaktadır.",focus:"the extent to which = ne ölçüde; generalise = genellemek"},
{level:"C1",title:"Evidence and interpretation",text:"While the correlation is statistically significant, it should not be interpreted as evidence of a direct causal relationship.",tr:"Korelasyon istatistiksel olarak anlamlı olsa da doğrudan nedensel bir ilişkinin kanıtı olarak yorumlanmamalıdır.",focus:"while = -mesine rağmen; causal = nedensel"},
{level:"C1",title:"Scientific uncertainty",text:"Researchers must distinguish between the absence of evidence and evidence that a particular effect does not exist.",tr:"Araştırmacılar, kanıt yokluğu ile belirli bir etkinin var olmadığına dair kanıtı birbirinden ayırmalıdır.",focus:"distinguish between A and B = A ile B'yi ayırt etmek"},
{level:"C2",title:"Interdisciplinary approaches",text:"Notwithstanding the methodological limitations, the study provides a compelling framework within which subsequent investigations may be conducted.",tr:"Yöntemsel sınırlamalara rağmen çalışma, sonraki araştırmaların yürütülebileceği ikna edici bir çerçeve sunmaktadır.",focus:"notwithstanding = -e rağmen; compelling = ikna edici"}
];
var nav=document.getElementById("nav"),root=document.getElementById("content");
if(!nav||!root||document.getElementById("listening-academy-nav"))return;
var btn=document.createElement("button");btn.id="listening-academy-nav";btn.type="button";btn.textContent="♫　Listening Academy";nav.appendChild(btn);btn.addEventListener("click",open);
var index=0,level="All",mode="listen",revealed=false,correct=0,attempts=0;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function norm(s){return s.toLowerCase().replace(/[.,!?;:'"()-]/g," ").replace(/\s+/g," ").trim();}
function open(){if(window.speechSynthesis)window.speechSynthesis.cancel();nav.querySelectorAll("button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");document.getElementById("title").textContent="Listening & Pronunciation Academy";document.getElementById("sub").textContent="Dinle, yaz, telaffuz et ve anladığını kontrol et.";render();}
function pool(){return LESSONS.filter(function(x){return level==="All"||x.level===level;});}
function render(){
var p=pool();if(index>=p.length)index=0;
root.innerHTML='<style>.la{max-width:950px}.la-card{background:linear-gradient(145deg,#172743,#111d36);border:1px solid #293a5d;border-radius:16px;padding:21px;margin:15px 0}.la-muted{color:#9aaccb;font-size:13px}.la-tools{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.la-tools select{width:auto;min-width:100px}.la-title{font-size:23px;font-weight:800;margin:12px 0}.la-transcript{font-size:19px;line-height:1.8;padding:15px;background:#0c1930;border-radius:12px;margin-top:14px}.la-input{width:100%;min-height:110px;padding:12px;border:1px solid #35496c;border-radius:10px;background:#0c1930;color:#fff}.la-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:14px}.la-actions button{flex:1;min-width:130px}.la-result{padding:13px;background:#0c1930;border:1px solid #35496c;border-radius:11px;margin-top:12px;line-height:1.7}.la-chip{display:inline-block;background:#203553;padding:5px 10px;border-radius:18px;margin:3px}.la-score{color:#80e0c0;font-weight:700}@media(max-width:600px){.la-card{padding:15px}.la-title{font-size:20px}}</style><div class="la"><div class="la-card"><div class="la-tools"><label>Seviye <select id="la-level"><option value="All">Tümü</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option>C2</option></select></label><label>Ses hızı <select id="la-rate"><option value="0.6">Yavaş (0.6×)</option><option value="0.85">Orta (0.85×)</option><option value="1" selected>Normal (1×)</option><option value="1.2">Hızlı (1.2×)</option></select></label></div><p class="la-muted">Tarayıcının İngilizce ses desteği kullanılır. Ses seçenekleri cihaza göre değişebilir.</p><div class="la-tools"><button class="btn" id="la-listen">▶ Dinle</button><button class="btn secondary" id="la-repeat">↻ Tekrar dinle</button><button class="btn secondary" id="la-stop">Durdur</button></div></div><div id="la-stage"></div></div>';
document.getElementById("la-level").value=level;document.getElementById("la-rate").value=String(window.WordSpringAudioSettingsV2?.preferences().rate??1);
document.getElementById("la-level").addEventListener("change",function(e){window.speechSynthesis?.cancel();level=e.target.value;index=0;revealed=false;draw();});
document.getElementById("la-listen").addEventListener("click",play);
document.getElementById("la-repeat").addEventListener("click",play);
document.getElementById("la-stop").addEventListener("click",function(){if(window.speechSynthesis)window.speechSynthesis.cancel();});
draw();
}
function current(){return pool()[index];}
function play(){var x=current();if(!x)return;if(window.WordSpringAudioSettingsV2){window.WordSpringAudioSettingsV2.speak(x.text,msg=>{const f=document.getElementById("la-feedback");if(f)f.textContent=msg;},Number(document.getElementById("la-rate").value));return;}if(!("speechSynthesis" in window)){alert("Tarayıcınız sesli okumayı desteklemiyor.");return;}window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(x.text);u.lang="en-US";u.rate=Number(document.getElementById("la-rate").value);window.speechSynthesis.speak(u);}
function draw(){
var x=current(),stage=document.getElementById("la-stage");if(!x||!stage)return;
stage.innerHTML='<div class="la-card"><div class="la-muted">'+esc(x.level)+' · Dinleme '+(index+1)+' / '+pool().length+'</div><div class="la-title">'+esc(x.title)+'</div><p class="la-muted">1. Önce metni görmeden dinle. 2. Duyduğunu yaz. 3. Metni açıp karşılaştır.</p><textarea class="la-input" id="la-answer" placeholder="Duyduğun İngilizce cümleyi buraya yaz..."></textarea><div class="la-actions"><button class="btn" id="la-check">Cevabımı kontrol et</button><button class="btn secondary" id="la-reveal">'+(revealed?"Metni gizle":"Metni göster")+'</button></div><div id="la-feedback"></div>'+(revealed?'<div class="la-transcript">'+esc(x.text)+'</div><p>'+esc(x.tr)+'</p><p class="la-muted">Dil ipucu: '+esc(x.focus)+'</p>':'')+'<div class="la-actions"><button class="btn secondary" id="la-prev" '+(index===0?"disabled":"")+' >Önceki</button><button class="btn" id="la-next">'+(index===pool().length-1?"Başa dön":"Sonraki")+'</button></div></div>';
document.getElementById("la-check").addEventListener("click",check);
document.getElementById("la-reveal").addEventListener("click",function(){revealed=!revealed;draw();});
document.getElementById("la-prev").addEventListener("click",function(){window.speechSynthesis?.cancel();index=Math.max(0,index-1);revealed=false;draw();});
document.getElementById("la-next").addEventListener("click",function(){window.speechSynthesis?.cancel();index=(index+1)%pool().length;revealed=false;draw();});
}
function check(){
var x=current(),input=document.getElementById("la-answer").value,expected=norm(x.text),given=norm(input);
if(!given){document.getElementById("la-feedback").innerHTML='<div class="la-result">Önce duyduğun cümleyi yaz.</div>';return;}
var a=expected.split(" "),b=given.split(" "),matches=0,used={};
b.forEach(function(w){for(var i=0;i<a.length;i++){if(!used[i]&&a[i]===w){matches++;used[i]=true;break;}}});
var pct=Math.round(matches/Math.max(a.length,b.length)*100);attempts++;if(pct>=90)correct++;
document.getElementById("la-feedback").innerHTML='<div class="la-result"><span class="la-score">Yaklaşık kelime eşleşmesi: '+pct+'%</span><p>Doğru kelimeler: '+matches+' / '+a.length+'</p><p class="la-muted">Bu otomatik kontrol noktalama ve kelime sırasını tam değerlendirmez; kendi yazını metinle karşılaştır.</p></div>';
}
})();