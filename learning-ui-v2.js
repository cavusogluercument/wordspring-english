(function(){
"use strict";
const e=window.WordSpringLearningV2,c=window.WordSpringCatalogV2,nav=document.getElementById("nav"),root=document.getElementById("content");
if(!e||!c||!nav||!root)return;
const levels=c.build(e,window.WordSpringOxfordTerms,window.WordSpringImportedTerms,...Object.values(window.WordSpringAcademicPacksV2||{}));
const key="ws-learning-v2";let state={};try{state=JSON.parse(localStorage.getItem(key)||"{}")||{};}catch{}
let level=0,index=0,revealed=false;
const button=document.createElement("button");button.textContent="Kelime Akademisi 2.0";nav.append(button);
function node(tag,text,parent){const n=document.createElement(tag);n.textContent=text;parent.append(n);return n;}
function action(text,parent,fn){const b=node("button",text,parent);b.type="button";b.onclick=fn;return b;}
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{node("p","İlerleme bu cihazda kaydedilemedi.",root);}}
function render(){
root.replaceChildren();const panel=node("section","",root);panel.style.cssText="max-width:760px;margin:auto;padding:16px;display:grid;gap:16px";
node("h2","Kelime Akademisi",panel);const stats=window.WordSpringStatsV2;if(stats){const s=stats.summary();node("p","Bugün: "+s.today.attempts+"/"+s.goal+" · XP: "+s.totals.xp+" · Seri: "+s.streak+" gün",panel);node("p","Rozetler: "+(s.badges.join(", ")||"Henüz yok"),panel);const goal=node("select","",panel);goal.setAttribute("aria-label","Günlük hedef");for(const n of [10,20,30,50,100]){const o=node("option",n+" kelime işlemi/gün",goal);o.value=n;}goal.value=s.goal;goal.onchange=()=>{stats.setGoal(Number(goal.value));render();};}
const all=levels.flat();const p=e.progress(all.map(w=>state[w.word]));node("p",p.mastered+" / "+p.total+" öğrenildi (%"+p.percent+")",panel);
if(!levels.length){node("p","Kelime verisi bulunamadı.",panel);return;}
const select=node("select","",panel);select.setAttribute("aria-label","Öğrenme bölümü");levels.forEach((l,i)=>{const o=node("option","Bölüm "+(i+1)+" · "+l.length+" kelime",select);o.value=i;});select.value=level;select.onchange=()=>{level=Number(select.value);index=0;revealed=false;render();};
const due=levels[level].filter(w=>e.due(state[w.word]));if(!due.length){node("p","Bu bölümün bugünkü tekrarları tamamlandı.",panel);return;}
index=index%due.length;const w=due[index];node("p",due.length+" kelime tekrar bekliyor",panel);node("h1",w.word,panel);
action("Telaffuzu dinle",panel,()=>{if("speechSynthesis" in window){const u=new SpeechSynthesisUtterance(w.word);u.lang="en-US";speechSynthesis.speak(u);}else node("p","Tarayıcı sesli okumayı desteklemiyor.",panel);});
if(!revealed){action("Anlamı göster",panel,()=>{revealed=true;render();});}else{node("h3",w.meanings.join(" · "),panel);const ctx=(window.WordSpringAcademicContextV2||{})[w.word];if(ctx){node("p",ctx.example,panel);node("p",ctx.translation,panel);node("p","Kalıp: "+ctx.collocation,panel);if(ctx.synonym)node("p","Yakın anlam: "+ctx.synonym,panel);}const story=(window.WordSpringMemoryStoriesV2||{})[w.word];if(story){node("h2",story.symbol,panel);node("p",story.story,panel);node("p",story.example,panel);node("p",story.translation,panel);node("p","Eş anlam: "+story.synonyms,panel);if(story.antonyms)node("p","Zıt anlam: "+story.antonyms,panel);node("p","Kalıp: "+story.collocation,panel);}for(const correct of [false,true])action(correct?"Bildim":"Bilemedim",panel,()=>{state[w.word]=e.answer(state[w.word],correct);window.WordSpringStatsV2?.record(correct);revealed=false;if(!correct)index++;render();save();});}
action("Sonraki kelime",panel,()=>{index++;revealed=false;render();});
}
button.onclick=()=>{nav.querySelectorAll("button").forEach(b=>b.classList.remove("active"));button.classList.add("active");const title=document.getElementById("title");if(title)title.textContent="Kelime Akademisi";render();};
})();
