(()=>{'use strict';if(window.__SANGOK_INTAKE__)return;window.__SANGOK_INTAKE__=true;
const origin='https://1791870546146697.dbcart.net',landing='1791870546146697';
window.dataLayer=window.dataLayer||[];
const emit=(event,data={})=>window.dataLayer.push({event,landing_id:landing,...data});window.sangokTrack=emit;
const seen=new Set();try{JSON.parse(sessionStorage.getItem('sangok-leads')||'[]').forEach(id=>seen.add(id))}catch(_){}
function frames(){return [...document.querySelectorAll('iframe')].filter(f=>(f.getAttribute('src')||f.dataset.src||f.dataset.mobileSrc||'').startsWith(origin+'/'))}
function measure(f){if(f.contentWindow&&f.getAttribute('src'))f.contentWindow.postMessage({type:'dbcart_measure',landingId:landing},origin)}
window.addEventListener('message',e=>{
 if(e.origin!==origin)return;const f=frames().find(f=>f.contentWindow===e.source),d=e.data;
 if(!f||!d||typeof d!=='object'||d.source!=='dbcart'||String(d.landingId)!==landing)return;
 if(d.type==='dbcart_resize'){
  if(typeof d.height!=='number'||!Number.isFinite(d.height)||d.height<100||d.height>20000)return;
  const h=Math.ceil(d.height);if(Math.abs(f.getBoundingClientRect().height-h)>2){f.style.height=h+'px';window.dispatchEvent(new Event('sangok:form-height'));}
 }else if(d.type==='lead_complete'){
  if(typeof d.event_id!=='string'||!d.event_id||d.event_id.length>180)return;
  if(seen.has(d.event_id))return;seen.add(d.event_id);try{sessionStorage.setItem('sangok-leads',JSON.stringify([...seen].slice(-200)))}catch(_){}
  emit('generate_lead',{form_provider:'dbcart',form_id:f.id,placement:f.dataset.placement||'unknown',event_id:d.event_id});
 }
});
frames().forEach(f=>{f.addEventListener('load',()=>{if(!(f.getAttribute('src')||'').startsWith(origin+'/'))return;emit('dbcart_iframe_loaded',{form_id:f.id,placement:f.dataset.placement});[0,250,1000].forEach(t=>setTimeout(()=>measure(f),t))});});
window.addEventListener('resize',()=>frames().forEach(measure));window.addEventListener('pageshow',()=>frames().forEach(measure));window.sangokMeasure=measure;
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.getAttribute('src')){emit('registration_view',{form_id:e.target.id,placement:e.target.dataset.placement});measure(e.target);io.unobserve(e.target)}}),{threshold:.1});frames().forEach(f=>io.observe(f));}
document.addEventListener('click',e=>{const tel=e.target.closest('a[href^="tel:"]');if(tel)emit('phone_click',{phone_number:'1688-1963',placement:tel.closest('.assembly-bottom')?'bottom_cta':'page'});});
/* 기존 산곡역 GTM 로드 제거. 새 GTM은 head 주석 자리에 별도 삽입 */
})();
