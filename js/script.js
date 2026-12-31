const t=document.getElementById('track'),n=t.children.length;
const step=()=>t.children[1].offsetLeft-t.children[0].offsetLeft;
document.getElementById('prev').onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});
document.getElementById('next').onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
t.onscroll=()=>document.getElementById('count').textContent=(Math.round(t.scrollLeft/step())+1)+' / '+n+' projects';
const links=document.querySelectorAll('nav div a');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>io.observe(s));
