(function(root){
"use strict";
function catalog(...sources){
 const map=new Map();
 for(const source of sources){if(!Array.isArray(source))continue;
 for(const row of source){if(!row||typeof row.word!=="string"||typeof row.tr!=="string")continue;
 const word=row.word.trim().toLowerCase(),tr=row.tr.trim();if(!word||!tr)continue;
 const old=map.get(word);
 if(old){if(!old.meanings.includes(tr))old.meanings.push(tr);if(row.source&&!old.sources.includes(row.source))old.sources.push(row.source);if(!old.level&&row.level)old.level=row.level;}
 else map.set(word,{word,tr,meanings:[tr],level:row.level||"",pos:row.pos||"",sources:row.source?[row.source]:[]});
 }}
 return [...map.values()];
}
function build(engine,...sources){return engine.levels(catalog(...sources),10);}
const api={catalog,build};if(typeof module==="object"&&module.exports)module.exports=api;else root.WordSpringCatalogV2=api;
})(typeof globalThis!=="undefined"?globalThis:this);
