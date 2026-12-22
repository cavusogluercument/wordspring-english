const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync('personal-learning-intelligence.js','utf8');
const nodes=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{id,innerHTML:'',textContent:'',classList:{add(){},remove(){}},addEventListener(type,fn){this['on_'+type]=fn;},querySelectorAll(){return[];},appendChild(child){this.children=(this.children||[]).concat(child);}});return nodes.get(id);}
const document={getElementById(id){return id==='personal-learning-nav'?(nav.children||[]).find(x=>x.id===id)||null:node(id);},createElement(){return node('created-'+nodes.size);},querySelectorAll(){return[];}};
const nav=node('nav'),root=node('content');
const store={
'ws-cloze-lab-v1':JSON.stringify({attempted:10,correct:7}),
'ws-vocab-intelligence-v1':JSON.stringify({quiz:8,correct:6}),
'ws-smart-vocab-v086':JSON.stringify({total:12}),
'ws-speaking-coach-v088':JSON.stringify({count:3}),
'ws-writing-grammar-v089':JSON.stringify({attempts:5,correct:4})
};
const localStorage={getItem(k){return store[k]||null;}};
const bridge={snapshot(){return{known:42,done:8,history:[{date:'2026-12-20',field:'Reading',score:16,total:20}],mistakes:4,daily:{'2026-12-22':{attempts:15,correct:11}},dailyGoal:20,analytics:{groups:[['Grammar',{total:10,attempts:5,correct:2,mastered:1,due:3}],['Reading',{total:8,attempts:4,correct:3,mastered:2,due:1}]]}}},go(p){bridge.lastPage=p;}};
const context={document,localStorage,window:{WordSpringBridge:bridge},Date,Math,JSON,String,Number,Object,Array};
vm.runInNewContext(source,context);
assert.ok(nav.children&&nav.children.some(x=>x.id==='personal-learning-nav'),'navigation entry added');
nav.children.find(x=>x.id==='personal-learning-nav').on_click();
assert.match(node('title').textContent,/Personal Learning Intelligence/);
assert.match(root.innerHTML,/42/);
assert.match(root.innerHTML,/Grammar/);
assert.match(root.innerHTML,/Reading/);
node('pli-adaptive').on_click();assert.equal(bridge.lastPage,'exam');
node('pli-review').on_click();assert.equal(bridge.lastPage,'review');
node('pli-plan').on_click();assert.equal(bridge.lastPage,'plan');
console.log('Personal Learning Intelligence smoke test passed: initialization, dashboard rendering, snapshot metrics and navigation actions.');
