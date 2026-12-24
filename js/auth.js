// 구글 로그인: 사용자 구별만 한다. 명단은 계정별로 나눠 이 브라우저에 저장한다.
(()=>{const cfg=window.NB_FB,F=window.FBA,$=i=>document.getElementById(i),me=$('me');if(!cfg||!F||!me)return;
const KEYS=['notebook-v1','notebook-img','notebook-guide','notebook-plan'],get=()=>{try{return localStorage.getItem('notebook-uid')||''}catch{return''}};
let auth;try{auth=F.init(cfg)}catch(e){console.error(e);return}
// 계정 버튼은 지난번 모습을 바로 그린다. 로그인 확인을 기다렸다 그리면 새로 고침 때 메뉴가 밀린다.
const draw=(n,p)=>{const b=$('lg');b.replaceChildren();if(n==null){b.textContent='로그인';return}if(p){const i=new Image(28,28);i.src=p;i.alt='';i.referrerPolicy='no-referrer';b.append(i)}const s=document.createElement('span');s.textContent=n;b.append(s)};
let last=null;try{last=JSON.parse(localStorage.getItem('notebook-me')||'null')}catch{}
me.hidden=false;if(get()&&last)draw(last.n,last.p);else draw(null);
const say=t=>window.toast?.(t);
const login=()=>F.login(auth).catch(e=>{if(!/popup-closed|cancelled/.test(e.code||''))say('로그인하지 못했습니다. 팝업 차단을 확인해 주세요.')});
F.onChange(auth,u=>{const id=u?u.uid:'';if(id!=get()){try{if(id){localStorage.setItem('notebook-uid',id);
   // 로그인 기능이 생기기 전 이 브라우저에 있던 명단은 처음 로그인한 계정으로 옮긴다
   if(!localStorage.getItem('notebook-v1:'+id))for(const k of KEYS){const v=localStorage.getItem(k);if(v!=null)localStorage.setItem(k+':'+id,v)}
   for(const k of KEYS)localStorage.removeItem(k)}else localStorage.removeItem('notebook-uid')}catch{}
  location.reload();return}
 if(u){const n=u.displayName||'내 계정',p=u.photoURL||'';if(!last||last.n!=n||last.p!=p){draw(n,p);last={n,p};try{localStorage.setItem('notebook-me',JSON.stringify(last))}catch{}}$('mn').textContent=u.email||''}else{draw(null);try{localStorage.removeItem('notebook-me')}catch{}}});
$('lg').addEventListener('click',()=>{if(get())$('mm').hidden=!$('mm').hidden;else login()});
$('lo').addEventListener('click',()=>F.logout(auth));
document.addEventListener('click',e=>{if(e.target.closest('[data-login]'))login();else if(!e.target.closest('#me'))$('mm').hidden=true});
})();
