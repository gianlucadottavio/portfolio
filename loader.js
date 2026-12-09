/* loading page: contatore, emoji su un cerchio, poi @gianlucadottavio, poi la home */
(()=>{const R=document.documentElement;if(!R.classList.contains('ld'))return;
const IC=['🧑‍💻','✍️','✅','✨','🤔','🍏','🎨','💡','⚡','🖥️','📱','🧩','🚀','🔧','🎯','📐','🧠','🖌️'];
const en=(localStorage.getItem('lang')||'')==='en';
const o=document.createElement('div');o.className='ldr';o.setAttribute('aria-hidden','true');
o.innerHTML="<div class='ldr-ring'></div><div class='ldr-n'><b>0</b><i>%</i></div><div class='ldr-t'>"+(en?'LOADING':'CARICAMENTO')+"</div><div class='ldr-h'></div>";
document.body.appendChild(o);
const ring=o.querySelector('.ldr-ring'),num=o.querySelector('b'),h=o.querySelector('.ldr-h');
const N=IC.length,els=IC.map((c,i)=>{const s=document.createElement('span');s.textContent=c;s.style.setProperty('--a',(i/N*360-90)+'deg');ring.appendChild(s);return s});
'@gianlucadottavio'.split('').forEach(c=>{const s=document.createElement('span');s.textContent=c;h.appendChild(s)});
let done=false;const finish=()=>{if(done)return;done=true;try{sessionStorage.setItem('ld','1')}catch(e){}
o.classList.add('out');R.classList.remove('ld');document.dispatchEvent(new Event('loaderdone'));setTimeout(()=>o.remove(),700)};
setTimeout(finish,9000);
const D=1900,t0=performance.now();let shown=0;
const tick=t=>{const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,2.2);num.textContent=Math.round(e*100);
const n=Math.floor(e*N+.0001);while(shown<n)els[shown++].classList.add('on');
if(p<1)return requestAnimationFrame(tick);
els.forEach(x=>x.classList.add('on'));o.classList.add('full');
setTimeout(()=>{o.classList.add('collapse');setTimeout(()=>{o.classList.add('name');[...h.children].forEach((s,i)=>setTimeout(()=>s.classList.add('on'),i*45));setTimeout(finish,1300)},650)},450)};
requestAnimationFrame(tick);o.addEventListener('click',finish)})();
