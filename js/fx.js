// 화면 전환, 등장, 기울임 같은 움직임. 내용에는 손대지 않는다.
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)'),hover=matchMedia('(hover:hover)');
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

// 헤더: 스크롤하면 유리판처럼
const hd=document.querySelector('header'),hero=document.querySelector('.hero');
addEventListener('scroll',()=>{hd.classList.toggle('sc',scrollY>8);if(hero&&scrollY<900)hero.style.setProperty('--sy',scrollY)},{passive:true});

// 화면에 들어올 때: 차례로 떠오르기, 숫자 올라가기
const order=r=>{for(const p of $$('.ros,.pool,#decks,#dexl,.kpi,.grow ul,.gl,.flt,.what,#slots',r))[...p.children].forEach((c,i)=>c.style.setProperty('--n',i))};
const count=el=>{const m=el.textContent.match(/\d+/);if(!m)return;const to=+m[0],t0=performance.now(),txt=el.textContent;
 const step=t=>{const k=Math.min(1,(t-t0)/700),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=txt.replace(/\d+/,v);if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)};
let off;
addEventListener('nb:view',e=>{const s=document.getElementById('v-'+e.detail);if(!s||calm.matches)return;
 order(s);s.classList.remove('enter');void s.offsetWidth;s.classList.add('enter');clearTimeout(off);off=setTimeout(()=>s.classList.remove('enter'),1300);
 $$('.kpi .big,.grow .big',s).forEach(count)});

// 첫 화면: 스크롤에 맞춰 나타나기
if(!calm.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}),{threshold:.15});
 $$('.show .in>h2,.show .in>p,.show .four,.what>div').forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--n',i%4);io.observe(el)})}

// 탐정 대사: 한 글자씩
const typing=new WeakMap();
const type=p=>{const full=p.textContent;if(calm.matches||!full||typing.get(p)===full)return;typing.set(p,full);p.setAttribute('aria-label',full);p.classList.add('typing');let i=0;
 const tick=()=>{if(typing.get(p)!==full)return;i+=2;p.textContent=full.slice(0,i);mo.takeRecords();if(i<full.length)setTimeout(tick,22);else{p.classList.remove('typing');typing.delete(p)}};tick()};
const mo=new MutationObserver(ms=>{for(const m of ms){const p=m.target.nodeType==1?m.target:m.target.parentElement;if(p&&p.matches('.talk p'))type(p)}});
const watch=p=>mo.observe(p,{childList:true,characterData:true,subtree:true});
$$('.talk p').forEach(watch);

// 초상 카드: 포인터를 따라 기울고 빛이 스친다
if(hover.matches){let cur;
 const clear=()=>{if(cur){cur.classList.remove('tilt');cur.style.removeProperty('--rx');cur.style.removeProperty('--ry');cur=null}};
 addEventListener('pointermove',e=>{if(calm.matches)return;const c=e.target.closest?.('.c');if(!c||!c.querySelector(':scope>img.p')){clear();return}
  if(c!==cur){clear();cur=c;c.classList.add('tilt')}
  const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  c.style.setProperty('--rx',((x-.5)*10).toFixed(2));c.style.setProperty('--ry',((.5-y)*8).toFixed(2));c.style.setProperty('--mx',(x*100).toFixed(1));c.style.setProperty('--my',(y*100).toFixed(1))},{passive:true});
 document.addEventListener('pointerleave',clear)}

// 메뉴: 고르면 닫고, Esc로 닫는다
const nav=document.querySelector('nav'),shut=()=>{nav.classList.add('shut');document.activeElement?.blur()};
nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});nav.addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
nav.addEventListener('pointerleave',()=>nav.classList.remove('shut'));nav.addEventListener('pointerover',e=>{if(e.target.closest('.top'))nav.classList.remove('shut')});

// 알림
let tt;window.toast=m=>{const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
})();
