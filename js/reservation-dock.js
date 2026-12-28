(()=>{'use strict';
const dock=document.querySelector('.bn-reservation-dock');if(!dock||dock.dataset.ready)return;dock.dataset.ready='true';
const toggle=dock.querySelector('[data-open-dock]'),label=dock.querySelector('.bn-dock-label'),panel=dock.querySelector('.bn-dock-content'),frame=panel.querySelector('iframe'),media=matchMedia('(max-width:1199px)'),viewport=window.visualViewport;
let expanded=false,raf=0;
function layout(){raf=0;if(!media.matches)return;const vh=viewport?viewport.height:innerHeight,occluded=Math.max(0,innerHeight-vh-(viewport?.offsetTop||0));const keyboard=expanded&&document.activeElement===frame&&(!viewport||Math.abs(viewport.scale-1)<.01)&&occluded>140;dock.style.bottom=(keyboard?Math.round(occluded):0)+'px';const bar=dock.querySelector('.bn-dock-bar').getBoundingClientRect().height||60,safe=parseFloat(getComputedStyle(dock).paddingBottom)||0,max=Math.max(0,Math.min(640,vh*(keyboard ? .9 : .82))-bar-safe);const height=expanded?Math.min((parseFloat(frame.style.height)||720)+26,max):0;dock.style.setProperty('--bn-dock-panel-height',Math.floor(height)+'px')}
function schedule(){if(!raf)raf=requestAnimationFrame(layout)}
function setExpanded(open,focus=true){expanded=!!open;dock.classList.toggle('is-open',expanded);toggle.setAttribute('aria-expanded',String(expanded));panel.inert=!expanded;panel.setAttribute('aria-hidden',String(!expanded));label.textContent=expanded?'방문예약 입력창 접기':'방문예약 신청하고 혜택 받기!';if(expanded){if(!frame.getAttribute('src'))frame.src=frame.dataset.src;window.sangokMeasure?.(frame)}else if(focus)toggle.focus({preventScroll:true});schedule()}
window.sangokOpenDock=()=>{if(media.matches)setExpanded(true,false)};
toggle.addEventListener('click',()=>{if(!expanded)window.sangokTrack?.('registration_cta_click',{placement:'bottom_dock'});setExpanded(!expanded)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded)setExpanded(false)});
document.querySelector('.xi-hamburger')?.addEventListener('click',()=>{if(expanded)setExpanded(false,false)});
function sync(){dock.hidden=!media.matches;if(!media.matches&&expanded)setExpanded(false,false);schedule()}
media.addEventListener('change',sync);window.addEventListener('resize',schedule);window.addEventListener('pageshow',sync);window.addEventListener('sangok:form-height',schedule);document.addEventListener('focusin',schedule);viewport?.addEventListener('resize',schedule);viewport?.addEventListener('scroll',schedule);frame.addEventListener('load',schedule);
if('ResizeObserver'in window){const ro=new ResizeObserver(schedule);ro.observe(dock.querySelector('.bn-dock-bar'));ro.observe(frame)}
sync();
})();
