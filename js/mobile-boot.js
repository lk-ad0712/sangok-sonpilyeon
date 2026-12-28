(()=>{'use strict';const media=matchMedia('(max-width:1199px)');let loaded=false;const loads=new Map();
function activate(root){if(loads.has(root))return loads.get(root);root.dataset.activated='true';root.querySelectorAll('[data-mobile-src]').forEach(el=>{el.src=el.dataset.mobileSrc;delete el.dataset.mobileSrc;if(el.tagName==='VIDEO')el.load()});root.querySelectorAll('[data-mobile-href]').forEach(el=>{el.setAttribute('href',el.dataset.mobileHref);el.removeAttribute('data-mobile-href')});const script=document.createElement('script');script.src='js/mobile-'+root.dataset.section.padStart(2,'0')+'.js?v=3';script.async=false;const ready=new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=()=>{loads.delete(root);delete root.dataset.activated;reject(new Error('section load failed'))}});loads.set(root,ready);document.body.append(script);return ready}
function boot(){if(!media.matches||loaded)return;loaded=true;const roots=[...document.querySelectorAll('.mobile-section')].slice(1);
 // Mainflash has its own early defer initializer. Other sections initialize near the viewport.
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){activate(e.target).catch(()=>{});io.unobserve(e.target)}}),{rootMargin:'400px'});roots.forEach(r=>io.observe(r))}else roots.forEach(r=>activate(r).catch(()=>{}));
}
// Options popup must initialize even if its section has not entered the viewport yet.
window.sangokPrepareInterior=()=>{const root=document.getElementById('mobile-05');return root?activate(root):Promise.resolve()};
media.addEventListener('change',boot);boot();})();
