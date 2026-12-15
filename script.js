const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const views=$$('.view'),menu=$('#menu'),burger=$('.burger'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(el){const to=+el.dataset.count,suf=el.dataset.suf||'';if(RM){el.textContent=to+suf;return}const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1300,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-count]',e.target).forEach(count);io.unobserve(e.target)}}),{threshold:.12});
function init(){
    $$('.track').forEach(t=>[...t.children].forEach(c=>t.appendChild(c.cloneNode(true))));
  $$('.band div').forEach(d=>d.innerHTML+=d.innerHTML);
  $$('.rv,.mask').forEach(e=>{if(RM){e.classList.add('in');$$('[data-count]',e).forEach(count)}else io.observe(e)});
}
init();
const closeMenu=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.textContent='Menú';$$('.dd').forEach(d=>d.classList.remove('open'))};
$$('.menu a').forEach(a=>a.addEventListener('click',closeMenu));
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'Cerrar':'Menú'};
$$('.dd>button').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=b.parentElement,o=!d.classList.contains('open');$$('.dd').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(o){d.classList.add('open');b.setAttribute('aria-expanded','true')}});
document.addEventListener('click',()=>$$('.dd').forEach(d=>d.classList.remove('open')));
$$('#steps .st button').forEach(b=>b.onclick=()=>{const s=b.parentElement,o=!s.classList.contains('open');$$('#steps .st').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(o){s.classList.add('open');b.setAttribute('aria-expanded','true')}});
const lb=$('#lb');
function openLb(t){const old=$('.pgl',lb);if(old)old.remove();const g=$('.pg',t),im=lb.firstElementChild;if(g){im.style.display='none';const d=g.cloneNode();d.className='pgl';d.style.width='min(92vw,calc(92svh * '+g.style.aspectRatio.replace('/ ','/')+'))';lb.appendChild(d)}else{const i=$('img',t);im.style.display='';im.src=i.src;im.alt=i.alt}lb.classList.add('on')}
$$('.tile,.gal figure').forEach(t=>{t.onclick=()=>openLb(t);t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(t)}}});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const hi=$('#playhouse .himg');addEventListener('scroll',()=>{const r=hi.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)hi.style.setProperty('--py',-Math.min(Math.max(-r.top,0)*.15,60)+'px')},{passive:true});

const pv=$('#pv');
function route(){
  const id=location.hash.slice(1),p=id?$$('.pview').find(x=>x.id===id):null;
  $$('.pview').forEach(x=>x.hidden=x!==p);
  pv.classList.toggle('on',!!p);pv.setAttribute('aria-hidden',p?'false':'true');
  document.documentElement.style.overflow=p?'hidden':'';
  if(p){pv.scrollTop=0;$$('.rv,.mask',p).forEach(e=>{e.classList.remove('in');if(RM)e.classList.add('in');else io.observe(e)})}
}
addEventListener('hashchange',route);route();
addEventListener('keydown',e=>{if(e.key==='Escape'&&pv.classList.contains('on')){const p=$$('.pview').find(x=>!x.hidden);if(p)location.hash=p.dataset.back}});

function fitT(){const el=$('.htitle'),t=el&&el.firstElementChild;if(!t)return;const w=el.clientWidth;if(!w)return;t.style.display='inline-block';el.style.fontSize='100px';const sw=t.getBoundingClientRect().width;el.style.fontSize=Math.max(18,Math.min(150,Math.floor(100*w/sw*.97)))+'px';t.style.display=''}
fitT();if(document.fonts)document.fonts.ready.then(fitT);addEventListener('resize',fitT);

$$('.flip').forEach(f=>{f.addEventListener('click',()=>f.classList.toggle('on'));f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}})});
const stg=$('.stg');if(stg){new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){stg.classList.add('go');o.disconnect()}}),{threshold:.2}).observe(stg)}

/* zoom de transición: Qué es KAIROS → Público objetivo */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=document.querySelector('[data-zout] > .two'),i=document.querySelector('[data-zin] > .two'),so=document.querySelector('[data-zout]'),si=document.querySelector('[data-zin]');if(!o||!i)return;const cl=v=>Math.max(0,Math.min(1,v));let t=0;
function tick(){t=0;const vh=innerHeight;
const a=so.getBoundingClientRect();
const po=cl(-a.top/(Math.min(a.height,vh)*.8));/* 0 → 1 mientras la sección sale */
o.style.transform='scale('+(1+po*.3).toFixed(3)+')';o.style.opacity=Math.max(0,1-po*1.1).toFixed(3);
const b=si.getBoundingClientRect();const pi=cl((vh-b.top)/(vh*.9));/* 0 → 1 mientras la sección entra */
i.style.transform='scale('+(.82+pi*.18).toFixed(3)+')';i.style.opacity=(.15+pi*.85).toFixed(3)}
const req=()=>{if(!t)t=requestAnimationFrame(tick)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);tick()})();

/* galería de proyectos con filtro */
(()=>{const g=$('#pgal');if(!g)return;const chips=$$('.chip');function setF(f){chips.forEach(c=>c.classList.toggle('on',c.dataset.f===f));$$('.pc',g).forEach(c=>{c.hidden=!(f==='todos'||c.dataset.cat.split(' ').includes(f))})}
chips.forEach(c=>c.onclick=()=>setF(c.dataset.f));$$('.menu a[data-f]').forEach(a=>a.addEventListener('click',()=>setF(a.dataset.f)))})();
