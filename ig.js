(()=>{
/* Link ai post, caroselli o reel di Instagram da mostrare */
const P=[
'https://www.instagram.com/reel/DXoukDFglPl/',
'https://www.instagram.com/reel/DZpZKMAiwHq/',
'https://www.instagram.com/p/DZnGVfogmFR/',
'https://www.instagram.com/p/DZQKRXtAk-J/',
'https://www.instagram.com/reel/DZfgqL3CnKD/',
'https://www.instagram.com/reel/DYAIk0MCw-G/'
];
const s=document.getElementById('social');if(!s)return;
const g=s.querySelector('.gate'),w=s.querySelector('.ig');
g&&g.remove();
if(!P.length){w&&w.remove();return}
const cs=getComputedStyle(w),S=parseFloat(cs.getPropertyValue('--s')),T0=parseFloat(cs.getPropertyValue('--t')),B0=parseFloat(cs.getPropertyValue('--b'));
const W=326*S,RM=326*16/9,us=[],cards=[];let U=T0+B0;
/* U = altezza totale dell'interfaccia Instagram (intestazione + barra), misurata dai reel (video 9:16) e usata per i post.
   La maschera mostra solo l'area del contenuto, riempie il riquadro (9:16 reel, 4:5 post) e lo ingrandisce del 5% per non lasciare bordi dell'interfaccia. */
const place=c=>{const H=c.H||(c.reel?T0+RM+B0:T0+326+B0),h=W*c.r,T=Math.min(T0,U*.5),M=c.reel?RM:Math.max(60,H-U),k=Math.max(W/326,h/M)*1.05;
c.f.style.height=H+'px';c.f.style.transform='translate('+(W/2-163*k)+'px,'+(h/2-(T+M/2)*k)+'px) scale('+k+')'};
P.forEach(u=>{const m=u.match(/instagram\.com\/(p|reel|tv)\/([^\/?#]+)/);if(!m)return;
const el=document.createElement('div');el.className='igc';const reel=m[1]!=='p',r=reel?16/9:5/4;
el.style.width=W+'px';el.style.height=W*r+'px';
const f=document.createElement('iframe');
f.src='https://www.instagram.com/'+m[1]+'/'+m[2]+'/embed/';
f.loading='lazy';f.title='Instagram '+m[1]+' '+m[2];f.setAttribute('scrolling','no');f.setAttribute('frameborder','0');f.allowTransparency=true;
el.appendChild(f);const ph=document.createElement('div');ph.className='phone';ph.innerHTML='<i class="di"></i><i class="hb"></i>';const sc=document.createElement('div');sc.className='scr';sc.appendChild(el);ph.insertBefore(sc,ph.firstChild);w.appendChild(ph);const c={el,f,reel,r,H:0};cards.push(c);place(c)});
addEventListener('message',e=>{if(e.origin!=='https://www.instagram.com')return;
try{const d=typeof e.data==='string'?JSON.parse(e.data):e.data;
if(d&&d.type==='MEASURE'&&d.details&&d.details.height){const c=cards.find(x=>x.f.contentWindow===e.source);if(!c)return;c.H=d.details.height;
if(c.reel){us.push(c.H-RM);us.sort((a,b)=>a-b);U=Math.min(220,Math.max(90,us[us.length>>1]));cards.forEach(place)}else place(c)}}catch(_){}});
})();
