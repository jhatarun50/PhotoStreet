// @ts-nocheck
(() => {
const h=document.documentElement,q=new URLSearchParams(location.search).get('tier');
let tier=2;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)tier=0;
const locked=q?.length===1&&q<='2';if(locked)tier=+q;
h.dataset.tier=tier;window.__psTier=tier;
setTimeout(()=>!document.querySelector('.is-visible,.view-tl')&&h.classList.add('reveal-all'),2500);
})();
