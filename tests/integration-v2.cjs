const fs=require("node:fs"),a=require("node:assert/strict"),vm=require("node:vm");const html=fs.readFileSync("index.html","utf8"),sw=fs.readFileSync("sw.js","utf8");const core=JSON.parse(sw.match(/const CORE=(\[[^\]]*\])/)[1]);for(const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)){if(m[1].includes(":")||m[1].startsWith("//"))continue;const p=m[1].replace(/^\.\//,"");a.ok(fs.existsSync(p),p);a.ok(core.includes("./"+p),"Missing offline dependency "+p);new vm.Script(fs.readFileSync(p,"utf8"),{filename:p});}for(const file of core)a.ok(fs.existsSync(file),file);for(const q of require("../data/grammar-academy-v2.js")){a.ok(q.options[q.answer]);a.ok(q.explanation);}for(const d of require("../data/reading-academy-v2.js"))for(const q of d.questions){a.ok(q.options[q.answer]);a.ok(q.explanation);}console.log("Integration checks passed");

const reading=require("../data/reading-academy-v2.js"),grammar=require("../data/grammar-academy-v2.js"),context=require("../data/academic-context-v2.js"),stories=require("../data/memory-stories-v2.js"),families=require("../data/word-families-v2.js");
a.ok(reading.length>=18);a.equal(new Set(reading.map(d=>d.id)).size,reading.length);
for(const d of reading){a.ok(d.passage.trim());a.ok(Object.keys(d.glossary).length);for(const q of d.questions){a.equal(new Set(q.options).size,q.options.length);a.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);}}
a.ok(grammar.length>=100);for(const q of grammar){a.ok(q.rule&&q.prompt);a.equal(new Set(q.options).size,q.options.length);a.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);}
for(const [name,entries,min] of [["context",context,114],["stories",stories,36],["families",families,36]]){a.ok(Object.keys(entries).length>=min,name);for(const [word,row] of Object.entries(entries)){a.ok(word.trim()&&row.example?.trim()&&row.translation?.trim()&&row.collocation?.trim(),name+" "+word);if(name==="stories")a.ok(row.story&&row.symbol);if(name==="families")a.ok(Array.isArray(row.family)&&row.family.length>=2);}}
console.log("Expanded content integrity checks passed");

const packs=require("../data/academic-packs-v2.js");const unique=new Set(Object.values(packs).flat().map(x=>x.word.trim().toLowerCase()));a.ok(unique.size>=524,"Academic vocabulary milestone");a.ok(reading.reduce((n,d)=>n+d.questions.length,0)>=51);for(const category of ["Fen","Sağlık","Sosyal"])a.ok(reading.filter(d=>d.category===category).length>=6,category);a.equal(new Set(grammar.map(q=>q.prompt)).size,grammar.length);console.log("Stage 81 content milestones passed");

const pilot=require("../data/exam-practice-osym-v2.json");a.ok(pilot.length>=12);for(const field of ["YDS","Fen","Sağlık","Sosyal"])a.ok(pilot.filter(q=>q.field===field).length>=3);for(const q of pilot){a.equal(q.options.length,5);a.equal(new Set(q.options).size,5);a.ok(q.options.includes(q.answer)&&q.explanation&&q.word); }a.ok(core.includes("./data/exam-practice-osym-v2.json"));console.log("Exam pilot checks passed");

a.ok(pilot.length>=57);a.equal(new Set(pilot.map(q=>q.word.trim())).size,pilot.length);const groups=new Map();for(const q of pilot){a.ok(["YDS","Fen","Sağlık","Sosyal"].includes(q.field));a.ok(["B1","B2","C1"].includes(q.level));if(q.group){if(!groups.has(q.group))groups.set(q.group,[]);groups.get(q.group).push(q);}}for(const [id,rows] of groups){const n=id.startsWith("cloze-")?5:rows[0].field==="YDS"?4:3;a.equal(rows.length,n,id);a.deepEqual(rows.map(q=>q.blank).sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i+1));a.equal(new Set(rows.map(q=>q.field)).size,1);a.equal(new Set(rows.map(q=>q.word.split("\n\n")[0])).size,1);}console.log("Exam group integrity passed");

const builder=require("../learning-exam-builder-v2.js");for(const field of ["YDS","Fen","Sağlık","Sosyal"]){const plan=builder.build(pilot,field);a.ok(plan.questions.length>=25);a.ok(plan.questions.every(q=>q.field===field));a.equal(Object.values(plan.counts).reduce((a,b)=>a+b,0),plan.questions.length);a.equal(plan.minutes,Math.ceil(plan.questions.length*2.25));a.equal(plan.full,plan.questions.length===80);for(const group of new Set(plan.questions.filter(q=>q.group).map(q=>q.group))){const indices=plan.questions.map((q,i)=>q.group===group?i:-1).filter(i=>i>=0);a.equal(indices.at(-1)-indices[0]+1,indices.length);}}a.equal(builder.build(pilot,"Tümü").questions.length,0);

const analysis=require("../learning-exam-analysis-v2.js");const report=analysis.analyze({score:60,correct:15,wrong:8,blank:2,categories:{Kelime:{correct:3,wrong:5,blank:2},Gramer:{correct:12,wrong:3,blank:0}}},90,60);a.equal(report.fullExamTarget,72);a.equal(report.needed,8);a.equal(report.gap,30);a.equal(report.plan.reduce((n,c)=>n+c.minutes,0),60);a.equal(report.plan[0].name,"Kelime");a.ok(report.limited);console.log("Personal exam analysis checks passed");

 // Stage 105.6 regression checks
 a.equal(pilot.length,320);
 for(const field of ["YDS","Fen","Sağlık","Sosyal"]){a.equal(pilot.filter(q=>q.field===field).length,80);const plan=builder.build(pilot,field);a.equal(plan.questions.length,80);a.equal(plan.minutes,180);a.ok(plan.full);}
 const normalize=s=>s.trim().toLowerCase().replace(/\s+/g," ");
 a.equal(new Set(pilot.map(q=>normalize(q.word))).size,320);
 for(const q of pilot)a.equal(new Set(q.options.map(normalize)).size,5);
 for(const w of ["dysuria","correlation","confer","joule heating","draw an inference","assess clinical severity"])a.ok(context[w]?.example&&context[w]?.translation,w);
 for(const w of ["vary","consistent","valid","precise","efficient","stable","immune"]){a.ok(families[w]?.morphology,w);a.equal(new Set(families[w].family).size,4);}
 a.equal(context.jaundice.synonym,"icterus");a.equal(context.disclose.antonym,"conceal");
 const quiz=require("../learning-context-quiz-v2.js");
 for(const mode of ["cloze","collocation"]){const qs=quiz.questions(context,mode,()=>0.5);a.ok(qs.some(q=>q.word==="draw an inference"),mode);}
 console.log("Stage 105.6 regression checks passed");

const trend=analysis.trend([{label:"Fen",score:60},{label:"YDS",score:99},{label:"Fen",score:80}],"Fen");a.deepEqual(trend,{count:2,scores:[60,80],latest:80,best:80,average:70,change:20});a.equal(analysis.trend([],"Fen").latest,null);a.deepEqual(analysis.targets({score:60,correct:48,wrong:32,blank:0}).map(x=>[x.target,x.fullExamTarget,x.needed]),[[70,56,8],[80,64,16],[90,72,24]]);console.log("Stage 106.1 trends passed");
