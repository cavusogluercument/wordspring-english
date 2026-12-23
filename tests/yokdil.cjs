const fs=require('node:fs'),assert=require('node:assert/strict');
const window={};new Function('window',fs.readFileSync('data/yokdil-fen-set1.js','utf8'))(window);
new Function('window',fs.readFileSync('data/yds-set1.js','utf8'))(window);
const exams={
  WordSpringFenSet:{vocabulary:6,grammar:14,cloze:10,completion:11,translation:12,reading:15,paragraph:6,irrelevant:6},
  WordSpringYdsSet:{vocabulary:6,grammar:10,cloze:10,completion:10,dialogue:5,paragraph:4,translation:6,reading:20,restatement:4,irrelevant:5}
};
const seen=new Set();
for(const [name,want] of Object.entries(exams)){
  let total=0;
  for(const [type,count] of Object.entries(want)){
    const items=window[name][type].flatMap(r=>r.passage?r.items.map(i=>[r.passage+i[0],i[1],i[2]]):[r]);
    assert.equal(items.length,count,name+' '+type);total+=count;
    for(const [q,a,why] of items){assert.equal(new Set(a).size,5,q);assert.ok(why);assert.ok(!seen.has(q),q);seen.add(q)}
  }
  assert.equal(total,80,name);
}
console.log('YÖKDİL and YDS sets: 80 questions each, official type distribution, 5 unique options.');
