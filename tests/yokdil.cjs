const fs=require('node:fs'),assert=require('node:assert/strict');
const window={};new Function('window',fs.readFileSync('data/yokdil-fen-set1.js','utf8'))(window);
const set=window.WordSpringFenSet;
const want={vocabulary:6,grammar:14,cloze:10,completion:11,translation:12,reading:15,paragraph:6,irrelevant:6};
const seen=new Set();
for(const [type,count] of Object.entries(want)){
  const items=set[type].flatMap(r=>r.passage?r.items.map(i=>[r.passage+i[0],i[1],i[2]]):[r]);
  assert.equal(items.length,count,type);
  for(const [q,a,why] of items){assert.equal(new Set(a).size,5,q);assert.ok(why);assert.ok(!seen.has(q),q);seen.add(q)}
}
assert.equal(seen.size,80);
console.log('YÖKDİL set: 80 questions, official type distribution, 5 unique options each.');
