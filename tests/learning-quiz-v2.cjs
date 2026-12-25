const assert=require('node:assert/strict');
const q=require('../learning-quiz-v2.js');
const pool=['a','b','c','d','e'].map((word,i)=>({word,tr:String(i),meanings:[String(i)]}));
const item=q.question(pool[0],pool,()=>0.5);
assert.equal(item.answer,'0');assert.equal(item.options.length,4);assert.equal(new Set(item.options).size,4);assert(item.options.includes(item.answer));
assert.equal(q.question(pool[0],pool.slice(0,2)),null);
const m=q.matching([...pool,{word:'f',tr:'0'}],5,()=>0.5);
assert.equal(m.words.length,5);assert.equal(new Set(m.options).size,5);for(const w of m.words)assert(m.options.includes(m.pairs[w]));
console.log('Quiz v2: PASS');
