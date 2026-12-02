(()=>{
const EN=document.documentElement.lang==='en';
const fmt=v=>{const s=String(Math.round(v));return s.replace(/\B(?=(\d{3})+(?!\d))/g,EN?',':'.')};
const eur=v=>EN?'€'+fmt(v):fmt(v)+' €';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tween=(el,to)=>{const from=+el.dataset.v||0;el.dataset.v=to;if(still||from===to){el.textContent=eur(to);return}const t0=performance.now(),d=420;const f=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=eur(from+(to-from)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};

/* reserva de ejemplo */
document.querySelectorAll('.bk').forEach(bk=>{
  const st=bk.dataset.st?document.getElementById(bk.dataset.st):null;
  const go=bk.querySelector('.bk-go'),ok=bk.querySelector('.bk-ok p');
  const days=[...bk.querySelectorAll('.bk-d button')],hrs=[...bk.querySelectorAll('.bk-h button')];
  let d=null,h=null;
  const reset=()=>{bk.classList.remove('done');st&&st.classList.remove('on')};
  const paint=()=>{go.disabled=!(d&&h);go.textContent=d&&h?bk.dataset.go.replace('{d}',d.dataset.n).replace('{h}',h.textContent):bk.dataset.idle};
  days.forEach(b=>b.addEventListener('click',()=>{days.forEach(x=>x.classList.toggle('on',x===b));d=b;const off=(b.dataset.x||'').split(',');hrs.forEach((x,i)=>{x.disabled=off.includes(String(i));if(x.disabled&&x===h){x.classList.remove('on');h=null}});reset();paint()}));
  hrs.forEach(b=>b.addEventListener('click',()=>{hrs.forEach(x=>x.classList.toggle('on',x===b));h=b;reset();paint()}));
  go.addEventListener('click',()=>{if(!(d&&h))return;ok.textContent=bk.dataset.ok.replace('{d}',d.dataset.n).replace('{h}',h.textContent);bk.classList.add('done');st&&st.classList.add('on')});
  days[0]&&days[0].click();
});

/* vista previa que se completa */
document.querySelectorAll('.pv').forEach(pv=>{
  const ins=[...pv.querySelectorAll('.pv-list input')],n=pv.querySelector('.pv-hd b'),bar=pv.querySelector('.pv-bar i');
  const u=()=>{let c=0;ins.forEach(i=>{if(i.checked)c++;pv.querySelectorAll('.pv-out [data-k="'+i.dataset.k+'"]').forEach(el=>el.classList.toggle('on',i.checked))});n.textContent=c+'/'+ins.length;bar.style.width=(c/ins.length*100)+'%'};
  pv.addEventListener('change',u);u();
});

/* presupuesto */
document.querySelectorAll('.qb').forEach(qb=>{
  const out=qb.querySelector('.qb-out strong'),ul=qb.querySelector('.qb-out ul');
  const u=()=>{const kit=qb.querySelector('input[data-kit]:checked');qb.querySelectorAll('input[data-nokit]').forEach(i=>{i.disabled=!!kit;if(kit)i.checked=false});
    let t=0,rows='';qb.querySelectorAll('input:checked').forEach(i=>{t+=+i.dataset.eur;rows+='<li><span>'+i.dataset.n+'</span><span>'+eur(+i.dataset.eur)+' · '+i.dataset.t+'</span></li>'});
    ul.innerHTML=rows;tween(out,t)};
  qb.addEventListener('change',u);u();
});

/* contador de caracteres */
document.querySelectorAll('.cnt').forEach(c=>{
  const ta=c.querySelector('textarea'),b=c.querySelector('.cnt-f b'),w=c.querySelector('.cnt-w'),max=+ta.dataset.max,bad=(ta.dataset.bad||'').split('|').filter(Boolean);
  const u=()=>{const v=ta.value,l=v.length;b.textContent=fmt(l)+' / '+fmt(max);b.classList.toggle('over',l>max);
    const low=v.toLowerCase();w.innerHTML=bad.map(x=>[x.slice(0,x.indexOf(':')),x.slice(x.indexOf(':')+1)]).filter(x=>low.includes(x[0])).map(x=>'<span>'+x[1]+'</span>').join('')};
  ta.addEventListener('input',u);u();
});

/* pestañas comparadoras */
document.querySelectorAll('.vs').forEach(vs=>{
  const bs=[...vs.querySelectorAll('.vs-tabs button')],ps=[...vs.querySelectorAll('.vs-p')],pill=vs.querySelector('.vs-tabs i');
  const set=k=>{bs.forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-selected',i===k)});ps.forEach((p,i)=>p.classList.toggle('on',i===k));const b=bs[k];pill.style.width=b.offsetWidth+'px';pill.style.transform='translateX('+(b.offsetLeft-4)+'px)'};
  bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0);addEventListener('resize',()=>set(bs.findIndex(b=>b.classList.contains('on'))));
});

/* calculadora de comisiones */
const r=document.getElementById('calc-com');
if(r){const $=i=>document.getElementById(i);
  const u=()=>{const n=+$('r-n').value||0,p=+$('r-p').value||0,c=Math.min(100,+$('r-c').value||0)/100,k=Math.min(10,+$('r-k').value||0)/10;
    const y=n*p*c*12,s=y*k;tween($('r-o1'),y);tween($('r-o2'),s);
    const m=s>0?Math.ceil(600/(s/12)):0;$('r-o3').textContent=m?(m+' '+(m===1?r.dataset.m1:r.dataset.mn)):r.dataset.never};
  r.addEventListener('input',u);u()}
})();
(()=>{
/* marca: colores, letra y nombre */
document.querySelectorAll('.mc').forEach(lg=>{
  const out=lg.querySelector('.mc-out'),inp=lg.querySelector('input'),names=lg.querySelectorAll('[data-nm]'),ini=lg.querySelector('.mc-app i');
  lg.querySelectorAll('.mc-sw:not(.mc-ty) button').forEach(b=>b.addEventListener('click',()=>{lg.querySelectorAll('.mc-sw:not(.mc-ty) button').forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c.split(',');['--c1','--c2','--c3'].forEach((v,i)=>out.style.setProperty(v,c[i]))}));
  lg.querySelectorAll('.mc-ty button').forEach(b=>b.addEventListener('click',()=>{lg.querySelectorAll('.mc-ty button').forEach(x=>x.classList.toggle('on',x===b));out.style.setProperty('--f',b.dataset.f)}));
  const nm=()=>{const v=inp.value.trim()||inp.placeholder;names.forEach(n=>n.textContent=v);ini.textContent=v.charAt(0).toUpperCase()};inp.addEventListener('input',nm);nm();
});
/* automatización: recorrido paso a paso */
document.querySelectorAll('.fl').forEach(fl=>{
  const lis=[...fl.querySelectorAll('.fl-steps li')],ol=fl.querySelector('.fl-steps'),go=fl.querySelector('.fl-go'),msg=fl.querySelector('.fl-msg'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set=k=>{lis.forEach((l,i)=>l.classList.toggle('on',i<=k));const last=lis[Math.max(0,k)];ol.style.setProperty('--h',k<0?'0px':(last.offsetTop+22-22)+'px');if(k>=0){msg.textContent=lis[k].dataset.m;msg.classList.remove('anim');msg.offsetWidth;msg.classList.add('anim')}};
  let t=[];const play=()=>{t.forEach(clearTimeout);t=[];go.disabled=true;set(-1);msg.textContent=fl.dataset.wait;lis.forEach((l,i)=>t.push(setTimeout(()=>{set(i);if(i===lis.length-1)go.disabled=false},still?0:400+i*1100)))};
  go.addEventListener('click',play);lis.forEach((l,i)=>l.addEventListener('click',()=>{t.forEach(clearTimeout);go.disabled=false;set(i)}));
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();play()}},{threshold:.4});io.observe(fl);
});
})();
/* escaparate de marcas */
document.querySelectorAll('.bs').forEach(bs=>{
  const bt=[...bs.querySelectorAll('.bs-list button')],ps=[...bs.querySelectorAll('.bs-p')],cap=bs.querySelector('.bs-cap span'),lk=bs.querySelector('.bs-cap a');
  bs.querySelectorAll('.bs-mo').forEach(m=>[...m.children].forEach((s,i)=>s.style.setProperty('--k',i)));
  const go=i=>{bt.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)});
    ps.forEach((p,j)=>{if(j===i)p.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')});p.classList.toggle('on',j===i)});
    cap.textContent=bt[i].dataset.cap;lk.hidden=!bt[i].dataset.href;if(bt[i].dataset.href)lk.href=bt[i].dataset.href;
    if(innerWidth<=860){const l=bt[i].closest('.bs-list');l.scrollTo({left:bt[i].parentElement.offsetLeft-(l.clientWidth-bt[i].offsetWidth)/2,behavior:'smooth'})}};
  bt.forEach((b,i)=>b.addEventListener('click',()=>go(i)));go(0);
});
