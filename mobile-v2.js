(function(){
"use strict";
const nav=document.getElementById("nav"),content=document.getElementById("content");if(!nav||!content)return;
const style=document.createElement("style");style.textContent="@media(max-width:700px){body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}#ws-mobile-bar{display:flex!important}#content button,#content select{min-height:44px}#content input,#content textarea,#content select{font-size:16px}#content{overflow-wrap:anywhere}#ws-mobile-bar button{flex:1;min-width:0;min-height:48px;border:0;background:transparent;color:inherit;font-size:12px;white-space:normal}#ws-mobile-bar button[aria-current=page]{color:#22a06b;font-weight:700}}";document.head.append(style);
const bar=document.createElement("nav");bar.id="ws-mobile-bar";bar.setAttribute("aria-label","Hızlı mobil menü");bar.style.cssText="display:none;position:fixed;bottom:0;left:0;right:0;z-index:1000;background:#101827;color:#fff;border-top:1px solid #475569;padding:4px 4px calc(4px + env(safe-area-inset-bottom,0px));gap:2px";document.body.append(bar);
const items=[["⌂ Ana sayfa",()=>nav.querySelector('[data-p="home"]')],["▤ Kelimeler",()=>find("Kelime Akademisi 2.0")],["✓ Testler",()=>find("Kelime Testleri 2.0")],["▥ Analiz",()=>find("Performans 2.0")]];
function find(label){return Array.from(nav.querySelectorAll("button")).find(b=>b.textContent.trim()===label);}
function sync(){for(const [i,b] of Array.from(bar.children).entries()){const target=items[i][1]();if(target?.classList.contains("active"))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");}}
for(const [label,target] of items){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>{const t=target();if(t){t.click();sync();window.scrollTo(0,0);}};bar.append(b);}
new MutationObserver(sync).observe(nav,{subtree:true,attributes:true,attributeFilter:["class"],childList:true});sync();
})();