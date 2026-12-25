(function(root){
"use strict";
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function meanings(w){return [...new Set([w.tr,...(w.meanings||[])].filter(Boolean))];}
function question(word,pool,rng=Math.random){const accepted=meanings(word);if(!accepted.length)return null;const wrong=[...new Set(pool.filter(w=>w.word!==word.word&&!meanings(w).some(m=>accepted.includes(m))).flatMap(meanings))].filter(m=>!accepted.includes(m));if(wrong.length<3)return null;return {word:word.word,answer:accepted[0],options:shuffle([accepted[0],...shuffle(wrong,rng).slice(0,3)],rng)};}
function matching(pool,count=5,rng=Math.random){const chosen=[],used=new Set(),words=new Set();for(const w of shuffle(pool,rng)){if(!w.tr||words.has(w.word)||used.has(w.tr))continue;chosen.push(w);used.add(w.tr);words.add(w.word);if(chosen.length===count)break;}return {words:chosen.map(w=>w.word),options:shuffle(chosen.map(w=>w.tr),rng),pairs:Object.fromEntries(chosen.map(w=>[w.word,w.tr]))};}
const api={shuffle,question,matching};if(typeof module==="object"&&module.exports)module.exports=api;else root.WordSpringQuizV2=api;
})(typeof globalThis!=="undefined"?globalThis:this);
