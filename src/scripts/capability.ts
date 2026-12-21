// @ts-nocheck
(() => {
const h=document.documentElement,n=navigator,c=n.connection||{},mm=s=>matchMedia(s).matches,q=new URLSearchParams(location.search).get('tier'),m=n.deviceMemory,k=n.hardwareConcurrency;
let tier=2;
if(mm('(prefers-reduced-motion: reduce)')||c.saveData||mm('(prefers-reduced-data: reduce)')||(c.effectiveType||'4g')!=='4g'||m<3||k<3)tier=0;
else if(m<5||k<5||(mm('(pointer: coarse)')&&(m==null||k==null||!c.effectiveType)))tier=1;
try{tier=Math.min(tier,sessionStorage.getItem('ps-tier')??tier)}catch{}
const locked=q?.length===1&&q<='2';if(locked)tier=+q;
const cut=()=>{try{const s=window.__psST;s&&s.getAll().forEach(t=>t.kill());const l=window.__lenis;l&&l.stop&&l.stop()}catch{}document.querySelector('[data-cs-cursor]')?.remove();document.querySelectorAll('video').forEach(v=>v.pause())};
function set(v){if(v===tier)return;tier=v;h.dataset.tier=v;window.__psTier=v;try{sessionStorage.setItem('ps-tier',v)}catch{}cut();dispatchEvent(new CustomEvent('tier:change',{detail:{tier:v}}))}
const down=()=>{if(!locked)set(Math.max(0,tier-1))};
h.dataset.tier=tier;window.__psTier=tier;
setTimeout(()=>!document.querySelector('.is-visible,.view-tl')&&h.classList.add('reveal-all'),2500);
function sample(ms,cb){const d=[];let l=performance.now(),e=l+ms;(function f(t){const x=t-l;l=t;x>0&&x<500&&d.push(x);t<e?requestAnimationFrame(f):cb(d)})(l)}
addEventListener('load',()=>{if(!locked)sample(600,d=>{if(d.length>5){d.sort((a,b)=>a-b);const p=d[d.length*.75|0];window.__ok=p<=20;p>33?set(0):p>20&&down()}})});
try{if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame')){let hits=[];new PerformanceObserver(l=>{l.getEntries().forEach(en=>{if(en.duration>50){const w=performance.now();hits=hits.filter(x=>w-x<2000);hits.push(w);hits.length>=3&&(hits=[],down())}})}).observe({type:'long-animation-frame'})}}catch{}
let on=0;addEventListener('scroll',()=>{if(on||locked)return;on=1;sample(2000,d=>{on=0;d.filter(x=>x>50).length>=3&&down()})},{passive:true});
})();
