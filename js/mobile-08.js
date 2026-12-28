(()=>{'use strict';
const root=document.getElementById('sangok-flyer');
if(!root||root.dataset.lfReady)return;root.dataset.lfReady='1';
const cards=[...root.querySelectorAll('.sf-benefit')];
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const typed=root.querySelector('.sf-typed');
const characters=Array.from(typed.dataset.text);
const discover=root.querySelector('.sf-discover');
const typingStart=350,letterTime=115,typingEnd=typingStart+characters.length*letterTime;
const relatedStart=typingEnd+300,cursorStart=relatedStart+1900,clickStart=cursorStart+800,cycle=clickStart+3200;
let active=0,timer=null,visible=true,raf=0,previous=0,elapsed=0,lastCount=-1;
function render(){
 const t=elapsed%cycle;
 const count=reduce.matches?characters.length:Math.max(0,Math.min(characters.length,Math.floor((t-typingStart)/letterTime)));
 if(count!==lastCount){typed.textContent=characters.slice(0,count).join('');lastCount=count;}
 root.classList.toggle('sf-related-visible',reduce.matches||(t>=relatedStart&&t<cycle-400));
 root.classList.toggle('sf-is-typing',!reduce.matches&&count<characters.length);
 root.classList.toggle('sf-cursor-go',!reduce.matches&&t>=cursorStart&&t<cycle-400);
 root.classList.toggle('sf-demo-press',!reduce.matches&&t>=clickStart&&t<clickStart+180);
 root.classList.toggle('sf-demo-pulse',!reduce.matches&&t>=clickStart&&t<cycle-400);
}
function tick(now){raf=0;if(!visible||document.hidden||reduce.matches)return;elapsed+=Math.min(now-previous,80);previous=now;render();raf=requestAnimationFrame(tick);}
function sync(){
 clearInterval(timer);timer=null;cancelAnimationFrame(raf);raf=0;
 const paused=!visible||document.hidden;root.classList.toggle('sf-paused',paused);render();
 if(!paused&&!reduce.matches){
  timer=setInterval(()=>{cards[active].classList.remove('is-active');active=(active+1)%cards.length;cards[active].classList.add('is-active');},1900);
  previous=performance.now();raf=requestAnimationFrame(tick);
 }
}
discover.addEventListener('click',event=>{
 const target=document.getElementById('mo-sangok-bottom-lead');
 if(!target)return;
 event.preventDefault();
 const offset=Number(root.dataset.scrollOffset)||0;
 const top=target.getBoundingClientRect().top+window.scrollY-offset;
 window.scrollTo({top:Math.max(0,top),behavior:reduce.matches?'instant':'smooth'});
});
if('IntersectionObserver'in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync();},{threshold:.04}).observe(root);
document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);sync();
})();
