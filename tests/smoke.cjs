const fs=require('node:fs');const assert=require('node:assert/strict');const html=fs.readFileSync('index.html','utf8');const script=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');const nodes=new Map();const document={querySelector(k){if(!nodes.has(k))nodes.set(k,{innerHTML:'',textContent:'',value:'',style:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelectorAll(){return []}});return nodes.get(k)},querySelectorAll(){return []},getElementById(k){return this.querySelector('#'+k)}};const localStorage={getItem(){return null},setItem(){}};const window={};new Function('window',fs.readFileSync('data/oxford-3000-en-tr.js','utf8'))(window);new Function('window',fs.readFileSync('data/english-turkish-1000.js','utf8'))(window);const run=new Function('document','localStorage','fetch','window','assert','fs',script+`
firstLesson=JSON.parse(fs.readFileSync('data/book-1-unit-1.json','utf8'));
const audit=vocabularyAudit();assert.equal(audit.total,audit.single+audit.expressions);assert.ok(audit.single>=4000,'Expected at least 4000 unique single-word entries, got '+audit.single);assert.equal(new Set(allReviewWords().map(w=>w.word.normalize('NFKC').trim().toLowerCase().replace(/\\s+/g,' '))).size,audit.total);console.log('Vocabulary audit:',JSON.stringify(audit));
const pages=['smartLearning','engineeringAcademy','medicalAcademy','mistakeAcademy','masterAcademy','phraseAcademy','wordFormation','advancedGrammar','sentenceAcademy','clozeAcademy','paragraphAcademy','translation','connectors','academic','placement','exam','home','books','units','vocab','practice','grammar','reading','listening','writing','speaking','review','dictionary','plan','progress'];
for(const p of pages){page=p;render();assert.ok(document.querySelector('#content').innerHTML.length,p);}
assert.ok(examQuestions.length>=80);
assert.equal(smartTasks().reduce((s,t)=>s+t.minutes,0),smartMinutes());
assert.equal(masterSettings().target,70);
page='masterAcademy';render();assert.match(document.querySelector('#content').innerHTML,/56 doğru/);
for(const q of examQuestions){assert.ok(Number.isInteger(q.c)&&q.c>=0&&q.c<q.a.length,q.q);}
page='sentenceAcademy';sentenceReset();sentencePick(sentenceChoices.indexOf(sentenceRows[0][2]));assert.equal(sentenceScore,1);
page='clozeAcademy';clozeSelect(0);clozePick(0,clozeOptions[0].indexOf(clozeSets[0].qs[0][0]));assert.equal(Object.keys(clozeAnswers).length,1);
page='phraseAcademy';phraseStart('Collocation');assert.equal(phrasePool.length,5);phrasePick(phraseOptions.indexOf(phrasePool[0][4][0]));assert.equal(phraseScore,1);
console.log('25 page smoke tests, exam answer indices and 3 quiz interactions passed');
`);run(document,localStorage,()=>new Promise(()=>{}),window,assert,fs);
