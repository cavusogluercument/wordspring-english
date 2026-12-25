/* WordSpring v2 — independent learning engine */
(function(root){
"use strict";
function day(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
function after(date,n){const d=new Date(date.getTime());d.setDate(d.getDate()+n);return day(d);}
function levels(words,size=10){if(!Number.isInteger(size)||size<1)throw new RangeError("Invalid level size");const seen=new Set(),unique=[];for(const w of words){const key=String(Array.isArray(w)?w[0]:w.word||"").trim().toLowerCase();if(key&&!seen.has(key)){seen.add(key);unique.push(w);}}return Array.from({length:Math.ceil(unique.length/size)},(_,i)=>unique.slice(i*size,(i+1)*size));}
function answer(previous,correct,date=new Date()){const p=previous||{},today=day(date);let days=Array.isArray(p.days)?[...new Set(p.days)]:[];if(correct){if(!days.includes(today))days.push(today);}else{days=[];}const mastered=days.length>=3;return {days,mastered,due:after(date,correct?(mastered?7:1):0),attempts:(p.attempts||0)+1,correct:(p.correct||0)+(correct?1:0)};}
function due(card,date=new Date()){return !card||!card.due||card.due<=day(date);}
function progress(cards){const total=cards.length,mastered=cards.filter(c=>c&&c.mastered).length;return {total,mastered,percent:total?Math.round(mastered/total*100):0};}
const api={day,levels,answer,due,progress};if(typeof module==="object"&&module.exports)module.exports=api;else root.WordSpringLearningV2=api;
})(typeof globalThis!=="undefined"?globalThis:this);
