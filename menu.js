(()=>{
const D=[
['Pagine','Pages',[['Home','Home','index.html'],['Portfolio','Portfolio','portfolio.html'],['Esperienza e CV','Experience and résumé','cv.html'],['Test brand','Brand quiz','index.html#archetipo']]],
['Sezioni della home','Home sections',[['Per te','For you','index.html#per-chi'],['Servizi','Services','index.html#servizi'],['Progetti','Projects','index.html#progetti'],['Metodo','Method','index.html#metodo'],['Social','Social','index.html#social'],['Articoli','Articles','index.html#articoli'],['Referenze','Testimonials','index.html#referenze'],['Contatti','Contact','index.html#contatti']]]
];
const nav=document.querySelector('header .bar nav');if(!nav)return;
const here=location.pathname.split('/').pop()||'index.html';
const b=document.createElement('button');b.type='button';b.className='mbtn';b.id='mbtn';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mnav');b.innerHTML='<i></i><i></i>';nav.appendChild(b);
const m=document.createElement('div');m.className='mnav';m.id='mnav';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
const els=[];
const g=document.createElement('div');g.className='mg';
D.forEach(([ti,te,ls])=>{const c=document.createElement('div'),h=document.createElement('h2'),u=document.createElement('ul');h.textContent=ti;els.push([h,ti,te]);
ls.forEach(([it,en,href])=>{const li=document.createElement('li'),a=document.createElement('a');a.href=href;a.textContent=it;els.push([a,it,en]);if(href===here)a.setAttribute('aria-current','page');li.appendChild(a);u.appendChild(li)});c.append(h,u);g.appendChild(c)});
m.appendChild(g);document.body.appendChild(m);
const tr=()=>{const en=window.LANG==='en';els.forEach(([e,i,n])=>e.textContent=en?n:i);const l=en?'Open menu':'Apri il menù',c=en?'Close menu':'Chiudi il menù';b.setAttribute('aria-label',b.getAttribute('aria-expanded')==='true'?c:l)};
const set=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('on',o);document.body.classList.toggle('mopen',o);tr();if(o)m.querySelector('a').focus();else b.focus({preventScroll:true})};
b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on'))set(false)});
document.addEventListener('langchange',tr);tr();
})();
