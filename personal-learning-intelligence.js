/* WordSpring v0.90 — Personal Learning Intelligence */
(function(){
"use strict";
var KEY="ws-personal-learning-v090";
var MODULES=[
{key:"vocab",title:"Kelime",desc:"Temel kelime ve akademik kelime çalışması",go:"vocab"},
{key:"grammar",title:"Grammar",desc:"Dilbilgisi ve cümle yapıları",go:"grammar"},
{key:"reading",title:"Reading",desc:"Okuma ve metin anlama",go:"reading"},
{key:"listening",title:"Listening",desc:"Dinleme ve dictation",go:"listening"},
{key:"writing",title:"Writing",desc:"Paragraf ve akademik yazma",go:"writing"},
{key:"speaking",title:"Speaking",desc:"Diyalog ve konuşma pratiği",go:"speaking"}
];
var nav=document.getElementById("nav"),root=document.getElementById("content");
if(!nav||!root||document.getElementById("personal-learning-nav"))return;
var btn=document.createElement("button");btn.id="personal-learning-nav";btn.type="button";btn.textContent="◈　Learning Intelligence";nav.appendChild(btn);btn.addEventListener("click",open);
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function local(key){try{return JSON.parse(localStorage.getItem(key)||"null");}catch(e){return null;}}
function snapshot(){try{return window.WordSpringBridge&&window.WordSpringBridge.snapshot?window.WordSpringBridge.snapshot():null;}catch(e){return null;}}
function dateKey(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function open(){nav.querySelectorAll("button").forEach(function(b){b.classList.remove("active");});btn.classList.add("active");document.getElementById("title").textContent="Personal Learning Intelligence";document.getElementById("sub").textContent="Çalışma verilerine göre güçlü ve geliştirilmesi gereken alanlarını keşfet.";render();}
function render(){
var s=snapshot(),stage=s&&s.analytics?s.analytics:null,groups=stage?stage.groups:[],known=s?s.known:0,done=s?s.done:0,history=s?s.history:[],mistakes=s?s.mistakes:0,daily=s?s.daily:{},goal=s?s.dailyGoal||20:20;
var today=dateKey(new Date()),todayData=daily[today]||{attempts:0,correct:0},week=0,streak=0;
for(var i=0;i<7;i++){var d=new Date();d.setDate(d.getDate()-i);var k=dateKey(d);if(daily[k]&&daily[k].attempts)week+=daily[k].attempts;}
for(var j=0;j<365;j++){var z=new Date();z.setDate(z.getDate()-j);var dk=dateKey(z);if(daily[dk]&&daily[dk].attempts)streak++;else if(j>0)break;}
var weak=groups.filter(function(x){return x[1].attempts>0;}).slice().sort(function(a,b){return a[1].correct/Math.max(1,a[1].attempts)-b[1].correct/Math.max(1,b[1].attempts);}).slice(0,3);
var modules=[
{title:"Cloze Practice",key:"ws-cloze-lab-v1",field:"attempted",correct:"correct",unit:"soru"},
{title:"Vocabulary Intelligence",key:"ws-vocab-intelligence-v1",field:"quiz",correct:"correct",unit:"test sorusu"},
{title:"Smart Vocabulary Trainer",key:"ws-smart-vocab-v086",field:"total",correct:null,unit:"tekrar"},
{title:"Listening & Pronunciation",key:null,field:null,correct:null,unit:"ders"},
{title:"Speaking Coach",key:"ws-speaking-coach-v088",field:"count",correct:null,unit:"konuşma"},
{title:"Writing & Grammar",key:"ws-writing-grammar-v089",field:"attempts",correct:"correct",unit:"gramer sorusu"}
];
var external=modules.map(function(m){var d=m.key?local(m.key):null;return{title:m.title,count:d&&m.field?Number(d[m.field]||0):0,correct:d&&m.correct?Number(d[m.correct]||0):0,unit:m.unit};});
var recent=history.slice(-5).reverse();
root.innerHTML='<style>.pli{max-width:1050px}.pli-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:11px}.pli-card{background:linear-gradient(145deg,#172743,#111d36);border:1px solid #293a5d;border-radius:15px;padding:17px;margin:13px 0}.pli-stat{background:#14223d;border:1px solid #35496c;border-radius:12px;padding:13px}.pli-stat b{display:block;font-size:25px;color:#80e0c0}.pli-muted{font-size:13px;color:#9aaccb}.pli-row{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #293a5d}.pli-bar{height:8px;background:#293a59;border-radius:9px;overflow:hidden;margin:8px 0}.pli-bar i{display:block;height:100%;background:#80e0c0}.pli-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}.pli-actions button{flex:1;min-width:130px}.pli-tag{display:inline-block;background:#203553;border-radius:18px;padding:4px 9px;font-size:12px;margin:3px}.pli-warning{color:#ffd18a}.pli-empty{padding:12px;background:#0c1930;border-radius:10px}.pli-table{width:100%;border-collapse:collapse}.pli-table td,.pli-table th{text-align:left;padding:9px;border-bottom:1px solid #293a5d}@media(max-width:600px){.pli-card{padding:14px}}</style><div class="pli"><div class="pli-grid"><div class="pli-stat"><span class="pli-muted">Öğrenilen kelime</span><b>'+known+'</b></div><div class="pli-stat"><span class="pli-muted">Pratik oturumu</span><b>'+done+'</b></div><div class="pli-stat"><span class="pli-muted">Bugünkü soru</span><b>'+todayData.attempts+'</b><span class="pli-muted">Hedef: '+goal+'</span></div><div class="pli-stat"><span class="pli-muted">Aktif seri</span><b>'+streak+' gün</b></div><div class="pli-stat"><span class="pli-muted">Son 7 gün soru</span><b>'+week+'</b></div><div class="pli-stat"><span class="pli-muted">Yanlış defteri</span><b>'+mistakes+'</b></div></div><div class="pli-card"><h2>Bugünkü çalışma önerisi</h2><p class="pli-muted">Öneriler, uygulamadaki mevcut kayıtlarından oluşturulur. Veri olmayan beceriler için seviye tahmini yapılmaz.</p><div class="pli-row"><div><b>1. Zayıf konu çalışması</b><div class="pli-muted">'+(weak.length?esc(weak[0][0])+" · "+Math.round(100*weak[0][1].correct/Math.max(1,weak[0][1].attempts))+"% doğruluk":"Henüz yeterli sınav verisi yok")+'</div></div><button class="btn secondary" id="pli-adaptive">Başla</button></div><div class="pli-row"><div><b>2. Kelime tekrarı</b><div class="pli-muted">Zamanı gelen kelimeleri gözden geçir.</div></div><button class="btn secondary" id="pli-review">Tekrar et</button></div><div class="pli-row"><div><b>3. Günlük soru hedefi</b><div class="pli-muted">'+todayData.attempts+' / '+goal+' soru tamamlandı.</div></div><button class="btn secondary" id="pli-practice">Pratik yap</button></div></div><div class="pli-card"><h2>Konu yeterliliği</h2>'+(groups.length?groups.map(function(x){var g=x[1],pct=g.attempts?Math.round(100*g.correct/g.attempts):0;return '<div class="pli-row"><div style="flex:1"><b>'+esc(x[0])+'</b><div class="pli-muted">'+(g.attempts?pct+'% doğruluk · '+g.attempts+' deneme':'Henüz ölçülmedi')+' · '+g.mastered+'/'+g.total+' ustalaşılan</div><div class="pli-bar"><i style="width:'+pct+'%"></i></div></div><span class="pli-tag">'+(g.attempts?(pct<60?"Öncelikli":pct<80?"Gelişiyor":"İyi"):"Yeni")+'</span></div>';}).join(""):'<p class="pli-empty">Konu performansını görmek için YDS/YÖKDİL soruları çöz.</p>')+'</div><div class="pli-card"><h2>Öğrenme modülleri</h2><div class="pli-grid">'+external.map(function(x){return '<div class="pli-stat"><b>'+x.count+'</b><strong>'+esc(x.title)+'</strong><div class="pli-muted">'+x.unit+(x.correct!==undefined&&x.correct!==0?" · "+x.correct+" doğru":"")+'</div></div>';}).join("")+'</div><p class="pli-muted">Bazı modüllerin kayıtları ayrı tutulur. Sıfır görünen değer, henüz veri oluşmadığı veya modülün bu panelle ölçüm paylaşmadığı anlamına gelebilir.</p></div><div class="pli-card"><h2>Son sınavlar</h2>'+(recent.length?recent.map(function(x){return '<div class="pli-row"><span>'+esc(String(x.date||"").slice(0,10))+' · '+esc(x.field||"Genel")+'</span><b>'+x.score+'/'+x.total+' · %'+Math.round(100*x.score/x.total)+'</b></div>';}).join(""):'<p class="pli-muted">Henüz sınav geçmişi bulunmuyor.</p>')+'</div><div class="pli-actions"><button class="btn" id="pli-exam">YDS / YÖKDİL denemesi</button><button class="btn secondary" id="pli-plan">Çalışma planım</button><button class="btn secondary" id="pli-progress">İlerleme raporu</button></div></div>';
document.getElementById("pli-adaptive").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("exam");});
document.getElementById("pli-review").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("review");});
document.getElementById("pli-practice").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("practice");});
document.getElementById("pli-exam").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("exam");});
document.getElementById("pli-plan").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("plan");});
document.getElementById("pli-progress").addEventListener("click",function(){if(window.WordSpringBridge)window.WordSpringBridge.go("progress");});
}
})();
