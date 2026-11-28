const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const progress=document.getElementById('progressBar');
const ribbon=document.querySelector('.ribbon-track');
const statement=document.querySelector('.statement-track');
const floatingEls=[...document.querySelectorAll('.hero-glow,.ring-one,.ring-two')];
let ticking=false;
function updateScrollMotion(){
  const y=window.scrollY;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const pct=max>0?y/max:0;
  if(progress)progress.style.width=(pct*100)+'%';
  // Text bands move in response to page scrolling, rather than running independently.
  if(ribbon)ribbon.style.transform=`translate3d(${-((y*.34)%620)}px,0,0)`;
  if(statement)statement.style.transform=`translate3d(${((y*.24)%480)-240}px,0,0)`;
  floatingEls.forEach((el,i)=>{el.style.translate=`0 ${y*(.018+i*.008)}px`});
  ticking=false;
}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScrollMotion);ticking=true}},{passive:true});
updateScrollMotion();
document.getElementById('year').textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav a')];
const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>activeObserver.observe(section));
