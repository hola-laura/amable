/* encontrar 2026: la demo de Estudio Lía como tres dudas. En pantallas estrechas el iPad baja hasta la parte que responde. */
(()=>{
const mo=document.querySelector('.mo');if(!mo)return;
const out=mo.querySelector('.pv-out'),pad=mo.querySelector('.ipad'),bs=[...mo.querySelectorAll('.mo-b')],mq=matchMedia('(max-width:860px)');
const pan=el=>{
  if(!mq.matches||!el){pad.style.removeProperty('--pan');return}
  const r=el.getBoundingClientRect(),p=pad.getBoundingClientRect(),h=out.clientHeight;
  const mid=r.top-p.top+r.height/2,min=Math.min(0,h-p.height-24);
  pad.style.setProperty('--pan',Math.max(min,Math.min(0,h/2-12-mid)).toFixed(1)+'px')};
const set=(m,go)=>{mo.dataset.m=m;bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m?'true':'false'));
  mo.querySelectorAll('.lia [data-k]').forEach(el=>el.classList.toggle('on',el.dataset.k.split(' ').includes(m)));
  if(go)pan(mo.querySelector('.lia [data-k~="'+m+'"]'))};
bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.m,true)));
mq.addEventListener('change',()=>pan(null));
set(mo.dataset.m||bs[0].dataset.m,false);
})();
