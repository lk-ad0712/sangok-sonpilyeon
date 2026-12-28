(() => {
'use strict';
const button=document.querySelector('.sg-kakao'),dialog=document.querySelector('.sg-kakao-dialog');
if(!button||!dialog||button.dataset.ready)return;button.dataset.ready='true';
function notify(){document.dispatchEvent(new Event('sg:contact-state'));}
button.addEventListener('click',()=>{const url=window.XI_SITE_CONFIG?.kakaoUrl;if(url){window.open(url,'_blank','noopener,noreferrer');return;}dialog.showModal();dialog.querySelector('[data-close]').focus();notify();});
dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{button.focus({preventScroll:true});notify();});
})();
