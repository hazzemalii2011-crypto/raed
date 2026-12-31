const $=s=>document.querySelector(s),R=(window.RAED||{});
const m=$('#menu'),n=$('nav');m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
n.onclick=e=>{if(e.target.closest('a')){n.classList.remove('open');m.setAttribute('aria-expanded',false)}};
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),o.unobserve(e.target))),{threshold:.1});document.querySelectorAll('.reveal').forEach(e=>o.observe(e))}
const r=R.release,dl=$('#dl');
if(dl&&r&&r.url){dl.href=r.url;dl.removeAttribute('aria-disabled');dl.textContent='تحميل RAED Shop';
for(const[k,v]of[['الإصدار',r.version],['الحجم',r.size],['التاريخ',r.date],['SHA-256',r.sha256]]){const t=document.createElement('dt'),d=document.createElement('dd');t.textContent=k;d.textContent=v;$('#meta').append(t,d)}}
const c=$('#contact');if(c&&R.contact){c.href=R.contact;c.textContent='راسلنا الآن'}
const ph=$('#phone');if(ph){const i=new Image();i.className='shot';i.alt='لقطة من تطبيق RAED Shop';i.onload=()=>ph.replaceChildren(i);i.src='assets/shots/1.png'}
