
(()=>{'use strict';const root=document.getElementById('mo-sangok-top-lead');if(!root||root.dataset.initialized)return;root.dataset.initialized='true';
const frame=root.querySelector('#sl-dbcart-top');const video=root.querySelector('video');
// Compatibility receiver for the existing shared DBcart message contract.
// The DBcart landing must itself send dbcart_resize after its form changes size.

// Muted autoplay + native loop. Pause offscreen; resume automatically unless the visitor paused.
video.defaultMuted=true;video.muted=true;video.loop=true;video.autoplay=true;
let visible=false,suspended=true,userPaused=false;
function start(){if(suspended||userPaused)return;const playback=video.play();if(playback&&typeof playback.catch==='function')playback.catch(()=>{});}
function sync(){suspended=document.hidden||!visible;if(suspended){if(!video.paused)video.pause();}else start();}
video.addEventListener('pause',()=>{if(!suspended&&!video.ended)userPaused=true;});
video.addEventListener('play',()=>{userPaused=false;});
video.addEventListener('loadeddata',start);
video.addEventListener('canplay',start);
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0}).observe(video);}else{visible=true;sync();}
document.addEventListener('visibilitychange',sync);
})();
