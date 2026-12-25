(function(root){
"use strict";
const packs={
yds:[["mitigate","hafifletmek"],["substantial","kayda değer"],["inevitable","kaçınılmaz"],["undermine","zayıflatmak"],["convey","iletmek"],["retain","korumak"],["allocate","tahsis etmek"],["emerge","ortaya çıkmak"],["justify","gerekçelendirmek"],["constraint","kısıt"]],
fen:[["conductivity","iletkenlik"],["attenuation","zayıflama"],["threshold","eşik"],["tensile strength","çekme dayanımı"],["thermal expansion","ısıl genleşme"],["corrosion","korozyon"],["yield","verim"],["amplify","yükseltmek"],["displacement","yer değiştirme"],["permeability","geçirgenlik"]],
saglik:[["incidence","insidans"],["prevalence","prevalans"],["susceptibility","duyarlılık"],["adverse effect","istenmeyen etki"],["onset","başlangıç"],["exacerbation","alevlenme"],["remission","remisyon"],["impairment","işlev bozukluğu"],["screening","tarama"],["prognosis","prognoz"]],
sosyal:[["inequality","eşitsizlik"],["governance","yönetişim"],["migration","göç"],["heritage","miras"],["legislation","mevzuat"],["literacy","okuryazarlık"],["urbanization","kentleşme"],["cohesion","bütünleşme"],["disparity","eşitsizlik"],["livelihood","geçim kaynağı"]]
};
const data=Object.fromEntries(Object.entries(packs).map(([k,rows])=>[k,rows.map(([word,tr])=>({word,tr,source:"WordSpring curated "+k}))]));
if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringAcademicPacksV2=data;
})(typeof globalThis!=="undefined"?globalThis:this);
