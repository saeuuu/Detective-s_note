// 구글 로그인: 사용자 구별만 한다. 명단은 계정별로 나눠 이 브라우저에 저장한다.
(()=>{const cfg=window.NB_FB,F=window.FBA,$=i=>document.getElementById(i),me=$('me');if(!cfg||!F||!me)return;
const KEYS=['notebook-v1','notebook-img','notebook-guide','notebook-plan'],get=()=>{try{return localStorage.getItem('notebook-uid')||''}catch{return''}};
let auth;try{auth=F.init(cfg)}catch(e){console.error(e);return}
// 계정 버튼은 지난번 모습을 바로 그린다. 로그인 확인을 기다렸다 그리면 새로 고침 때 메뉴가 밀린다.
const draw=(n,p)=>{const b=$('lg');b.replaceChildren();if(n==null){b.textContent='로그인';return}if(p){const i=new Image(28,28);i.src=p;i.alt='';i.referrerPolicy='no-referrer';b.append(i)}const s=document.createElement('span');s.textContent=n;b.append(s)};
let last=null;try{last=JSON.parse(localStorage.getItem('notebook-me')||'null')}catch{}
me.hidden=false;if(get()&&last)draw(last.n,last.p);else draw(null);
const say=t=>window.toast?.(t);
// ---- 기기 간 동기화: 명단·파티·위기 등급·공략 체크를 계정 문서 하나(users/<uid>)에 저장한다. 본인만 읽고 쓴다.
// 늦게 저장한 쪽이 이긴다. 빈 명단은 다른 기기의 내용을 덮어쓰지 않는다.
const SK=['notebook-v1','notebook-plan','notebook-guide'],DOC=id=>`https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/users/${id}`,
 rawSet=Storage.prototype.setItem,put=(k,v)=>{try{rawSet.call(localStorage,k,String(v))}catch{}},
 pack=id=>{const o={};for(const k of SK){const v=localStorage.getItem(k+':'+id);if(v!=null)o[k]=v}return o},
 filled=o=>{try{const d=JSON.parse(o['notebook-v1']||'{}');return Object.keys(d.own||{}).length>0||(d.saved||[]).length>0}catch{return false}},
 lt=id=>+localStorage.getItem('notebook-sync:'+id)||0;
let U=null,tm=0,pulled=0;const stat=r=>{const e=$('ms');if(!e)return;const d=new Date,h=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');e.textContent=r===true||r&&(r.ok||r.status==404)?`기기 간 동기화 켜짐 · ${h} 확인`:r&&r.status==403?'동기화 안 됨: 서버 권한 규칙이 막고 있습니다':'동기화 안 됨: 서버에 연결하지 못했습니다'};
const push=async()=>{clearTimeout(tm);if(!U)return;const id=U.uid,o=pack(id),t=lt(id);if(!t||!filled(o)&&t<2)return;
 try{const tok=await U.getIdToken();stat(await fetch(DOC(id),{method:'PATCH',keepalive:true,headers:{Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify({fields:{d:{stringValue:JSON.stringify(o)},t:{integerValue:String(t)}}})}))}catch{stat(null)}};
const pull=async()=>{if(!U)return;pulled=Date.now();const id=U.uid;try{const tok=await U.getIdToken(),r=await fetch(DOC(id),{headers:{Authorization:'Bearer '+tok}});stat(r);
  const L=lt(id)||(filled(pack(id))?1:0);
  if(r.status==404){if(L){if(L<2)put('notebook-sync:'+id,Date.now());push()}return}
  if(!r.ok)return;const j=await r.json(),rt=+(j.fields?.t?.integerValue||0);let o={};try{o=JSON.parse(j.fields.d.stringValue)}catch{}
  if(rt>L&&(filled(o)||!filled(pack(id)))){let ch=false;for(const k of SK){const cur=localStorage.getItem(k+':'+id);if(o[k]!=null&&o[k]!==cur){put(k+':'+id,o[k]);ch=true}}
   put('notebook-sync:'+id,rt);if(ch){try{sessionStorage.setItem('nb-pulled','1')}catch{}location.reload()}}
  else if(L>rt||L&&!filled(o)){if(L<2)put('notebook-sync:'+id,Date.now());push()}}catch{}};
Storage.prototype.setItem=function(k,v){const old=this===localStorage&&U?localStorage.getItem(k):null;rawSet.call(this,k,v);
 if(this===localStorage&&U&&SK.some(x=>k==x+':'+U.uid)&&old!==String(v)){put('notebook-sync:'+U.uid,Date.now());clearTimeout(tm);tm=setTimeout(push,1200)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(tm)push()}else if(U&&Date.now()-pulled>30000)pull()});
try{if(sessionStorage.getItem('nb-pulled')){sessionStorage.removeItem('nb-pulled');setTimeout(()=>say('다른 기기에서 저장한 내용을 불러왔습니다.'),900)}}catch{}
const login=()=>F.login(auth).catch(e=>{if(!/popup-closed|cancelled/.test(e.code||''))say('로그인하지 못했습니다. 팝업 차단을 확인해 주세요.')});
F.onChange(auth,u=>{const id=u?u.uid:'';if(id!=get()){try{if(id){localStorage.setItem('notebook-uid',id);
   // 로그인 기능이 생기기 전 이 브라우저에 있던 명단은 처음 로그인한 계정으로 옮긴다
   if(!localStorage.getItem('notebook-v1:'+id))for(const k of KEYS){const v=localStorage.getItem(k);if(v!=null)localStorage.setItem(k+':'+id,v)}
   for(const k of KEYS)localStorage.removeItem(k)}else localStorage.removeItem('notebook-uid')}catch{}
  location.reload();return}
 U=u||null;if(u)pull();
 if(u){const n=u.displayName||'내 계정',p=u.photoURL||'';if(!last||last.n!=n||last.p!=p){draw(n,p);last={n,p};try{localStorage.setItem('notebook-me',JSON.stringify(last))}catch{}}$('mn').textContent=u.email||''}else{draw(null);try{localStorage.removeItem('notebook-me')}catch{}}});
$('lg').addEventListener('click',()=>{if(get())$('mm').hidden=!$('mm').hidden;else login()});
$('lo').addEventListener('click',()=>F.logout(auth));
document.addEventListener('click',e=>{if(e.target.closest('[data-login]'))login();else if(!e.target.closest('#me'))$('mm').hidden=true});
})();
