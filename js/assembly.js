(()=>{'use strict';
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a)return;
 const href=a.getAttribute('href');
 if(/(?:^|\/)reservation\.html(?:[?#]|$)/.test(href))window.sangokTrack?.('registration_cta_click',{placement:a.dataset.placement||'page'});
 if(href.startsWith('#')){const id=href.slice(1),target=document.getElementById(id);if(target){e.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});if(/lead/.test(id))window.sangokTrack?.('registration_cta_click',{placement:a.dataset.placement||'flyer'});}}
});
// Keep attribution on internal navigation without copying personal input values.
const keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];let params={};try{params=JSON.parse(sessionStorage.getItem('sangok-utm')||'{}')}catch(_){}const here=new URL(location.href);keys.forEach(k=>{if(here.searchParams.has(k))params[k]=here.searchParams.get(k)});try{sessionStorage.setItem('sangok-utm',JSON.stringify(params))}catch(_){}
// Pass ad attribution (UTM) into DB카트 iframes. DB카트 records UTM from its own page URL,
// so the bare iframe address loses the ad source. Only DB카트 origin, only utm_* keys.
const dbOrigin=(()=>{try{return new URL(window.XI_SITE_CONFIG?.reservationUrl||'').origin}catch(_){return ''}})();
const withUtm=src=>{if(!dbOrigin||!src)return src;try{const u=new URL(src,location.href);if(u.origin!==dbOrigin)return src;let changed=false;keys.forEach(k=>{if(params[k]&&u.searchParams.get(k)!==params[k]){u.searchParams.set(k,params[k]);changed=true}});return changed?u.href:src}catch(_){return src}};
if(keys.some(k=>params[k]))document.querySelectorAll('iframe').forEach(f=>{['data-src','data-mobile-src','src'].forEach(attr=>{const v=f.getAttribute(attr);if(!v)return;const n=withUtm(v);if(n!==v)f.setAttribute(attr,n)})});
document.querySelectorAll('a[href]').forEach(a=>{try{const u=new URL(a.getAttribute('href'),location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol)||a.getAttribute('href').startsWith('#'))return;keys.forEach(k=>{if(params[k])u.searchParams.set(k,params[k])});a.href=u.href}catch(_){}});
})();
