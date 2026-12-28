(()=>{'use strict';
const html=document.documentElement,roots=[...document.querySelectorAll('.mobile-section')].filter(r=>r.id!=='mobile-01');
const mobile=matchMedia('(max-width:1199px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');let observer=null;
function reveal(root){if(root.classList.contains('section-entered'))return;root.classList.add('section-entered');observer?.unobserve(root);}
function setup(){observer?.disconnect();if(!('IntersectionObserver'in window)||reduced.matches){html.classList.remove('section-reveal-enabled');roots.forEach(reveal);return;}html.classList.add('section-reveal-enabled');if(!mobile.matches)return;observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)reveal(e.target);});},{rootMargin:'0px 0px -10% 0px',threshold:0});roots.filter(r=>!r.classList.contains('section-entered')).forEach(r=>observer.observe(r));}
try{setup();clearTimeout(window.sangokRevealFallback);}catch(_){html.classList.remove('section-reveal-enabled');}
mobile.addEventListener('change',setup);reduced.addEventListener('change',setup);
document.addEventListener('focusin',e=>{const root=e.target.closest('.mobile-section');if(root&&root.id!=='mobile-01')reveal(root);});
})();
