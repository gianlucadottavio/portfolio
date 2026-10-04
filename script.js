const f=document.querySelectorAll('.filters button'),c=document.querySelectorAll('.card[data-cat]');
f.forEach(b=>b.addEventListener('click',()=>{
  f.forEach(x=>x.setAttribute('aria-pressed',x===b));
  c.forEach(k=>k.hidden=b.dataset.f!=='tutti'&&!k.dataset.cat.includes(b.dataset.f));
}));
