const assert=require("node:assert/strict");
const packs=require("../data/academic-packs-v2.js");
const catalog=require("../learning-catalog-v2.js");
assert.deepEqual(Object.keys(packs).sort(),["fen","saglik","sosyal","yds"]);
for(const [name,rows] of Object.entries(packs)){
 assert.ok(rows.length>=30,name+" minimum coverage");
 const seen=new Set();
 for(const row of rows){assert.ok(typeof row.word==="string"&&row.word.trim());assert.ok(typeof row.tr==="string"&&row.tr.trim());const key=row.word.trim().toLowerCase();assert.ok(!seen.has(key),name+": duplicate "+key);seen.add(key);}
}
const all=Object.values(packs).flat(),unique=catalog.catalog(...Object.values(packs));
assert.equal(unique.length,new Set(all.map(x=>x.word.trim().toLowerCase())).size);
console.log("Academic packs:",all.length,"records;",unique.length,"unique headwords/phrases");
