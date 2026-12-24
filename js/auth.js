// 구글 로그인: 사용자 구별만 한다. 명단은 계정별로 나눠 이 브라우저에 저장한다.
(()=>{const cfg=window.NB_FB,F=window.FBA,$=i=>document.getElementById(i),me=$('me');if(!cfg||!F||!me)return;
const KEYS=['notebook-v1','notebook-img','notebook-guide','notebook-plan'],get=()=>{try{return localStorage.getItem('notebook-uid')||''}catch{return''}};
let auth;try{auth=F.init(cfg)}catch(e){console.error(e);return}
me.hidden=false;$('lg').textContent='로그인';
const say=t=>window.toast?.(t);
const login=()=>F.login(auth).catch(e=>{if(!/popup-closed|cancelled/.test(e.code||''))say('로그인하지 못했습니다. 팝업 차단을 확인해 주세요.')});
F.onChange(auth,u=>{const id=u?u.uid:'';if(id!=get()){try{if(id){localStorage.setItem('notebook-uid',id);
   // 로그인 기능이 생기기 전 이 브라우저에 있던 명단은 처음 로그인한 계정으로 옮긴다
   if(!localStorage.getItem('notebook-v1:'+id))for(const k of KEYS){const v=localStorage.getItem(k);if(v!=null)localStorage.setItem(k+':'+id,v)}
   for(const k of KEYS)localStorage.removeItem(k)}else localStorage.removeItem('notebook-uid')}catch{}
  location.reload();return}
 const b=$('lg');b.replaceChildren();if(u){if(u.photoURL){const i=new Image(28,28);i.src=u.photoURL;i.alt='';i.referrerPolicy='no-referrer';b.append(i)}const s=document.createElement('span');s.textContent=u.displayName||'내 계정';b.append(s);$('mn').textContent=u.email||''}else b.textContent='로그인'});
$('lg').addEventListener('click',()=>{if(get())$('mm').hidden=!$('mm').hidden;else login()});
$('lo').addEventListener('click',()=>F.logout(auth));
document.addEventListener('click',e=>{if(e.target.closest('[data-login]'))login();else if(!e.target.closest('#me'))$('mm').hidden=true});
})();
