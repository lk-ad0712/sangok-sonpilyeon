(() => {
 'use strict';
 document.querySelectorAll('.xi-subpage-scope [role=tablist]').forEach(group=>{
  if(group.dataset.initialized)return;group.dataset.initialized='true';
  const tabs=[...group.querySelectorAll(':scope > [role=tab]')];
  function select(tab,focus=false){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;const panel=document.getElementById(t.dataset.target);if(panel)panel.hidden=!active;});if(focus)tab.focus();}
  const isComplex=tabs.some(t=>t.dataset.target==='complex-community');
  function remember(tab){if(!isComplex)return;const url=new URL(location.href);url.searchParams.set('tab',tab.dataset.target.replace('complex-',''));url.hash='';if(url.href!==location.href)history.pushState(null,'',url);}
  function fromURL(){if(!isComplex)return;const url=new URL(location.href);const key=(url.searchParams.get('tab')||url.hash.slice(1)||'plan').replace(/^(tab-)?complex-/,'');select(tabs.find(t=>t.dataset.target==='complex-'+key)||tabs[0]);}
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>{select(tab);remember(tab);});tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();select(tabs[next],true);remember(tabs[next]);}});});
  if(isComplex){fromURL();window.addEventListener('popstate',fromURL);window.addEventListener('hashchange',fromURL);}
 });
 const dialog=document.querySelector('.xi-lightbox');if(!dialog||dialog.dataset.initialized)return;dialog.dataset.initialized='true';
 const big=dialog.querySelector('img'),frame=dialog.querySelector('.xi-lightbox-scroll');
 let zoom=1,lastOpener=null;
 function fit(){
  if(!big.naturalWidth||!dialog.open)return;
  const padding=parseFloat(getComputedStyle(frame).paddingLeft)*2;
  const w=Math.max(1,frame.clientWidth-padding),h=Math.max(1,frame.clientHeight-padding);
  const base=Math.min(big.naturalWidth,w,h*big.naturalWidth/big.naturalHeight);
  zoom=Math.max(.5,Math.min(big.naturalWidth/base,zoom));
  const width=Math.min(big.naturalWidth,Math.round(base*zoom));big.style.width=width+'px';
  dialog.querySelector('.xi-zoom-value').textContent=Math.round(width/big.naturalWidth*100)+'%';
  dialog.querySelector('[data-zoom="1"]').disabled=width>=big.naturalWidth;
  dialog.querySelector('[data-zoom="-1"]').disabled=zoom<=.5;
 }
 document.querySelectorAll('.xi-subpage-scope [data-image]').forEach(button=>button.addEventListener('click',()=>{
  lastOpener=button;zoom=1;big.onload=fit;big.src=button.dataset.image;big.alt=button.dataset.caption;
  document.getElementById('lightbox-caption').textContent=button.dataset.caption;
  dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.xi-lightbox-close').focus();if(big.complete)fit();
 }));
 dialog.querySelector('.xi-lightbox-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastOpener)lastOpener.focus({preventScroll:true});});
 dialog.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{const action=Number(b.dataset.zoom);zoom=action===0?1:Math.max(.5,zoom+action*.5);fit();}));
 window.addEventListener('resize',()=>{if(dialog.open)fit();});
})();

// Three original photos per page; image enlargement remains on each photo.
document.querySelectorAll('.xi-interior-gallery').forEach(gallery=>{
 if(gallery.dataset.ready)return;gallery.dataset.ready='true';
 const track=gallery.querySelector('.xi-interior-track'),pages=[...track.children];
 const prev=gallery.querySelector('.xi-interior-prev'),next=gallery.querySelector('.xi-interior-next'),count=gallery.querySelector('.xi-interior-count');
 let current=0;
 function prepare(index){pages[index]?.querySelectorAll('img').forEach(img=>{img.loading='eager';});}
 function show(index){
  current=Math.max(0,Math.min(pages.length-1,index));
  prepare(current);prepare(current+1);
  track.style.transform='translateX(-'+current*100+'%)';
  pages.forEach((page,i)=>{page.inert=i!==current;page.setAttribute('aria-hidden',String(i!==current));});
  prev.disabled=current===0;next.disabled=current===pages.length-1;
  count.textContent=(current+1)+' / '+pages.length;
 }
 prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
 gallery.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const go=e.key==='ArrowRight'?1:-1;show(current+go);(go>0?(next.disabled?prev:next):(prev.disabled?next:prev)).focus();});
 show(0);
});
