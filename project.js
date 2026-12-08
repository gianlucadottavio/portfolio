(()=>{document.querySelectorAll('.pcar').forEach(c=>{const t=c.querySelector('.pcar-track'),f=[...t.children],p=c.querySelector('.prev'),n=c.querySelector('.next'),k=c.querySelector('.pcar-count');
const step=()=>f[0].getBoundingClientRect().width+16;
const idx=()=>Math.min(f.length-1,Math.round(t.scrollLeft/step()));
const up=()=>{const i=idx();k.textContent=(i+1)+' / '+f.length;p.disabled=t.scrollLeft<4;n.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4};
p.addEventListener('click',()=>t.scrollBy({left:-step(),behavior:'smooth'}));
n.addEventListener('click',()=>t.scrollBy({left:step(),behavior:'smooth'}));
t.addEventListener('scroll',()=>requestAnimationFrame(up),{passive:true});addEventListener('resize',up);
let d=false,x0=0,s0=0,moved=0;
t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=true;x0=e.clientX;s0=t.scrollLeft;moved=0});
addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-x0;moved=Math.abs(dx);if(moved>4)t.classList.add('drag');t.scrollLeft=s0-dx});
addEventListener('pointerup',()=>{if(!d)return;d=false;t.classList.remove('drag');if(moved>4){const i=Math.round(t.scrollLeft/step());t.scrollTo({left:i*step(),behavior:'smooth'})}});
t.addEventListener('keydown',e=>{if(e.key==='ArrowRight')n.click();if(e.key==='ArrowLeft')p.click()});t.tabIndex=0;t.setAttribute('role','region');
up()})})();

;(function(){var ws=document.querySelectorAll('.wv');if(!ws.length)return;
function fit(w){var st=w.querySelector('.wv-stage'),f=st.querySelector('iframe');
if(w.classList.contains('mob')||innerWidth<=700){f.style.width='';f.style.height='';f.style.transform='';f.style.transformOrigin='';return}
var s=st.clientWidth/1440;f.style.width='1440px';f.style.height=(st.clientHeight/s)+'px';f.style.transformOrigin='0 0';f.style.transform='scale('+s+')'}
ws.forEach(function(w){w.querySelectorAll('.wv-dev button').forEach(function(b){b.addEventListener('click',function(){w.classList.toggle('mob',b.dataset.d==='mob');w.querySelectorAll('.wv-dev button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});fit(w)})});fit(w)});
addEventListener('resize',function(){ws.forEach(fit)})})();
(()=>{document.querySelectorAll('.fb').forEach(f=>{const t=f.querySelector('.fb-trk'),ps=[...t.children],P=f.querySelector('.fb-prev'),N=f.querySelector('.fb-next'),C=f.querySelector('.fb-count'),F=f.querySelector('.fb-full'),st=f.querySelector('.fb-stage');let i=0;
const ld=k=>{for(let d=-1;d<=3;d++){const im=ps[k+d]&&ps[k+d].firstChild;if(im&&im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}}};
const go=k=>{i=Math.max(0,Math.min(ps.length-1,k));t.style.transform='translateX('+(-100*i)+'%)';C.textContent=(i+1)+' / '+ps.length;P.disabled=i===0;N.disabled=i===ps.length-1;ld(i)};
P.onclick=()=>go(i-1);N.onclick=()=>go(i+1);
f.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);else if(e.key==='ArrowLeft')go(i-1)});
let x0=null;st.addEventListener('pointerdown',e=>{x0=e.clientX});st.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)go(i+(d<0?1:-1));else if(Math.abs(d)<6)go(i+(e.clientX>st.getBoundingClientRect().left+st.clientWidth/2?1:-1))});
st.addEventListener('pointercancel',()=>{x0=null});
F.onclick=()=>{document.fullscreenElement?document.exitFullscreen():(f.requestFullscreen&&f.requestFullscreen())};if(!f.requestFullscreen)F.hidden=true;
go(0)})})();
