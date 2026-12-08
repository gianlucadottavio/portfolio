const f=document.querySelectorAll('.filters button'),c=document.querySelectorAll('.card[data-cat]');
const em=document.querySelector('.empty'),sel=b=>{f.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;c.forEach(k=>{const h=!k.dataset.cat.includes(b.dataset.f);k.hidden=h;if(!h)n++});if(em)em.hidden=n>0;const g=document.querySelector('.grid');if(g){const m=b.dataset.f==='motion';g.classList.toggle('masonry',m);if(m){const a=[...c].filter(k=>k.dataset.cat.includes('motion'));for(let i=a.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[a[i],a[r]]=[a[r],a[i]]}a.forEach(k=>g.appendChild(k))}}};
f.forEach(b=>b.addEventListener('click',()=>sel(b)));if(f.length)sel(f[0]);
document.querySelectorAll('.track').forEach(t=>[...t.children].forEach(c=>{const n=c.cloneNode(true);n.alt='';n.setAttribute('aria-hidden','true');t.appendChild(n)}));
/* Carosello hero: le card stanno su un anello 3D visto dall'interno. Ogni card ruota sull'asse Y in base alla sua posizione sull'anello,
   quindi inclinazione e distanze sono coerenti e le card non si sovrappongono. Nessuna pausa al passaggio del mouse (evita i blocchi). */
(()=>{const r=document.querySelector('.rail');if(!r)return;
const o=[...r.children],MAX=o.length*3;
for(let i=o.length;i<MAX;i++){const m=o[i%o.length].cloneNode(true);m.setAttribute('aria-hidden','true');r.appendChild(m)}
const a=[...r.children],rm=matchMedia('(prefers-reduced-motion:reduce)').matches,V=.0385,K=Math.PI/180;
let ang=0,t0=performance.now(),R=900,hw=720,TH=[],W=[];
const lay=()=>{const w=r.clientWidth||innerWidth;hw=w/2;W=a.map(e=>e.offsetWidth||150);const H=a[0].offsetHeight||250,gap=Math.max(28,H*.14),S=W.reduce((s,x)=>s+x+gap,0);let c=0;R=S/(2*Math.PI);TH=W.map(x=>{const t=360*(c+x/2)/S;c+=x+gap;return t});r.style.perspective=R+'px';
a.forEach((e,i)=>{e.style.left='50%';e.style.top='50%';e.style.translate='none';e.style.marginLeft=-W[i]/2+'px';e.style.marginTop=-e.offsetHeight/2+'px'})};
const hide=e=>{if(e.style.visibility!=='hidden'){e.style.visibility='hidden';const v=e.querySelector('video');v&&v.pause()}};
const draw=t=>{const dt=Math.max(0,Math.min(50,t-t0));t0=t;if(!rm)ang=(ang+V*dt/R/K)%360;
for(let i=0;i<MAX;i++){const e=a[i];const p=(((TH[i]-ang)%360)+540)%360-180,q=p*K,c=Math.cos(q);
if(Math.abs(p)>68||Math.abs(R*Math.tan(q))>hw+W[i]*.6/c){hide(e);continue}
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

(()=>{const box=document.querySelector('.hero2 .logos');const t=box&&box.querySelector('.track');if(!t)return;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;t.style.animation='none';
let x=0,v=0,half=0,drag=false,lx=0,lt=0,hov=false;const BASE=-.045;const meas=()=>{half=t.scrollWidth/2};meas();addEventListener('resize',meas);addEventListener('load',meas);
let tp=performance.now();const tick=n=>{const dt=Math.min(50,n-tp);tp=n;if(!drag){const target=rm?0:BASE*(hov?.35:1);v+=(target-v)*Math.min(1,dt*.0035);x+=v*dt}
if(half){while(x<=-half)x+=half;while(x>0)x-=half}t.style.transform='translate3d('+x+'px,0,0)';requestAnimationFrame(tick)};requestAnimationFrame(tick);
box.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;lt=performance.now();v=0;try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{if(!drag){hov=e.pointerType==='mouse';return}const n=performance.now(),dx=e.clientX-lx,d=Math.max(1,n-lt);x+=dx;v=.6*v+.4*(dx/d);lx=e.clientX;lt=n});
const up=()=>{drag=false;v=Math.max(-2.2,Math.min(2.2,v))};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
box.addEventListener('pointerleave',()=>{hov=false});
box.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();v=Math.max(-2.2,Math.min(2.2,v-e.deltaX*.02))}},{passive:false});
})();

(()=>{const m=document.querySelector('main');if(!m)return;if(!m.id)m.id='main';if(document.querySelector('.skip'))return;const a=document.createElement('a');a.className='skip';a.href='#main';a.textContent=(window.LANG==='en'||document.documentElement.lang==='en')?'Skip to content':'Vai al contenuto';document.body.insertBefore(a,document.body.firstChild);document.addEventListener('langchange',()=>{a.textContent=window.LANG==='en'?'Skip to content':'Vai al contenuto'})})();

/* About: split in lettere + reveal scrub con blur (stile Bending Spoons) */
document.querySelectorAll('.about .abt-txt p').forEach(p=>{
const src={it:p.innerHTML,en:p.dataset.en||p.innerHTML};
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let L=[],raf=0;
const build=()=>{const t=document.createElement('div');t.innerHTML=src[window.LANG==='en'?'en':'it'];
const walk=(n,out)=>{n.childNodes.forEach(c=>{if(c.nodeType===3){c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){out.appendChild(document.createTextNode(' '));return}
const ws=document.createElement('span');ws.className='w';[...w].forEach(ch=>{const l=document.createElement('span');l.className='l';l.textContent=ch;l.setAttribute('aria-hidden','true');ws.appendChild(l)});out.appendChild(ws)})}
else if(c.nodeType===1){const e=c.cloneNode(false);walk(c,e);out.appendChild(e)}})};
const f=document.createDocumentFragment();walk(t,f);const label=t.textContent;p.textContent='';p.appendChild(f);p.setAttribute('aria-label',label);p.classList.add('split');L=[...p.querySelectorAll('.l')];upd()};
const upd=()=>{raf=0;if(!L.length)return;const vh=innerHeight,r=p.getBoundingClientRect();
const a=vh*.92,b=vh*.4;let pr=(a-r.top)/((a-b)+r.height);pr=Math.max(0,Math.min(1,pr));
const n=L.length,K=Math.max(14,n*.12),x=pr*(n+K);
for(let i=0;i<n;i++){const t=Math.max(0,Math.min(1,(x-i)/K));const s=L[i].style;s.opacity=t.toFixed(3);s.filter=t>=1?'none':'blur('+((1-t)*14).toFixed(1)+'px)'}};
const q=()=>{if(!raf)raf=requestAnimationFrame(upd)};
if(rm){return}
build();addEventListener('scroll',q,{passive:true});addEventListener('resize',q);document.addEventListener('langchange',build)});

/* è per te se…: spotlight col cursore + linea in ingresso */
(()=>{document.querySelectorAll('#per-chi .pains article').forEach(a=>{a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')});a.tabIndex=0});
if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.6});document.querySelectorAll('#per-chi .pains article').forEach(a=>io.observe(a))})();

/* Motion: lightbox con player completo */
(()=>{const g=document.querySelector('.grid');if(!g)return;let box,vid,cap,closeB,last;
const build=()=>{box=document.createElement('div');box.className='lbx';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
box.innerHTML="<button class='lbx-x' type='button' aria-label='Chiudi'>&times;</button><figure><video controls playsinline></video><figcaption></figcaption></figure>";
document.body.appendChild(box);vid=box.querySelector('video');cap=box.querySelector('figcaption');closeB=box.querySelector('.lbx-x');
box.addEventListener('click',e=>{if(e.target===box||e.target===closeB||e.target.tagName==='FIGURE')close()});
document.addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){e.preventDefault();(document.activeElement===closeB?vid:closeB).focus()}})};
const close=()=>{vid.pause();vid.removeAttribute('src');vid.load();box.hidden=true;document.documentElement.classList.remove('lbx-open');last&&last.focus&&last.focus()};
const open=card=>{if(!box)build();const v=card.querySelector('video');const src=v.querySelector('source').src;
g.querySelectorAll('video').forEach(x=>x.pause());
vid.poster=v.poster;vid.src=src;cap.textContent=(card.querySelector('h3')||{}).textContent||'';closeB.setAttribute('aria-label',window.LANG==='en'?'Close':'Chiudi');
box.hidden=false;document.documentElement.classList.add('lbx-open');last=card.querySelector('.ph');closeB.focus();vid.play().catch(()=>{})};
g.addEventListener('click',e=>{const card=e.target.closest('.card[data-cat~=motion],.card[data-cat=motion]');if(!card||!card.querySelector('video'))return;if(e.target.closest('button,a'))return;if(!e.target.closest('.ph'))return;open(card)});
g.querySelectorAll('.card[data-cat=motion] .ph').forEach(p=>{p.style.cursor='zoom-in';p.tabIndex=0;p.setAttribute('role','button');p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(p.closest('.card'))}})})})();
