(()=>{'use strict';
const root=document.querySelector('[data-sangok-mainflash]');if(!root||root.dataset.mainflashReady)return;root.dataset.mainflashReady='true';
const media=matchMedia('(max-width:1199px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const hero=root.querySelector('.smf-hero'),cards=[hero.querySelector('.train'),hero.querySelector('.school'),hero.querySelector('.park')],sub=hero.querySelector('.subhead'),project=hero.querySelector('.intro-project'),one=hero.querySelector('.headline-one'),two=hero.querySelector('.headline-two'),offer=hero.querySelector('.offer'),brand=hero.querySelector('.brand-cycle'),station=hero.querySelector('.station-art'),cardGroup=hero.querySelector('.intro-cards');
const show=el=>el.classList.add('visible');
let prepared=false,preparing=false,epoch=0,raf=0,elapsed=0,last=0,stage=0,inView=true,running=false;
const steps=[
 [250,()=>show(cards[0])],[900,()=>show(cards[1])],[1550,()=>show(cards[2])],
 [2350,()=>show(sub)],[3150,()=>show(project)],[4200,()=>hero.classList.add('is-glowing')],
 [4400,()=>hero.classList.add('cards-exit')],[4850,()=>hero.classList.add('caption-moving')],
 [5300,()=>{hero.classList.add('cards-gone','is-night','caption-up');cardGroup.setAttribute('aria-hidden','true')}],
 [6500,()=>show(one)],[6900,()=>show(two)],[7350,()=>{show(offer);offer.inert=false}],
 [7800,()=>show(station)],[8100,()=>{show(brand);hero.classList.add('motion-on');root.classList.add('phone-on');root.dataset.introState='complete'}]
];
function active(){return media.matches&&inView&&!document.hidden&&!document.body.classList.contains('menu-open')}
function sync(){root.classList.toggle('is-paused',!active());if(!active()){cancelAnimationFrame(raf);raf=0;last=0;return}if(running&&!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(now){raf=0;if(!active()){last=0;return}if(last)elapsed+=Math.min(now-last,100);last=now;while(stage<steps.length&&elapsed>=steps[stage][0])steps[stage++][1]();if(stage<steps.length)raf=requestAnimationFrame(tick);else running=false;}
function finish(){cancelAnimationFrame(raf);raf=0;running=false;hero.classList.add('is-night','cards-exit','cards-gone','caption-moving','caption-up','motion-on');root.classList.add('phone-on');[sub,one,two,offer,brand,station].forEach(show);cardGroup.setAttribute('aria-hidden','true');offer.inert=false;root.dataset.introState='complete';sync()}
function play(){
 const ticket=++epoch;cancelAnimationFrame(raf);raf=0;running=false;elapsed=0;last=0;stage=0;
 root.dataset.introState='resetting';hero.classList.remove('is-night','is-glowing','cards-exit','cards-gone','caption-moving','caption-up','motion-on');root.classList.remove('phone-on');cardGroup.removeAttribute('aria-hidden');[...cards,sub,project,one,two,offer,brand,station].forEach(el=>el.classList.remove('visible'));offer.inert=true;
 // Commit the reset with transitions disabled; never animate backwards from the previous night scene.
 void hero.offsetWidth;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ticket!==epoch)return;if(reduce.matches){finish();return}root.dataset.introState='playing';running=true;sync()}));
}
async function prepare(){
 if(!media.matches||preparing||prepared)return;preparing=true;
 const image=new Image();image.src='assets/mobile/be8fb9dbdce3c8a5d1.webp';
 const work=[image.decode().catch(()=>{}),...[...root.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))];
 if(document.fonts)work.push(document.fonts.load('750 16px SGUI','인천 산곡역 자이힐스테이트 하늘채'),document.fonts.load('800 16px SGHeadline','도보 1분 더블초품아 파격 특별 혜택'));
 let timeout;await Promise.race([Promise.allSettled(work),new Promise(r=>timeout=setTimeout(r,5000))]);clearTimeout(timeout);preparing=false;prepared=true;play();
}
window.addEventListener('pageshow',e=>{if(e.persisted&&prepared)play();else prepare()});
window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);raf=0;last=0});
media.addEventListener('change',()=>{prepare();sync()});reduce.addEventListener('change',()=>{if(prepared&&reduce.matches)finish()});
if('IntersectionObserver'in window)new IntersectionObserver(es=>{inView=es[0].isIntersecting;sync()}).observe(root);
if('MutationObserver'in window)new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',sync);prepare();
})();
