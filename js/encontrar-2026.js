/* encontrar 2026: en pantallas estrechas, la ventana del iPad baja hasta lo que se acaba de marcar */
(()=>{
const pv=document.querySelector('.pv.pv-ipad');if(!pv)return;
const out=pv.querySelector('.pv-out'),pad=pv.querySelector('.ipad'),mq=matchMedia('(max-width:860px)');
const pan=el=>{
  if(!mq.matches||!el){pad.style.removeProperty('--pan');return}
  const r=el.getBoundingClientRect(),p=pad.getBoundingClientRect(),h=out.clientHeight;
  const mid=r.top-p.top+r.height/2,min=Math.min(0,h-p.height-24);
  pad.style.setProperty('--pan',Math.max(min,Math.min(0,h/2-12-mid)).toFixed(1)+'px')};
pv.addEventListener('change',e=>{const i=e.target;if(i.dataset&&i.dataset.k)pan(out.querySelector('[data-k="'+i.dataset.k+'"]'))});
mq.addEventListener('change',()=>pan(null));
})();
