(()=>{
const els=[...document.querySelectorAll('body [data-en]')].map(e=>({e,it:e.innerHTML,en:e.dataset.en}));
const lbl=[...document.querySelectorAll('[data-en-label]')].map(e=>({e,it:e.getAttribute('aria-label'),en:e.dataset.enLabel}));
const md=document.querySelector('meta[name=description]'),D0=md?md.content:'',DE=md&&md.dataset.en||D0;
const T0=document.title,TE=document.documentElement.dataset.titleEn||T0.replace('Brand e product designer per founder e startup','Brand and product designer for founders and startups');
const btns=document.querySelectorAll('.lang button');
const set=l=>{const en=l==='en';els.forEach(x=>x.e.innerHTML=en?x.en:x.it);lbl.forEach(x=>x.e.setAttribute('aria-label',en?x.en:x.it));
document.documentElement.lang=l;document.title=en?TE:T0;if(md)md.content=en?DE:D0;
btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));window.LANG=l;
try{localStorage.setItem('lang',l)}catch(_){}document.dispatchEvent(new CustomEvent('langchange'))};
btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.l)));
window.LANG='it';let s='it';try{s=localStorage.getItem('lang')||'it'}catch(_){}
if(s==='en')set('en');
/* menu di navigazione: stile + script caricati su tutte le pagine */
if(!document.querySelector("link[href='menu.css']")){const k=document.createElement('link');k.rel='stylesheet';k.href='menu.css';document.head.appendChild(k)}
const m=document.createElement('script');m.src='menu.js';document.body.appendChild(m);
})();
