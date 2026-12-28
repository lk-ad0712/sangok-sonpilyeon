(() => {
 'use strict';
 const header=document.querySelector('.xi-header');if(header?.dataset.initialized)return;if(header)header.dataset.initialized='true';
 const config=window.XI_SITE_CONFIG;
 if(config){
  document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href=config.phoneHref;if(a.hasAttribute('aria-label'))a.setAttribute('aria-label',config.phoneDisplay+' 전화상담');});
  document.querySelectorAll('.xi-brand').forEach(a=>a.href='index.html');
  const frame=document.getElementById('sangok-reservation-frame');if(frame&&!frame.getAttribute('src'))frame.src=config.reservationUrl+'?dbcartapi=1&onlyform=1';
 }

 document.querySelectorAll('.xi-nav a,.xi-menu-panel a').forEach(a=>{if(a.getAttribute('href')===document.body.dataset.page+'.html')a.setAttribute('aria-current','page');});
 const menu=document.getElementById('mobile-menu'),toggle=document.querySelector('.xi-hamburger');
 if(!menu||!toggle)return;
 const setMenu=open=>{menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'전체 메뉴 닫기':'전체 메뉴 열기');document.body.classList.toggle('menu-open',open);};
 toggle.addEventListener('click',()=>setMenu(menu.hidden));
 menu.addEventListener('click',e=>{
  const link=e.target.closest('a');if(!link)return;
  const raw=link.getAttribute('href')||'';
  // Keep the current page covered during navigation. Same-document/phone actions close immediately.
  if(raw.startsWith('#')||raw.startsWith('tel:'))setMenu(false);
 });
 window.addEventListener('pageshow',()=>setMenu(false));
 document.addEventListener('keydown',e=>{
  if(menu.hidden)return;
  if(e.key==='Escape'){setMenu(false);toggle.focus();}
  if(e.key==='Tab'){
   const items=[toggle,...document.querySelectorAll('.xi-header a'),...menu.querySelectorAll('a')].filter(el=>el.getClientRects().length);
   const i=items.indexOf(document.activeElement);
   if(e.shiftKey&&(i===0||i<0)){e.preventDefault();items.at(-1).focus();}
   else if(!e.shiftKey&&(i===items.length-1||i<0)){e.preventDefault();items[0].focus();}
  }
 });
 matchMedia('(max-width:1199px)').addEventListener('change',e=>{if(!e.matches)setMenu(false);});
})();
