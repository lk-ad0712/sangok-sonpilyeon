(()=>{'use strict';
const root=document.querySelector('#sangok-interior');if(!root)return;
const q=s=>root.querySelector(s),photos=JSON.parse(q('#sgi-data').textContent).photos;
const hero=q('.sgi-hero'),photo=q('#sgi-photo'),thumbs=q('.sgi-thumbs'),dialog=q('.sgi-gallery-dialog');
const benefit=q('.sgi-benefit-dialog'),benefitCTA=q('.sgi-benefit-cta'),benefitZoom=q('.sgi-benefit-zoom');let benefitFocus=null,benefitOverflow='';
const full=dialog.querySelector('img'),title=q('#sgi-gallery-title'),counter=q('.sgi-gallery-count'),zoom=q('.sgi-gallery-zoom'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let current=-1,requested=0,version=0,timer=0,inView=false,touching=false,restoreOverflow='',lastFocus=null;
function picture(p,small=false){const img=document.createElement('img');img.src=small?p.thumb:p.src;img.width=1536;img.height=1024;img.alt='';img.decoding='async';img.loading=small?'lazy':'eager';return img;}
// Full photographs load on first use, and the following photograph preloads during the dwell.
const slides=photos.map(()=>null),ready=photos.map(()=>null);
function load(i){if(ready[i])return ready[i];const img=picture(photos[i]);img.className='sgi-slide';photo.append(img);slides[i]=img;ready[i]=img.decode().then(()=>img).catch(()=>{img.remove();slides[i]=null;ready[i]=null;throw new Error('photo load failed')});return ready[i];}
function stop(){clearTimeout(timer);timer=0;}
function schedule(){stop();root.classList.toggle('sgi-motion-paused',!inView||document.hidden||dialog.open||benefit.open);if(current<0||!inView||document.hidden||dialog.open||benefit.open||touching||reduced.matches)return;load((current+1)%photos.length).catch(()=>{});timer=setTimeout(()=>show(current+1),5000);}
function updateFull(){const p=photos[current];full.src=p.src;full.alt=p.name+' 전체 사진';title.textContent=p.name;counter.textContent=(current+1)+' / '+photos.length;dialog.classList.remove('is-zoomed');zoom.textContent='확대 ＋';zoom.setAttribute('aria-pressed','false');q('.sgi-gallery-view').scrollTo(0,0);}
async function show(index){stop();const next=(index+photos.length)%photos.length,ticket=++version;requested=next;let image;try{image=await load(next);}catch(_){schedule();return;}if(ticket!==version)return;
// Commit the hidden initial frame before toggling opacity on a newly loaded slide.
void image.offsetWidth;
current=next;slides.forEach((img,i)=>img?.classList.toggle('is-current',i===current));hero.setAttribute('aria-label',photos[current].name+' 사진 전체 보기');[...thumbs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));if(dialog.open)updateFull();schedule();}
photos.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='sgi-thumb';b.setAttribute('aria-label',p.name+' 보기');b.setAttribute('aria-pressed','false');const media=document.createElement('span');media.className='sgi-thumb-media';media.append(picture(p,true));const label=document.createElement('span');label.className='sgi-thumb-label';label.textContent=p.name;b.append(media,label);b.addEventListener('click',()=>show(i));thumbs.append(b);});
function open(){if(current<0)return;stop();++version;requested=current;lastFocus=document.activeElement;restoreOverflow=document.documentElement.style.overflow;updateFull();dialog.showModal();document.documentElement.style.overflow='hidden';q('.sgi-gallery-close').focus();}
hero.addEventListener('click',open);q('.sgi-gallery-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.documentElement.style.overflow=restoreOverflow;lastFocus?.focus({preventScroll:true});schedule();});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
q('.sgi-gallery-prev').addEventListener('click',()=>show(requested-1));q('.sgi-gallery-next').addEventListener('click',()=>show(requested+1));
zoom.addEventListener('click',()=>{const on=dialog.classList.toggle('is-zoomed');zoom.textContent=on?'전체 맞춤 −':'확대 ＋';zoom.setAttribute('aria-pressed',String(on));});
function keys(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(requested+(e.key==='ArrowRight'?1:-1));}}
hero.addEventListener('keydown',keys);dialog.addEventListener('keydown',keys);
let startX=0,startY=0,swiped=false;
hero.addEventListener('touchstart',e=>{touching=true;stop();startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;swiped=false;},{passive:true});
hero.addEventListener('touchend',e=>{touching=false;const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){swiped=true;show(requested+(dx>0?-1:1));setTimeout(()=>swiped=false,500);}else schedule();},{passive:true});
hero.addEventListener('touchcancel',()=>{touching=false;swiped=false;schedule();},{passive:true});
hero.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopImmediatePropagation();}},true);
document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',()=>{if(reduced.matches)root.classList.add('sgi-entered');schedule();});
if(!reduced.matches)root.classList.add('sgi-ready');
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)root.classList.add('sgi-entered');schedule();},{threshold:.12});document.fonts.ready.then(()=>io.observe(root));}else{inView=true;root.classList.add('sgi-entered');}

benefitCTA.addEventListener('click',()=>{stop();++version;requested=current;benefitFocus=document.activeElement;benefitOverflow=document.documentElement.style.overflow;benefit.classList.remove('is-zoomed');benefitZoom.textContent='확대 ＋';benefitZoom.setAttribute('aria-pressed','false');benefit.showModal();benefitCTA.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';q('.sgi-benefit-view').scrollTo(0,0);q('.sgi-benefit-close').focus({preventScroll:true});schedule();});
q('.sgi-benefit-close').addEventListener('click',()=>benefit.close());
benefit.addEventListener('close',()=>{document.documentElement.style.overflow=benefitOverflow;benefitCTA.setAttribute('aria-expanded','false');benefitFocus?.focus({preventScroll:true});schedule();});
benefit.addEventListener('click',e=>{if(e.target!==benefit)return;const r=benefit.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)benefit.close();});
benefitZoom.addEventListener('click',()=>{const on=benefit.classList.toggle('is-zoomed');benefitZoom.textContent=on?'전체 맞춤 −':'확대 ＋';benefitZoom.setAttribute('aria-pressed',String(on));});

show(0);
})();
