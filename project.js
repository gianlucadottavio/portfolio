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
