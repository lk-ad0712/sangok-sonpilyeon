(() => {
'use strict';
const root=document.querySelector('.sg-main');if(!root||root.dataset.initialized)return;root.dataset.initialized='true';
const pc=matchMedia('(min-width:1200px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const scenes=[...root.querySelectorAll('.sg-scene')],nav=[...document.querySelectorAll('[data-scene]')];
const footer=document.querySelector('.xi-footer'),footerHome=document.getElementById('sg-footer-home'),footerSlot=document.getElementById('sg-footer-slot'),mobile=document.querySelector('.sg-mobile-original');
const viewer=document.querySelector('.sg-viewer'),kakao=document.querySelector('.sg-kakao-dialog');
let active=0,busy=false,animations=[],transitionToken=0,lastOpener=null,wheelTotal=0,wheelUsed=false,wheelIdle=0;
const pauseSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>',playSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m8 4 12 8-12 8z"/></svg>';
const galleries=[...root.querySelectorAll('[data-gallery]')].map(el=>({el,slides:[...el.querySelectorAll('.sg-slide')],index:0,paused:reduce.matches,timer:null,request:0}));
function loadImages(el){el?.querySelectorAll('img[data-src]').forEach(img=>{img.src=img.dataset.src;delete img.dataset.src;});}
async function ready(el){loadImages(el);await Promise.all([...el.querySelectorAll('img')].map(img=>img.decode?.().catch(()=>{})));}
function updatePause(state){const b=state.el.querySelector('[data-pause]');b.innerHTML=state.paused?playSVG:pauseSVG;b.setAttribute('aria-pressed',String(state.paused));b.setAttribute('aria-label',state.paused?'이미지 넘김 재생':'이미지 넘김 일시정지');}
function modalOpen(){return !!document.querySelector("dialog[open]");}
function timers(){galleries.forEach(s=>{clearInterval(s.timer);s.timer=null;});if(!pc.matches||busy||document.hidden||modalOpen())return;
 galleries.forEach(s=>{if(!s.paused&&scenes[active].contains(s.el))s.timer=setInterval(()=>advanceGallery(s,1),4800);});
}
function pause(state){state.paused=true;updatePause(state);timers();}
async function advanceGallery(s,delta){const i=(s.index+delta+s.slides.length)%s.slides.length,request=++s.request;await ready(s.slides[i]);if(request!==s.request)return;
 s.index=i;s.slides.forEach((el,n)=>{el.classList.toggle('is-current',n===i);el.inert=n!==i;el.setAttribute('aria-hidden',String(n!==i));});
 const slide=s.slides[i];s.el.querySelector('figcaption [data-title]').textContent=slide.dataset.title;s.el.querySelector('figcaption [data-description]').textContent=slide.dataset.description;s.el.querySelector('[data-count]').textContent=`${i+1} / ${s.slides.length}`;loadImages(s.slides[(i+1)%s.slides.length]);
}
function prepareScene(i){const scene=scenes[i];scene.querySelectorAll('.sg-map img[data-src],.sg-lifestyle img[data-src]').forEach(img=>{img.src=img.dataset.src;delete img.dataset.src;});galleries.forEach(s=>{if(scene.contains(s.el)){loadImages(s.slides[s.index]);loadImages(s.slides[(s.index+1)%s.slides.length]);}});}
function stateUI(){document.body.classList.toggle('sg-light-ui',scenes[active].dataset.tone==='light');nav.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));scenes.forEach((s,i)=>{s.inert=i!==active;s.setAttribute('aria-hidden',String(i!==active));});}
function finish(){animations.forEach(a=>a.cancel());animations=[];scenes.forEach((s,i)=>{s.classList.remove('is-moving');s.classList.toggle('is-current',i===active);});busy=false;stateUI();timers();}
function go(index,animate=true){if(!pc.matches||busy||modalOpen()||index<0||index>=scenes.length||index===active)return;
 const previous=active,from=scenes[previous],to=scenes[index],forward=index>previous;active=index;prepareScene(index);stateUI();
 history.replaceState(null,'','#'+to.id);if(!animate||reduce.matches){finish();return;}
 busy=true;timers();from.classList.add('is-moving');to.classList.add('is-moving');to.classList.add('is-current');
 // Whole scenes alternate vertical/horizontal, with symmetric reverse travel.
 const boundary=Math.min(previous,index),axis='Y',sign=forward?1:-1,token=++transitionToken; // PC 섹션 전환은 항상 세로 방향
 animations=[from.animate([{transform:'translate'+axis+'(0)'},{transform:`translate${axis}(${-sign*100}%)`}],{duration:1150,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'}),to.animate([{transform:`translate${axis}(${sign*100}%)`},{transform:'translate'+axis+'(0)'}],{duration:1150,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'})];
 Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(()=>{if(token===transitionToken)finish();});
}
nav.forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.scene))));
document.querySelector('.xi-brand').addEventListener('click',e=>{if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(pc.matches){++transitionToken;finish();go(0,false);history.replaceState(null,'',location.pathname+location.search);}else{const toggle=document.querySelector('.xi-hamburger');if(toggle?.getAttribute('aria-expanded')==='true')toggle.click();window.scrollTo({top:0,behavior:'instant'});}});
function canScroll(scene,delta){if(scene.scrollHeight<=scene.clientHeight+2)return false;return delta>0?scene.scrollTop+scene.clientHeight<scene.scrollHeight-2:scene.scrollTop>2;}
window.addEventListener('wheel',e=>{if(!pc.matches||modalOpen()||e.ctrlKey||e.metaKey)return;const delta=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(!delta)return;if(canScroll(scenes[active],delta))return;e.preventDefault();clearTimeout(wheelIdle);wheelIdle=setTimeout(()=>{wheelTotal=0;wheelUsed=false;},180);if(busy||wheelUsed)return;if(wheelTotal&&Math.sign(wheelTotal)!==Math.sign(delta))wheelTotal=0;wheelTotal+=delta*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(Math.abs(wheelTotal)>=35){wheelUsed=true;go(active+(wheelTotal>0?1:-1));}},{passive:false});
window.addEventListener('keydown',e=>{if(!pc.matches||modalOpen()||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[role=tablist],button,a,[contenteditable=true]'))return;const delta=['ArrowDown','PageDown','ArrowRight',' '].includes(e.key)?1:['ArrowUp','PageUp','ArrowLeft'].includes(e.key)?-1:0;if(delta){if(canScroll(scenes[active],delta))return;e.preventDefault();go(active+delta);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:scenes.length-1);}});
galleries.forEach(s=>{updatePause(s);s.el.querySelector('[data-prev]').addEventListener('click',()=>{pause(s);advanceGallery(s,-1);});s.el.querySelector('[data-next]').addEventListener('click',()=>{pause(s);advanceGallery(s,1);});s.el.querySelector('[data-pause]').addEventListener('click',()=>{s.paused=!s.paused;updatePause(s);timers();});});
root.querySelectorAll('[data-ce-image]').forEach(b=>b.addEventListener('click',()=>{lastOpener=b;const img=viewer.querySelector('img');img.src=b.dataset.ceImage;img.alt=b.dataset.caption;document.getElementById('sg-view-caption').textContent=b.dataset.caption;viewer.querySelector('.sg-view-scroll').classList.remove('is-original');viewer.showModal();viewer.querySelector('[data-close]').focus();timers();}));
viewer.querySelector('[data-fit]').addEventListener('click',()=>viewer.querySelector('.sg-view-scroll').classList.remove('is-original'));viewer.querySelector('[data-original]').addEventListener('click',()=>viewer.querySelector('.sg-view-scroll').classList.add('is-original'));
[viewer].forEach(d=>{d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('close',()=>{lastOpener?.focus({preventScroll:true});timers();});});
function mode(){++transitionToken;finish();document.body.classList.toggle('sg-active',pc.matches);root.inert=!pc.matches;root.setAttribute('aria-hidden',String(!pc.matches));mobile.inert=pc.matches;mobile.setAttribute('aria-hidden',String(pc.matches));document.querySelector('.xi-skip').href=pc.matches?'#main-content':'#sg-mobile-main';if(pc.matches){footerSlot.append(footer);prepareScene(active);}else{footerHome.after(footer);[viewer,kakao].forEach(d=>{if(d&&d.open)d.close();});}timers();}
pc.addEventListener('change',mode);reduce.addEventListener('change',()=>{if(reduce.matches){galleries.forEach(s=>{s.paused=true;updatePause(s);});++transitionToken;finish();}timers();});document.addEventListener('visibilitychange',timers);document.addEventListener('sg:contact-state',timers);
window.addEventListener('pagehide',()=>{galleries.forEach(s=>clearInterval(s.timer));});window.addEventListener('pageshow',()=>{mode();});
const initialHash=location.hash;const start=scenes.findIndex(s=>'#'+s.id===initialHash);if(start>=0){active=start;prepareScene(active);}mode();
})();
