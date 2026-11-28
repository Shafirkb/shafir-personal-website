const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
  document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
}

// Reveal elements whenever they enter the viewport. Remove the class when
// they leave so the animation can play again on the next scroll pass.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      entry.target.classList.toggle('visible',entry.isIntersecting);
    });
  },{threshold:0.04,rootMargin:'-8% 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
}else{
  document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
}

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
  if(ribbon)ribbon.style.transform=`translate3d(${-((y*.34)%620)}px,0,0)`;
  if(statement)statement.style.transform=`translate3d(${((y*.24)%480)-240}px,0,0)`;
  floatingEls.forEach((el,i)=>{el.style.translate=`0 ${y*(.018+i*.008)}px`});
  ticking=false;
}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScrollMotion);ticking=true}},{passive:true});
updateScrollMotion();
const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav a')];
if('IntersectionObserver' in window){
  const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));
  }),{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>activeObserver.observe(section));
}
