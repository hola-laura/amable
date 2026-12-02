(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EN=document.documentElement.lang==='en';

/* barra de lectura */
if(!still){const bar=document.createElement('div');bar.id='vivo-bar';document.body.appendChild(bar);
  let t=false;const u=()=>{t=false;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'};
  addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(u)}},{passive:true});u()}

/* entradas escalonadas */
const groups=document.querySelectorAll('.e26 .vlist,.e26 .vsteps,.e26 .vc>ol:not([class]),.e26 .opx,.e26 .vgar,.e26 .vfaq');
groups.forEach(g=>{g.classList.add('vivo-st');[...g.children].forEach((c,i)=>c.style.setProperty('--k',i))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vivo-on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('.e26 .vtw,.e26 .vivo-st').forEach(el=>io.observe(el));

/* cabecera que se inclina */
if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.e26 .vis').forEach(v=>{
  const p=v.parentElement;p.addEventListener('mousemove',e=>{const r=v.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;v.style.setProperty('--ry',(x*6).toFixed(2)+'deg');v.style.setProperty('--rx',(-y*5).toFixed(2)+'deg')});
  p.addEventListener('mouseleave',()=>{v.style.setProperty('--ry','0deg');v.style.setProperty('--rx','0deg')})});

/* imágenes que se amplían */
const imgs=[...document.querySelectorAll('.e26 main img')].filter(i=>!i.closest('a,.vis,button,.bk,.pv,.vivo-no')&&(i.naturalWidth>=500||+i.getAttribute('width')>=500));
if(imgs.length){const lb=document.createElement('div');lb.id='vivo-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.innerHTML='<img alt=""><button type="button" aria-label="'+(EN?'Close':'Cerrar')+'">×</button>';document.body.appendChild(lb);
  const big=lb.querySelector('img'),close=()=>{lb.classList.remove('on')};
  imgs.forEach(i=>{i.classList.add('vivo-zoom');i.tabIndex=0;i.setAttribute('role','button');const open=()=>{big.src=i.currentSrc||i.src;big.alt=i.alt;lb.classList.add('on');lb.querySelector('button').focus()};i.addEventListener('click',open);i.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
  lb.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()})}

/* cifras que cuentan al aparecer */
const nums=[...document.querySelectorAll('.e26 .kpi b,.e26 .vnum b,.e26 [data-cuenta]')].filter(el=>/^\s*[\d.,]+\s*[%€+]?\s*$/.test(el.textContent)&&!/\d[.,]\d{1,2}\b/.test(el.textContent.replace(/(\d)\.(\d{3})/g,'$1$2')));
if(!still)nums.forEach(el=>{const raw=el.textContent,n=+raw.replace(/[^\d]/g,'');if(!n)return;el.classList.add('vivo-n');
  const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-k,3),v=Math.round(n*e);el.textContent=raw.replace(/[\d.,]+/,String(v).replace(/\B(?=(\d{3})+(?!\d))/g,EN?',':'.'));if(k<1)requestAnimationFrame(f);else el.textContent=raw};requestAnimationFrame(f)},{threshold:.6});o.observe(el)});
})();
