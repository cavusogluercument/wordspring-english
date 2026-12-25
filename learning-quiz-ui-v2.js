(function(){
"use strict";
const q=window.WordSpringQuizV2,c=window.WordSpringCatalogV2,nav=document.getElementById("nav"),root=document.getElementById("content");
if(!q||!c||!nav||!root)return;
const pool=c.catalog(window.WordSpringOxfordTerms,window.WordSpringImportedTerms),key="ws-quiz-mistakes-v2";let mistakes={};try{mistakes=JSON.parse(localStorage.getItem(key)||"{}")||{};}catch{}
const button=document.createElement("button");button.textContent="Kelime Testleri 2.0";nav.append(button);
function add(parent,tag,text){const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;}
function act(parent,text,fn){const b=add(parent,"button",text);b.type="button";b.onclick=fn;return b;}
function save(panel){try{localStorage.setItem(key,JSON.stringify(mistakes));}catch{add(panel,"p","Yanlışlar kaydedilemedi.");}}
function panel(){root.replaceChildren();const p=add(root,"section","");p.style.cssText="max-width:760px;margin:auto;padding:16px;display:grid;gap:12px";return p;}
function home(){const p=panel();add(p,"h2","Kelime Testleri");add(p,"p","Yanlışlar defteri: "+Object.keys(mistakes).length+" kelime");act(p,"10 soruluk test",()=>start(pool));act(p,"Yanlışları tekrar et",()=>start(pool.filter(w=>mistakes[w.word])));act(p,"Eşleştirme",match);}
function start(source){const items=q.shuffle(source).slice(0,10).map(w=>q.question(w,pool)).filter(Boolean);let i=0,score=0;function render(){const p=panel();if(i>=items.length){add(p,"h2",items.length?"Sonuç: "+score+"/"+items.length:"Çalışılacak soru yok.");act(p,"Menüye dön",home);return;}const item=items[i];add(p,"p",(i+1)+"/"+items.length);add(p,"h2",item.word);const buttons=[];for(const option of item.options){buttons.push(act(p,option,()=>{buttons.forEach(b=>b.disabled=true);if(option===item.answer){score++;delete mistakes[item.word];add(p,"p","Doğru!");}else{mistakes[item.word]=(mistakes[item.word]||0)+1;add(p,"p","Doğru cevap: "+item.answer);}save(p);act(p,"Sonraki",()=>{i++;render();});}));}}render();}
function match(){const p=panel(),m=q.matching(pool);add(p,"h2","Kelime eşleştirme");const fields=[];for(const word of m.words){const label=add(p,"label",word);const s=add(label,"select","");const placeholder=add(s,"option","Anlam seç");placeholder.value="";for(const option of m.options){const o=add(s,"option",option);o.value=option;}fields.push([word,s]);}const check=act(p,"Kontrol et",()=>{let score=0;for(const [word,s] of fields){s.disabled=true;if(s.value===m.pairs[word]){score++;delete mistakes[word];}else{mistakes[word]=(mistakes[word]||0)+1;add(p,"p",word+": "+m.pairs[word]);}}check.disabled=true;add(p,"p",score+"/"+fields.length+" doğru");save(p);act(p,"Menüye dön",home);});}
button.onclick=()=>{nav.querySelectorAll("button").forEach(b=>b.classList.remove("active"));button.classList.add("active");const t=document.getElementById("title");if(t)t.textContent="Kelime Testleri";home();};
})();
