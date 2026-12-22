/* WordSpring v0.84 — Cloze Practice Lab */
(function(){
"use strict";
var KEY="ws-cloze-lab-v1";
var Q=[
["B1","Contrast","_____ the sample was small, the findings were consistent across all three groups.",["Although","Because","Unless","Therefore","Similarly"],0,"Although zıtlık bildirir: örneklem küçük olmasına rağmen bulgular tutarlıydı.","Örneklem küçük olmasına rağmen bulgular üç grubun tamamında tutarlıydı."],
["B1","Cause–effect","The road was closed _____ heavy snowfall had made driving dangerous.",["despite","because","whereas","unless","in order to"],1,"Because ardından özne + fiil içeren neden cümlesi gelir. Despite isim veya -ing yapısıyla kullanılır.","Yoğun kar yağışı araç kullanmayı tehlikeli hâle getirdiği için yol kapatıldı."],
["B1","Purpose","The researchers repeated the experiment _____ check whether the result was reliable.",["so that","in order to","although","whereas","because of"],1,"In order to + yalın fiil amaç bildirir. So that ise ardından özne + fiil alır.","Araştırmacılar sonucu kontrol etmek için deneyi tekrarladı."],
["B2","Relative clause","The device, _____ was developed for remote monitoring, consumes very little energy.",["who","whose","which","where","what"],2,"Cansız varlığa gönderme yapan açıklayıcı relative clause içinde which kullanılır.","Uzaktan izleme için geliştirilen cihaz çok az enerji tüketir."],
["B2","Tense","By the time the committee reached a decision, the evidence _____ carefully examined.",["has been","had been","is being","will be","would have"],1,"Geçmişteki karar anından önce tamamlanmış edilgen eylem: past perfect passive (had been + V3).","Komite karar verdiğinde kanıtlar dikkatlice incelenmişti."],
["B2","Concession","_____ its high initial cost, the technology may reduce expenses in the long term.",["Because","Despite","Therefore","In case","As a result"],1,"Despite + isim öbeği zıtlık bildirir.","Yüksek başlangıç maliyetine rağmen teknoloji uzun vadede giderleri azaltabilir."],
["B2","Condition","The results can be reproduced _____ the original procedure is followed precisely.",["provided that","even though","as soon as","in contrast","owing to"],0,"Provided that = koşuluyla. Ardından tam cümle gelir.","Orijinal prosedür tam olarak izlendiği takdirde sonuçlar tekrarlanabilir."],
["C1","Inference","The intervention was not uniformly effective; _____, its impact varied considerably between regions.",["nevertheless","in fact","otherwise","for instance","likewise"],1,"İkinci bölüm ilk yargıyı açıklar: in fact (aslında).","Müdahale her yerde aynı ölçüde etkili değildi; aslında etkisi bölgeler arasında değişiyordu."],
["C1","Academic vocabulary","The authors acknowledge that the sample may not be _____ of the wider population.",["representative","reluctant","consecutive","preliminary","ambiguous"],0,"Representative of = bir grubun özelliklerini temsil eden.","Yazarlar örneklemin daha geniş nüfusu temsil etmeyebileceğini kabul etmektedir."],
["C1","Consequence","The data were incomplete; _____, the researchers refrained from drawing definitive conclusions.",["consequently","conversely","nevertheless","similarly","meanwhile"],0,"Eksik veri, kesin sonuç çıkarmamaya neden olur. Consequently sonuç ilişkisi kurar.","Veriler eksikti; sonuç olarak araştırmacılar kesin sonuç çıkarmaktan kaçındı."],
["C1","Reduced clause","_____ across several independent studies, the pattern is unlikely to be coincidental.",["Observed","Observing","To observe","Having observe","observes"],0,"Observed across... kısaltılmış edilgen yan cümledir: (When it is) observed.","Birçok bağımsız çalışmada gözlemlendiğinde bu örüntünün tesadüfi olması pek olası değildir."],
["C2","Advanced connector","The hypothesis is plausible; _____, the available evidence is insufficient to confirm it.",["be that as it may","inasmuch as","lest","thereby","henceforth"],0,"Be that as it may = her ne kadar öyle olsa da; ilk yargıyı kabul edip sınırlama getirir.","Hipotez makul olsa da mevcut kanıtlar onu doğrulamak için yetersizdir."]
];
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{attempted:0,correct:0,wrong:[],best:0};}catch(e){return{attempted:0,correct:0,wrong:[],best:0};}}
var s=load(),list=[],pos=0,right=0,done=false,level="All";
function esc(x){return String(x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function save(){localStorage.setItem(KEY,JSON.stringify(s));}
var nav=document.getElementById("nav"),content=document.getElementById("content");
if(!nav||!content||document.getElementById("cloze-lab-nav"))return;
var btn=document.createElement("button");btn.id="cloze-lab-nav";btn.type="button";btn.textContent="▧　Cloze Practice Lab";nav.appendChild(btn);btn.addEventListener("click",open);
function open(){
nav.querySelectorAll("button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");
document.getElementById("title").textContent="Cloze Practice Lab";
document.getElementById("sub").textContent="Bağlamı çöz, dilbilgisel ipucunu yakala, nedenini öğren.";
content.innerHTML='<style>.clw{max-width:900px}.clstats{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}.clstat{background:#14223d;border:1px solid #293a5d;border-radius:13px;padding:13px 17px;min-width:110px}.clstat b{display:block;font-size:23px;color:#80e0c0}.clcard{background:linear-gradient(145deg,#172743,#111d36);border:1px solid #293a5d;border-radius:17px;padding:22px;margin-top:16px}.clq{font-size:20px;line-height:1.7;margin:15px 0 22px}.clopts{display:grid;grid-template-columns:1fr 1fr;gap:10px}.clopt{padding:13px;text-align:left;border:1px solid #35496c;background:#203553;color:#edf3ff;border-radius:11px;cursor:pointer}.clopt:disabled{opacity:1}.clopt.good{border-color:#80e0c0;background:#164638}.clopt.bad{border-color:#ff8d8d;background:#512b38}.clfeed{margin-top:17px;padding:15px;border-radius:12px;background:#0c1930;border:1px solid #35496c;line-height:1.65}.clmuted{color:#9aaccb;font-size:13px}.clactions{display:flex;justify-content:space-between;gap:10px;margin-top:18px;flex-wrap:wrap}@media(max-width:600px){.clopts{grid-template-columns:1fr}.clq{font-size:18px}.clcard{padding:15px}}</style><div class="clw"><div class="clstats"><div class="clstat"><span class="clmuted">Çözülen</span><b>'+s.attempted+'</b></div><div class="clstat"><span class="clmuted">Doğru</span><b>'+s.correct+'</b></div><div class="clstat"><span class="clmuted">Başarı</span><b>'+(s.attempted?Math.round(s.correct/s.attempted*100):0)+'%</b></div><div class="clstat"><span class="clmuted">En iyi tur</span><b>'+s.best+'/'+Q.length+'</b></div></div><div class="card"><h3>Çalışma düzeyini seç</h3><p class="clmuted">CEFR düzeyi yaklaşık çalışma etiketidir; resmî seviye sertifikası değildir.</p><select id="cl-level"><option value="All">Tüm seviyeler</option><option>B1</option><option>B2</option><option>C1</option><option>C2</option></select><button class="btn" id="cl-start">Çalışmaya başla</button> <button class="btn secondary" id="cl-wrongs">Yanlışlarım ('+s.wrong.length+')</button></div><div id="cl-stage"></div></div>';
document.getElementById("cl-level").value=level;
document.getElementById("cl-level").addEventListener("change",function(e){level=e.target.value;});
document.getElementById("cl-start").addEventListener("click",function(){start(false);});
document.getElementById("cl-wrongs").addEventListener("click",function(){start(true);});
}
function start(wrongOnly){var src=wrongOnly?Q.filter(function(q){return s.wrong.indexOf(q[2])>=0;}):Q.filter(function(q){return level==="All"||q[0]===level;});list=src.slice().sort(function(){return Math.random()-.5;});pos=0;right=0;draw();}
function draw(){
var stage=document.getElementById("cl-stage");if(!stage)return;
if(pos>=list.length){s.best=Math.max(s.best,right);save();stage.innerHTML='<div class="clcard"><h2>Tur tamamlandı!</h2><p class="clq">'+right+' / '+list.length+' doğru — '+(list.length?Math.round(right/list.length*100):0)+'%</p><p class="clmuted">Yanlış cevapların tekrar listene eklendi.</p><button class="btn" id="cl-again">Yeni tur</button></div>';document.getElementById("cl-again").addEventListener("click",function(){start(false);});return;}
var q=list[pos];done=false;
stage.innerHTML='<div class="clcard"><div class="clmuted">'+esc(q[0])+' · '+esc(q[1])+' · Soru '+(pos+1)+'/'+list.length+'</div><div class="clq">'+esc(q[2])+'</div><div class="clopts">'+q[3].map(function(a,i){return '<button class="clopt" data-i="'+i+'"><b>'+String.fromCharCode(65+i)+'.</b> '+esc(a)+'</button>';}).join("")+'</div><div id="cl-feedback"></div><div class="clactions"><span class="clmuted">Önce anlam ilişkisini, sonra dilbilgisel uyumu kontrol et.</span><button class="btn" id="cl-next" disabled>'+(pos===list.length-1?"Sonucu gör":"Sonraki soru")+'</button></div></div>';
stage.querySelectorAll(".clopt").forEach(function(b){b.addEventListener("click",function(){answer(Number(b.dataset.i));});});
document.getElementById("cl-next").addEventListener("click",function(){pos++;draw();});
}
function answer(i){
if(done)return;done=true;var q=list[pos],ok=i===q[4];if(ok)right++;
s.attempted++;if(ok)s.correct++;else if(s.wrong.indexOf(q[2])<0)s.wrong.push(q[2]);save();
document.querySelectorAll(".clopt").forEach(function(b,n){b.disabled=true;if(n===q[4])b.classList.add("good");if(n===i&&!ok)b.classList.add("bad");});
document.getElementById("cl-feedback").innerHTML='<div class="clfeed"><b>'+(ok?"Doğru!":"Doğru cevap: "+esc(q[3][q[4]]))+'</b><p>'+esc(q[5])+'</p><p class="clmuted">'+esc(q[6])+'</p></div>';
document.getElementById("cl-next").disabled=false;
}
})();