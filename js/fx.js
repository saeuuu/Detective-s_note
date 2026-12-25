// 화면 전환, 등장, 기울임 같은 움직임. 내용에는 손대지 않는다.
(()=>{
const calm=matchMedia('(max-width:0px)'),hover=matchMedia('(hover:hover)');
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
const typing=new WeakMap(),typed=new WeakMap();
// 글자 수는 지난 시간으로 계산한다. 타이머가 늦거나 끊겨도 마지막에 전체 문장을 반드시 채운다.
const type=p=>{const now=p.textContent,cur=typing.get(p);
 if(cur&&(now===cur.full||cur.full.startsWith(now)))return;            // 내가 찍는 중인 글자
 if(calm.matches||!now){if(cur){clearTimeout(cur.end);typing.delete(p);p.classList.remove('typing')}return}
 if(!cur&&typed.get(p)===now)return;                                   // 같은 문장은 다시 찍지 않는다
 if(cur)clearTimeout(cur.end);
 const full=now,t0=performance.now(),job={full,end:0};typing.set(p,job);typed.set(p,full);p.setAttribute('aria-label',full);p.classList.add('typing');
 const done=()=>{if(typing.get(p)!==job)return;clearTimeout(job.end);typing.delete(p);p.classList.remove('typing');if(p.textContent!==full)p.textContent=full};
 const tick=()=>{if(typing.get(p)!==job)return;const n=Math.min(full.length,2+Math.floor((performance.now()-t0)/11));if(n>=full.length)return done();const part=full.slice(0,n);if(p.textContent!==part)p.textContent=part;setTimeout(tick,22)};
 job.end=setTimeout(done,full.length*11+600);tick()};
const mo=new MutationObserver(ms=>{const seen=new Set;for(const m of ms){const p=m.target.nodeType==1?m.target:m.target.parentElement;if(p&&p.matches('.talk p')&&!seen.has(p)){seen.add(p);type(p)}}});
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

// 슬라이더: 채워진 만큼 선이 금빛으로 바뀐다
const fillR=r=>r.style.setProperty('--v',((r.value-r.min)/(r.max-r.min)*100).toFixed(1)+'%');let rq;
const allR=()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>$$('main input[type=range]').forEach(fillR))};
addEventListener('input',e=>{if(e.target.type=='range')fillR(e.target)});new MutationObserver(allR).observe(document.querySelector('main'),{childList:true,subtree:true});allR();

// 첫 화면 제목: 글자 단위로 나눠 차례로 맺히게 한다
const h1=document.querySelector('.hero h1');if(h1&&!calm.matches){let i=0;h1.setAttribute('aria-label',h1.textContent);[...h1.childNodes].forEach(n=>{if(n.nodeType!=3)return;const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement('span');s.style.whiteSpace='nowrap';s.setAttribute('aria-hidden','true');[...w].forEach(c=>{const b=document.createElement('span');b.className='ch';b.textContent=c;b.style.setProperty('--i',i++);s.append(b)});f.append(s)});n.replaceWith(f)})}

// 도감: 누른 초상이 상세 창의 그림으로 이어진다
document.getElementById('dexl')?.addEventListener('click',e=>{const c=e.target.closest('[data-d]'),im=c?.querySelector('img');if(!im||calm.matches||!document.startViewTransition)return;if(c._vt){c._vt=0;return}
 e.stopImmediatePropagation();im.style.viewTransitionName='portrait';const t=document.startViewTransition(()=>{im.style.viewTransitionName='';c._vt=1;c.click();const d=document.querySelector('#dlg img.p');if(d)d.style.viewTransitionName='portrait'});
 t.finished.finally(()=>{const d=document.querySelector('#dlg img.p');if(d)d.style.viewTransitionName=''})},true);

// 알림
let tt;window.toast=m=>{const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
})();
