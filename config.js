/* ==== DA COMPILARE ====
   BOOKING: link per prenotare la call (Calendly, Cal.com, Google Calendar...). Se vuoto, i pulsanti aprono i DM di Instagram.
   EMAIL: indirizzo email pubblico. Se vuoto, l'email non viene mostrata. */
window.SITE={BOOKING:'https://cal.com/gianluca-dottavio/30min',EMAIL:'',IG:'gianlucadottavio'};
(()=>{const S=window.SITE,dm='https://ig.me/m/'+S.IG,href=S.BOOKING||dm;
document.querySelectorAll('a.book').forEach(a=>{a.href=href;a.target='_blank';a.rel='noopener'});
if(S.EMAIL){const p=document.querySelector('.contact .mail');if(p){const a=p.querySelector('a');a.href='mailto:'+S.EMAIL;a.textContent=S.EMAIL;p.hidden=false}}
const m=document.querySelector('.mcta'),h=document.querySelector('.hero2,.hero'),c=document.getElementById('contatti');
if(m&&h){let pastHero=false,atContact=false;const upd=()=>m.classList.toggle('on',pastHero&&!atContact);
new IntersectionObserver(e=>{pastHero=!e[0].isIntersecting;upd()}).observe(h);
c&&new IntersectionObserver(e=>{atContact=e[0].isIntersecting;upd()}).observe(c)}})();
