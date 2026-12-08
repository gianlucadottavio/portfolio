const f=document.querySelectorAll('.filters button'),c=document.querySelectorAll('.card[data-cat]');
f.forEach(b=>b.addEventListener('click',()=>{f.forEach(x=>x.setAttribute('aria-pressed',x===b));c.forEach(k=>k.hidden=b.dataset.f!=='tutti'&&!k.dataset.cat.includes(b.dataset.f));}));
document.querySelectorAll('.track').forEach(t=>[...t.children].forEach(c=>{const n=c.cloneNode(true);n.alt='';n.setAttribute('aria-hidden','true');t.appendChild(n)}));
/* Carosello hero: le card stanno su un anello 3D visto dall'interno. Ogni card ruota sull'asse Y in base alla sua posizione sull'anello,
   quindi inclinazione e distanze sono coerenti e le card non si sovrappongono. Nessuna pausa al passaggio del mouse (evita i blocchi). */
(()=>{const r=document.querySelector('.rail');if(!r)return;
const o=[...r.children],MAX=24;
for(let i=o.length;i<MAX;i++){const m=o[i%o.length].cloneNode(true);m.setAttribute('aria-hidden','true');r.appendChild(m)}
const a=[...r.children],rm=matchMedia('(prefers-reduced-motion:reduce)').matches,V=.0385,K=Math.PI/180;
let ang=0,t0=performance.now(),N=MAX,D=15,R=900,cw=230,hw=720;
const lay=()=>{const w=r.clientWidth||innerWidth;cw=a[0].offsetWidth||200;R=Math.max(480,w*.62);
const min=(2*Math.atan(cw/(2*R))+Math.max(24,cw*.18)/R)/K;N=Math.max(6,Math.min(MAX,Math.floor(360/min)));D=360/N;hw=w/2;r.style.perspective=R+'px';
a.forEach(e=>{e.style.left='50%';e.style.top='50%';e.style.translate='none';e.style.marginLeft=-cw/2+'px';e.style.marginTop=-e.offsetHeight/2+'px'})};
const hide=e=>{if(e.style.visibility!=='hidden'){e.style.visibility='hidden';const v=e.querySelector('video');v&&v.pause()}};
const draw=t=>{const dt=Math.max(0,Math.min(50,t-t0));t0=t;if(!rm)ang=(ang+V*dt/R/K)%360;
for(let i=0;i<MAX;i++){const e=a[i];if(i>=N){hide(e);continue}
const p=(((i*D-ang)%360)+540)%360-180,q=p*K,c=Math.cos(q);
if(Math.abs(p)>68||Math.abs(R*Math.tan(q))>hw+cw*.6/c){hide(e);continue}
e.style.visibility='visible';if(!rm){const v=e.querySelector('video');v&&v.paused&&v.play().catch(()=>{})}e.style.transform='translateZ('+R+'px) rotateY('+(-p)+'deg) translateZ('+-R+'px)'}
if(!rm)requestAnimationFrame(draw)};
lay();addEventListener('resize',()=>{lay();rm&&draw(performance.now())});
document.addEventListener('visibilitychange',()=>{t0=performance.now()});
requestAnimationFrame(draw)})();
(()=>{const s=document.querySelectorAll('.stat,.rv');if(!s.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;s.forEach(e=>e.classList.add('pre'));const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('pre');o.unobserve(x.target)}}),{threshold:.3});s.forEach(e=>o.observe(e))})();

(()=>{const v=document.querySelectorAll('.grid video,.pd-gallery video');if(!v.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=new IntersectionObserver(es=>es.forEach(x=>{const e=x.target;if(x.isIntersecting){e.play().catch(()=>{})}else e.pause()}),{threshold:.35});v.forEach(e=>o.observe(e))})();

(()=>{const vs=[...document.querySelectorAll('.grid video[data-audio]')];if(!vs.length)return;
const ico=m=>m?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const L=m=>(window.LANG==='en')?(m?'Turn sound on':'Turn sound off'):(m?'Attiva l\u2019audio':'Disattiva l\u2019audio');
const bs=vs.map(v=>{const b=document.createElement('button');b.type='button';b.className='snd';v.parentNode.appendChild(b);
const up=()=>{b.innerHTML=ico(v.muted);b.setAttribute('aria-label',L(v.muted));b.setAttribute('aria-pressed',!v.muted)};
b.up=up;up();
b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const on=v.muted;vs.forEach((x,i)=>{if(x!==v&&!x.muted){x.muted=true;bs[i].up()}});v.muted=!on;if(on&&v.paused)v.play().catch(()=>{});up()});
new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting&&!v.muted){v.muted=true;up()}}),{threshold:.35}).observe(v);return b});
document.addEventListener('langchange',()=>bs.forEach(b=>b.up()))})();

(()=>{const v=document.querySelectorAll('.viz');if(!v.length)return;const o=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)),{threshold:.1});v.forEach(e=>o.observe(e))})();
(()=>{const c=document.getElementById('acar');if(!c)return;const cards=[...c.children];const upd=()=>{const m=c.scrollLeft+c.clientWidth/2;let b=0,d=1e9;cards.forEach((k,i)=>{const x=Math.abs(k.offsetLeft+k.offsetWidth/2-m);if(x<d){d=x;b=i}});cards.forEach((k,i)=>k.classList.toggle('act',i===b))};c.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',upd);upd();const step=()=>cards[0].offsetWidth+parseFloat(getComputedStyle(c).columnGap||24);document.querySelector('.acar-nav .prev').onclick=()=>c.scrollBy({left:-step(),behavior:'smooth'});document.querySelector('.acar-nav .next').onclick=()=>c.scrollBy({left:step(),behavior:'smooth'});c.addEventListener('keydown',e=>{if(e.key==='ArrowRight')c.scrollBy({left:step(),behavior:'smooth'});if(e.key==='ArrowLeft')c.scrollBy({left:-step(),behavior:'smooth'})})})();
