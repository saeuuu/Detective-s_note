{
const $=i=>document.getElementById(i),E={연소:'#e0694a',응결:'#76bfe6',전격:'#d6c258',중력:'#9b7be0',방사:'#8dbb5c',정화:'#d9d6ea',부식:'#b5739b'};
// 자체 제작 속성 문양 (24x24)
const G={연소:'M12 2c1 5 6 7 6 12a6 6 0 0 1-12 0c0-3 2-4 3-7 1 2 2 2 3 4 1-3 0-6 0-9z',응결:'M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 4l3 3 3-3M9 20l3-3 3 3',전격:'M14 2 5 13h6l-2 9 10-12h-6z',중력:'M12 9a3 3 0 1 0 .01 0M2 12c4-7 16-7 20 0-4 7-16 7-20 0z',방사:'M12 10a2 2 0 1 0 .01 0M12 8V2M8.500 14 3 17M15.500 14 21 17M7 4a9 9 0 0 0-4 8M17 4a9 9 0 0 1 4 8M8 20a9 9 0 0 0 8 0',정화:'M12 2l2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z',부식:'M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13zM9 15a1.500 1.500 0 1 0 .01 0M14 12a1 1 0 1 0 .01 0M14 18a1 1 0 1 0 .01 0'};
const BM={m:'메탈 블러드 이빨과 발톱',r:'수신기',t:'메이드의 명찰',p:'전력 코어',c:'쇠사슬'},LQ={연소:'고온',응결:'응축',전격:'전도',중력:'암질',방사:'붕괴',정화:'순질',부식:'부식'};
// 이름|성급|속성|클래스|역할군|역할키|보스재료|일반재료|배아
const C=Object.fromEntries(`탐정|5|중력|히어로|스킬 딜러|d|금빛 겨우살이|m
신데렐라|5|연소|아웃로|스킬 딜러|d|금빛 겨우살이|m
틴슬리|5|정화|가디언|공명 제압|b|재활용 백사|r
신시아 2세|5|정화|윗니스|전장 서포터|s|캔뱅이|t|1
그라티아|5|응결|가디언|생존 힐러|h|가용 전격 코어|c
렉스|5|전격|히어로|공명 딜러|d|금빛 겨우살이|m
모르가네|5|부식|빅팀|공명 서포터|s|캔뱅이|t
코델리아|4|연소|빅팀|스킬 제압|b|재활용 백사|r
덜커덩 팀장|4|방사|세이비어|스킬 제압|b|재활용 백사|c
로른|4|전격|가디언|공명 제압|b|재활용 백사|r
알프|4|연소|히어로|공명 딜러|d|가용 전격 코어|m
벤담|4|응결|아웃로|공명 딜러|d|가용 전격 코어|m
퍼소|4|방사|가디언|생존 힐러|h|가용 전격 코어|c
페시|4|중력|가디언|생존 힐러|h|가용 전격 코어|c
아르고스|4|응결|윗니스|전장 서포터|s|캔뱅이|p
수잔|4|중력|가디언|전장 서포터|s|가용 전격 코어|c
그림|4|전격|윗니스|전장 서포터|s|캔뱅이|t
구시아|4|정화|세이비어|공명 서포터|s|캔뱅이|p|1
블루텅|4|방사|아웃로|전장 서포터|s|캔뱅이|t`.split('\n').map(l=>{const[n,st,e,cl,role,k,boss,mob,x]=l.split('|');return[n,{n,st:+st,e,cl,role,k,boss,mob,x}]}));
const NS=['틴슬리','신시아 2세','덜커덩 팀장','로른','퍼소','모르가네','구시아','블루텅'];
const namu=n=>'https://namu.wiki/w/'+encodeURIComponent(NS.includes(n)?n:n+'(실버 팰리스)');
const S={arca:['아카라이브 파티조합 공략 (추천 103)','https://arca.live/b/silverpalace/192440060'],arcac:['같은 아카라이브 글의 댓글','https://arca.live/b/silverpalace/192440060'],ath:['All Things How 조합 정리','https://allthings.how/silver-palace-best-teams-all-13-team-comps-the-game-suggests/'],ld:['LDPlayer 추천 조합','https://kr.ldplayer.net/weblog/silver-palace-team-guide.html'],nw:['나무위키 탐정 문서의 추천 파티',namu('탐정')]};
// 파티 | 출처 | 표시 | 순위(작을수록 먼저) — 순위는 출처 성격과 등급으로 정함
const D=[['신데렐라,틴슬리,신시아 2세,그라티아','arca','지금 가장 강하다고 꼽히는 조합',1],
['탐정,틴슬리,수잔,페시','nw','여러 번 이름이 오른 조합',2],
['신데렐라,코델리아,아르고스,신시아 2세','ath','S 등급, 게임 내 추천',4],['렉스,로른,신시아 2세,모르가네','ath','S 등급, 게임 내 추천',4],
['렉스,로른,그림,그라티아','ld','연소 저항 보스 대응',5],['신데렐라,코델리아,수잔,그라티아','ath','A 등급, 게임 내 추천',6],['탐정,덜커덩 팀장,수잔,그라티아','ath','A 등급, 게임 내 추천',6],['탐정,덜커덩 팀장,수잔,퍼소','ath','A 등급, 게임 내 추천',6],['탐정,코델리아,신시아 2세,그라티아','ath','A 등급',7],['틴슬리,로른,그림,신시아 2세','ath','A 등급, 게임 내 추천',6],
['탐정,틴슬리,신시아 2세,퍼소','arcac','등급 평가가 없는 조합',8],['알프,틴슬리,신시아 2세,퍼소','arcac','등급 평가가 없는 조합',9],['탐정,로른,신시아 2세,퍼소','ld','스토리용 저투자 파티',9],
['탐정,덜커덩 팀장,그라티아,퍼소','ath','B 등급, 게임 내 추천',10],['벤담,로른,렉스,페시','ath','B 등급, 게임 내 추천',10],['구시아,로른,신시아 2세,페시','ath','B 등급, 게임 내 추천',10],['덜커덩 팀장,코델리아,탐정,그라티아','ath','B 등급, 게임 내 추천',10],['덜커덩 팀장,블루텅,수잔,퍼소','ath','B 등급',11],
['탐정,로른,알프,퍼소','ath','C 등급, 게임 내 추천',12],['수잔,덜커덩 팀장,아르고스,퍼소','ath','C 등급, 게임 내 추천',12],['코델리아,로른,그림,페시','ath','C 등급, 게임 내 추천',12]].map(([m,s,t,r])=>({m:m.split(','),s,r,g:s=='arca'?'S':(t.match(/^([SABC]) 등급/)||[])[1],t:t.replace(/^[SABC] 등급(, )?/,'').replace('등급 평가가 없는 조합','')}));
const BEST={탐정:'수잔',렉스:'그림',벤담:'아르고스',알프:'모르가네',틴슬리:'구시아'};
const AUTH=!!window.NB_FB,UID=AUTH?(()=>{try{return localStorage.getItem('notebook-uid')||''}catch{return''}})():'local',OUT=!UID,LS={getItem:k=>OUT?null:localStorage.getItem(UID=='local'?k:k+':'+UID),setItem:(k,v)=>{if(!OUT)localStorage.setItem(UID=='local'?k:k+':'+UID,v)}};document.documentElement.classList.toggle('out',OUT);const KEY='notebook-v1';const none=()=>!Object.keys(st.own).length,EMPTY=t=>OUT?`<div class="empty"><b>로그인이 필요합니다</b><p>구글 계정으로 로그인하면 내 명단과 파티가 계정별로 따로 저장됩니다. ${t}</p><button class="pri" data-login>구글 계정으로 로그인</button></div>`:`<div class="empty"><b>아직 내 캐릭터가 없습니다</b><p>${t}</p><a class="btn pri" href="#roster">스크린샷으로 불러오기</a></div>`;let st={own:{},p:[null,null,null,null],all:OUT,saved:[]},hist=[];
const clean=o=>{if(!o||typeof o!='object')return;const own={};for(const k in o.own||{})if(C[k])own[k]=Math.min(80,Math.max(1,o.own[k]|0||1));st={own,p:[0,1,2,3].map(i=>C[o.p?.[i]]?o.p[i]:null),all:!!o.all,saved:(Array.isArray(o.saved)?o.saved:[]).filter(x=>x&&Array.isArray(x.m)&&x.m.length==4&&x.m.every(n=>C[n])).slice(0,6).map(x=>({name:String(x.name||'내 파티').slice(0,12),m:x.m}))}};
try{const v=LS.getItem(KEY);if(v)clean(JSON.parse(v))}catch{}
const save=()=>{try{LS.setItem(KEY,JSON.stringify(st))}catch{}};
const has=n=>n in st.own;
// 공식 사이트 이미지: a=아이콘, d=일러스트. 공개 전에는 교체하거나 허락을 받아야 한다.
const ID={탐정:0,알프:2,아르고스:3,신데렐라:4,'신시아 2세':5,퍼소:6,로른:7,그라티아:9,렉스:10,벤담:11,그림:12,'덜커덩 팀장':13,구시아:14,모르가네:15,코델리아:16,수잔:17,페시:18,블루텅:19,틴슬리:20};
let IM={};try{IM=JSON.parse(LS.getItem('notebook-img'))||{}}catch{}
for(const k in IM)if(!C[k]||!/^data:image\/jpeg;base64,[\w+/=]+$/.test(IM[k]))delete IM[k];
const face=n=>`<img class="f" src="${IM[n]||`img/a${ID[n]}.webp`}" alt="" width="115" height="115" draggable="false" decoding="sync">`;
const pic=n=>`<img class="p" src="${IM[n]||`img/d${ID[n]}.webp`}" alt="" width="360" height="480" draggable="false" decoding="sync">`;
const KEEP=Object.values(ID).flatMap(i=>['a','d'].map(k=>Object.assign(new Image(),{src:`img/${k}${i}.webp`})));
const star=n=>`<span class="st s${C[n].st}">★ ${C[n].st}성</span>`;
const inner=(n,f=pic)=>`${star(n)}${f(n)}<strong>${n}</strong><small>${C[n].e} · ${KN[C[n].k]}</small>`;
const card=(n,x='')=>`<div class="c s${C[n].st} ${x}" style="--e:${E[C[n].e]}">${inner(n)}${x?'<small>미보유</small>':''}</div>`;
// ---- 분석 ----
function analyse(p){
 const m=p.filter(Boolean),of=k=>m.filter(n=>C[n].k==k),left=4-m.length;let d=of('d'),b=of('b'),s=of('s'),h=of('h'),main=d[0]||(m.includes('틴슬리')?'틴슬리':null);const R=[];
 const free=k=>Object.keys(C).filter(n=>has(n)&&C[n].k==k&&!m.includes(n));
 const push=(name,t,x,f=[])=>R.push({name,t,x,f});
 if(!main)push('메인 딜러','no','처형과 폭발 피해를 맡을 딜러가 없습니다.',free('d'));
 else if(d.length>1)push('메인 딜러','part',`${d.join(', ')} 모두 딜러입니다. 출전 시간과 처형 기회를 나눠 써야 합니다.`);
 else push('메인 딜러','ok',d[0]?`${main} 중심 파티. 처형은 ${main} 차례에 넣는 편이 좋습니다.`:'틴슬리를 메인 딜러로 쓰는 예외 구성입니다. 빠른 교대가 필요합니다.');
 if(b.length>1)push('격파','part',`${b.join(', ')} 격파 역할이 겹칩니다. 한 자리는 서포터로 바꿀 수 있습니다.`);
 else if(b.length)push('격파','ok',b[0]=='틴슬리'?'틴슬리는 격파 중 그로기 속도와 피해가 가장 높다고 꼽힙니다.':b[0]=='코델리아'?'코델리아가 그로기를 채웁니다. 격파 네 명 중 속도는 가장 느린 편입니다.':b[0]=='덜커덩 팀장'?'덜커덩 팀장은 그로기 속도가 빠르지만 동작이 깁니다. 빠른 교대가 필요합니다.':'로른이 그로기를 채웁니다. 같은 전격인 렉스와 자주 묶입니다.');
 else if(s.length>1&&h.length)push('격파','part','격파가 없습니다. 서포터 두 명으로 대신하는 구성도 있습니다.',free('b'));
 else push('격파','no','그로기를 채울 격파가 없습니다.',free('b'));
 const bs=BEST[main];
 if(!s.length)push('서포터','no',main?`${main}의 피해를 키울 서포터가 없습니다. 가장 자주 꼽히는 짝은 ${bs}입니다.`:'서포터가 없습니다.',[...(bs&&has(bs)?[bs]:[]),...free('s').filter(n=>n!=bs)]);
 else if(bs&&s.includes(bs))push('서포터','ok',`${main}의 짝으로 가장 자주 꼽히는 ${J(bs,'이','가')} 있습니다.`);
 else if(s.includes('신시아 2세'))push('서포터','ok',`신시아 2세는 모든 딜러와 맞는 범용 서포터입니다.${bs?` ${main}의 전용 짝은 ${bs}입니다.`:''}`,bs&&has(bs)?[bs]:[]);
 else push('서포터','part',s.includes('블루텅')?'블루텅의 버프를 제대로 받는 딜러가 아직 없습니다.':`${J(s.join(', '),'은','는')} ${main||'이 파티'}의 전용 짝이 아닙니다.${bs?` 우선순위는 ${bs}, 신시아 2세 순입니다.`:''}`,[bs,'신시아 2세'].filter(n=>n&&has(n)&&!m.includes(n)));
 if(!h.length)push('생존과 충전','no','생존 캐릭터가 없습니다. 회복과 필살기 충전 효율을 함께 잃습니다.',free('h'));
 else if(h.length>1)push('생존과 충전','part',`생존 역할이 겹칩니다(${h.join(', ')}). 한 자리는 서포터가 낫습니다.`);
 else push('생존과 충전','ok',`${h[0]} 덕분에 필살기 충전 효율이 ${h[0]=='그라티아'?45:30}% 오릅니다.`);
 R.forEach(r=>{if(r.t=='no'&&left>0)r.t='wait'});
 const cnt={};m.forEach(n=>(cnt[C[n].e]??=[]).push(n));const same=Object.entries(cnt).filter(([,v])=>v.length>1).map(([e,v])=>`${e} ${v.length}명(${v.join(', ')})`);
 const mc={};m.forEach(n=>(mc[BM[C[n].mob]]??=[]).push(n));const mat=Object.entries(mc).filter(([,v])=>v.length>1).map(([e,v])=>`${e}: ${v.join(', ')}`);
 return{m,main,R,same,mat,left,s,h,b,bs,ok:R.filter(r=>r.t=='ok').length}}
const J=(w,a,b)=>{const n=(w.charCodeAt(w.length-1)-44032)%28;return w+(n&&!(b=='로'&&n==8)?a:b)};
const RK='SABCD',SAY={S:'승인',A:'승인',B:'조건부 승인',C:'보완 필요',D:'반려'},WHY={S:'손볼 데가 없군. 그대로 가.',A:'역할은 다 갖췄어. 써도 좋아.',B:'쓸 만해. 다만 아쉬운 데가 있어.',C:'이대로 보내긴 일러. 빈틈부터 메워.',D:'이건 승인 못 해. 다시 짜.'};
const same4=(x,y)=>x.length==4&&x.every(n=>y.includes(n));
function grade(m){if(m.length<4)return null;const d=D.find(d=>same4(m,d.m));if(d?.g)return{g:d.g,known:true};const a=analyse(m);return{g:a.ok==4?(a.s.includes(a.bs)?'S':'A'):a.ok==3?'B':a.ok==2?'C':'D'}}
// 한 명만 바꿔 등급이 오르는 가장 좋은 교체
function better(m,g){let best=null;m.forEach((x,i)=>Object.keys(st.own).forEach(n=>{if(m.includes(n))return;const t=[...m];t[i]=n;const q=RK.indexOf(grade(t).g);if(q<RK.indexOf(g)&&(!best||q<best.q||q==best.q&&C[n].k==C[x].k&&!best.k||q==best.q&&(C[n].k==C[x].k)==best.k&&st.own[n]-st.own[x]>best.l))best={q,x,n,g:RK[q],k:C[n].k==C[x].k,l:st.own[n]-(st.own[x]||0)}}));return best}
const gd=g=>`<span class="gd ${g}" role="img" aria-label="${g} 등급">${g}</span>`;
let sealed='',seen=[];
const LAB={ok:'충족',part:'보완',no:'부족',wait:'비어 있음'};
function setP(p){hist.push([...st.p]);if(hist.length>40)hist.shift();st.p=p;save();build()}
function put(n,i){const p=[...st.p],at=p.indexOf(n);if(i==null){if(at>=0)p[at]=null;else{i=p.indexOf(null);if(i<0){say('자리가 없어. 한 명 먼저 빼.');return}p[i]=n}}else{if(at>=0)p[at]=p[i];p[i]=n}setP(p)}
let msg='';const say=t=>{msg=t;build()};
const same=(a,b)=>[...a].sort().join()==[...b].sort().join();
function savedUI(){$('saved').innerHTML=st.saved.length?`<h3 class="band">저장한 파티</h3><ul class="sv">${st.saved.map((x,i)=>`<li>${gd(grade(x.m).g)}<button class="nm" data-load="${i}" aria-label="${x.name} 불러오기"><b>${x.name}</b><span>${x.m.map(n=>face(n)).join('')}</span></button><a class="go" href="#plan" data-plan="${i}">육성 보기</a><button data-del="${i}" aria-label="${x.name} 삭제">삭제</button></li>`).join('')}</ul>`:''}
function build(){
 savedUI();
 const a=analyse(st.p);$('all').checked=st.all;$('undo').disabled=!hist.length;$('clear').disabled=!a.m.length;
 $('slots').innerHTML=st.p.map((n,i)=>n?`<div class="slot ${seen.includes(n)?'':'drop'}" data-i="${i}"><button class="c s${C[n].st}" draggable="true" data-rm="${n}" style="--e:${E[C[n].e]}" aria-label="${n} 빼기">${inner(n)}<small>${has(n)?'Lv.'+st.own[n]:'미보유'} · 눌러서 빼기</small></button></div>`:`<div class="slot e" data-i="${i}">빈자리</div>`).join('');
 seen=a.m;const ord={d:0,b:1,s:2,h:3};$('pool').innerHTML=Object.keys(C).filter(n=>st.all||has(n)||st.p.includes(n)).sort((x,y)=>ord[C[x].k]-ord[C[y].k]).map(n=>`<button class="c s${C[n].st} ${has(n)?'':'miss'}" draggable="true" data-n="${n}" aria-pressed="${st.p.includes(n)}" style="--e:${E[C[n].e]}">${inner(n,face)}</button>`).join('');
 const w0=a.R.find(x=>x.t=='wait');$('bsay').textContent=msg||(a.left?!a.m.length?'빈 판이군. 메인 딜러부터 골라.':w0?{'메인 딜러':'때릴 사람이 없으면 시작도 못 해. 딜러부터.',격파:'그로기를 채울 격파가 비었어.',서포터:'딜러 혼자 고생하겠군. 서포터를 붙여.','생존과 충전':'이대로면 오래 못 버텨. 생존 한 명.'}[w0.name]:'한 자리 남았군. 누굴 믿어 볼 거지?':WHY[grade(a.m).g]);
 const gr=grade(a.m),up=gr&&gr.g!='S'?better(a.m,gr.g):null,key=gr?[...a.m].sort()+gr.g:'',hit=gr&&key!=sealed;sealed=key;
 $('an').classList.remove('hit');if(hit){void $('an').offsetWidth;$('an').classList.add('hit')}
 $('an').innerHTML=`<div class="head"><div><h2>${gr?gr.g+' 등급 파티':'편성 분석'}</h2>${gr?'':`<p>빈자리 ${a.left}개</p>`}<p>역할 <b>${a.ok}</b> / 4 충족</p>${gr?`<p class="dim"><small>${gr.known?'추천 조합에 있는 파티.':'역할 구성으로 매긴 등급.'} 레벨과 장비 미반영.</small></p>`:''}</div>${gr?`<div class="seal ${gr.g} ${hit?'hit':''}" aria-hidden="true"><b>${gr.g}</b><span>${SAY[gr.g]}</span></div>`:'<div class="seal wait" aria-hidden="true">등급<br>대기</div>'}</div>${gr?(st.saved.some(x=>same(x.m,a.m))?'<p class="dim"><small>저장한 파티입니다. 육성에서 이 파티 기준으로 볼 수 있습니다.</small></p>':st.saved.length<6?'<div class="row"><button class="pri" data-save>이 파티 저장</button></div>':'<p class="dim"><small>파티는 여섯 개까지 저장됩니다.</small></p>'):''}${up?`<div class="up1"><b>${up.g} 등급으로 올리기</b><p>${up.x} 대신 ${up.n}</p><button data-out="${up.x}" data-in="${up.n}">${up.n} 넣기</button></div>`:''}<ul class="chk">${a.R.map(r=>`<li><span class="tag ${r.t}">${LAB[r.t]}</span><div><b>${r.name}</b><p>${r.x}</p>${r.f.length&&r.t!='ok'||r.f.length&&r.name=='서포터'?`<div class="fix">${r.f.slice(0,4).map(n=>`<button data-fix="${n}" data-r="${r.name}">${n} 넣기</button>`).join('')}</div>`:''}</div></li>`).join('')}${gr?`<li><span class="tag ok">순서</span><div><b>교대 순서</b><ol class="op sm">${turn(a.m).map(([n,x])=>`<li><b>${n}</b> ${x}</li>`).join('')}</ol></div></li>`:''}<li><span class="tag part">참고</span><div><b>속성과 재료</b><p>${a.same.length?'같은 속성: '+a.same.join(' / '):'같은 속성 없음'}</p><p>${a.mat.length?'겹치는 돌파 재료: '+a.mat.join(' / '):a.m.length>1?'겹치는 돌파 일반 재료 없음':'두 명부터 겹치는 재료를 표시합니다.'}</p></div></li></ul>${sample&&a.m.length?'<button class="pri" id="aib">탐정에게 묻기 (AI)</button><p class="ai" id="aio"></p>':''}`;
 $('mini').classList.toggle('g5',!!gr);$('mini').innerHTML=(gr?`<div>등급<br>${gd(gr.g)}</div>`:'')+a.R.map(r=>`<div>${r.name.split('과')[0]}<span class="tag ${r.t}">${LAB[r.t]}</span></div>`).join('');
 msg='';if($('aib'))$('aib').onclick=()=>ask($('aib'),$('aio'),st.p.filter(Boolean));thread(a)}
function thread(a){const s=$('th'),bx=$('board').getBoundingClientRect();if(!bx.width)return;s.setAttribute('viewBox',`0 0 ${bx.width} ${bx.height}`);const at=n=>{const r=document.querySelector(`[data-i="${st.p.indexOf(n)}"]`).getBoundingClientRect();return[r.left-bx.left+r.width/2,r.top-bx.top+3]};
 const L=[];if(a.main)a.R.forEach((r,i)=>{if(r.t!='ok'||!i)return;const o=i==1?a.b[0]:i==2?(a.s.includes(a.bs)?a.bs:'신시아 2세'):a.h[0];if(o&&o!=a.main)L.push(o)});
 s.innerHTML=L.map(o=>{const[x1,y1]=at(a.main),[x2,y2]=at(o);return`<path d="M${x1} ${y1}Q${(x1+x2)/2} ${Math.min(y1,y2)-26+Math.abs(y1-y2)/3} ${x2} ${y2}" fill="none" stroke="#d2445c" stroke-width="2"/>`}).join('')+a.m.map(n=>{const[x,y]=at(n);return`<circle cx="${x}" cy="${y}" r="5" fill="#d2445c" stroke="#5e1020"/>`}).join('')}
// ---- 추천 ----
const lack=d=>d.m.filter(n=>!has(n));
function pick(){const full=D.filter(d=>!lack(d).length).sort((a,b)=>a.r-b.r);let best=null;
 full.forEach((a,i)=>full.slice(i+1).forEach(b=>{if(!a.m.some(n=>b.m.includes(n))&&(!best||a.r+b.r/100<best.v))best={v:a.r+b.r/100,a,b}}));return{full,best}}
function decks(){const{full,best}=pick();
 const near=D.filter(d=>lack(d).length==1).sort((a,b)=>a.r-b.r).slice(0,4),rest=full.filter(d=>!best||d!=best.a&&d!=best.b).sort((a,b)=>RK.indexOf(grade(a.m).g)-RK.indexOf(grade(b.m).g)||a.r-b.r);
const tip={수잔:' 장기 과제 5번째 가설을 완료하면 얻습니다.'};
 const act=d=>`<div class="row"><button class="pri" data-use="${d.m}">빌더에서 열기</button>${sample?`<button data-ai="${d.m}">탐정에게 묻기 (AI)</button>`:''}</div>`;
 const one=(d,t)=>`<article class="deck big1"><div class="dh"><div class="seal ${grade(d.m).g} lite" role="img" aria-label="${grade(d.m).g} 등급"><b>${grade(d.m).g}</b></div><div><h2>${t}</h2><p class="dim">${d.t}</p></div>${act(d)}</div><div class="four">${d.m.map(n=>card(n,has(n)?'':'miss')).join('')}</div><p class="ai"></p></article>`;
 const row=d=>{const l=lack(d);return`<article class="deck line">${gd(grade(d.m).g)}<ul>${d.m.map(n=>`<li class="${has(n)?'':'miss'}" style="--e:${E[C[n].e]}">${face(n)}<span>${n}</span></li>`).join('')}</ul><div class="ex">${l.length?`<b>${l[0]} 필요.</b>${tip[l[0]]||''}`:d.t}</div>${act(d)}<p class="ai"></p></article>`};
 if(none()){$('dsum').textContent='명단이 비어 있어. 캐릭터 목록부터 넘겨.';$('decks').innerHTML=OUT?EMPTY('게임의 캐릭터 목록 화면을 한 장 넣으면 지금 꾸릴 수 있는 추천 덱을 보여 드립니다.'):'';return}
 $('dsum').textContent=`네 명단은 ${Object.keys(st.own).length}명. 추천 조합 ${D.length}개 중 ${full.length}개가 가능해.`;
 $('decks').innerHTML=(best?one(best.a,'1파티 추천')+one(best.b,'2파티 추천'):'')+(near.length?'<h2 style="margin-top:34px">한 명이 모자란 덱</h2>'+near.map(row).join(''):'')+(rest.length?'<h2 style="margin-top:34px">다른 선택지</h2>'+rest.map(row).join(''):'')||'<p>가능한 조합이 없습니다. <a href="#roster">내 캐릭터</a>에서 보유 여부를 확인해 주세요.</p>'}
// ---- 도감 ----
const MI={'금빛 겨우살이':'b1','재활용 백사':'b2','가용 전격 코어':'b3','캔뱅이':'b4'},QI={연소:1,응결:2,전격:3,중력:4,방사:5,정화:6,부식:7},KI={히어로:1,가디언:2,아웃로:3,빅팀:4,세이비어:5,윗니스:6},mt=(i,t)=>`<span class="mt">${i?`<img src="img/m/${i}.webp" alt="" width="36" height="36" loading="lazy">`:''}${t}</span>`,mA=c=>`<span class="mts">${mt(MI[c.boss],c.boss)}${mt('m'+c.mob.trim()[0],BM[c.mob.trim()[0]]+' 계열')}${mt('q'+QI[c.e],`정제 ${LQ[c.e]} 원액`)}${mt('','온스')}</span>`,mS=c=>`<span class="mts">${mt('k'+KI[c.cl],`${c.cl}의 본능·깨달음·챌린지·계승`)}${mt(c.x?'s2':'s1',c.x?'병 속의 호문쿨루스 배아':'불멸의 담금 체인소드')}${mt('s0','쌍둥이 실버 스트림')}${mt('','온스')}</span>`;
const JOB={탐정:'까마귀의 발톱',알프:'메이드',아르고스:'바텐더','신시아 2세':'영애',퍼소:'의사',로른:'경감',그라티아:'기사',렉스:'감독관',벤담:'비서',그림:'기자','덜커덩 팀장':'수리공',구시아:'견습생',모르가네:'묘지기',코델리아:'불량 학생',수잔:'집배원',페시:'리셉셔니스트',블루텅:'참모',틴슬리:'우등생'},KN={d:'딜러',b:'격파',s:'서포터',h:'생존'};
const FL={st:'',e:'',k:'',own:false},gl=c=>`<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path d="${G[c.e]}"/></svg>`;
function dex(){const l=Object.values(C).filter(c=>(!FL.st||c.st==FL.st)&&(!FL.e||c.e==FL.e)&&(!FL.k||c.k==FL.k)&&(!FL.own||has(c.n)));
 $('xsum').textContent=`${l.length==Object.keys(C).length?`전부 ${l.length}명. 궁금한 얼굴을 눌러.`:`${l.length}명 추렸어.`} 재료와 어울리는 파티를 보여주지.`;
 $('flt').innerHTML=[['','전체'],['5','★ 5성'],['4','★ 4성']].map(([v,t])=>`<button data-st="${v}" aria-pressed="${FL.st==v}">${t}</button>`).join('')+`<select id="fe" aria-label="속성"><option value="">모든 속성</option>${Object.keys(E).map(e=>`<option ${FL.e==e?'selected':''}>${e}</option>`).join('')}</select><select id="fk" aria-label="역할"><option value="">모든 역할</option>${Object.keys(KN).map(k=>`<option value="${k}" ${FL.k==k?'selected':''}>${KN[k]}</option>`).join('')}</select><button data-own aria-pressed="${FL.own}">보유만</button>`;
 $('dexl').innerHTML=[5,4].map(s=>{const g=l.filter(c=>c.st==s);return g.length?`<h2>${s}성 <small class="dim">${g.length}명</small></h2><div class="dex">${g.map(c=>`<button class="c s${s}" data-d="${c.n}" style="--e:${E[c.e]}">${star(c.n)}${pic(c.n)}<strong>${c.n}</strong><small>${gl(c)} ${c.e} · ${KN[c.k]}</small><small>${has(c.n)?'보유 Lv.'+st.own[c.n]:'미보유'}</small></button>`).join('')}</div>`:''}).join('')||'<p>조건에 맞는 캐릭터가 없습니다.</p>'}
function detail(n){const c=C[n],pr=BEST[n]?[BEST[n]]:Object.keys(BEST).filter(k=>BEST[k]==n),ds=D.filter(d=>d.m.includes(n)).sort((a,b)=>RK.indexOf(grade(a.m).g)-RK.indexOf(grade(b.m).g)||a.r-b.r).slice(0,4);
 $('dlg').innerHTML=`<div class="dt" style="--e:${E[c.e]}"><aside>${pic(n)}<div class="who">${star(n)}<h2>${n}</h2><p class="dim">${JOB[n]||''}</p><p class="chips"><span>${gl(c)} ${c.e}</span><span>${c.cl}</span><span>${c.role}</span></p><p class="pair"><small class="dim">잘 맞는 짝</small> ${pr.join(', ')||'전용 짝 없음'}</p><button class="pri" data-own1="${n}">${has(n)?'보유 해제':'보유로 표시'}</button></div></aside><div class="body"><button class="x" data-close aria-label="닫기">닫기 <i aria-hidden="true">✕</i></button>${OP[n]?`<section class="opx">${opHtml(n)}</section>`:''}<section><h3>육성 재료</h3><dl><dt>돌파</dt><dd>${mA(c)}</dd><dt>스킬</dt><dd>${mS(c)}</dd></dl></section><section><h3>추천 파티</h3>${ds.length?`<ul>${ds.map(d=>`<li><button data-use="${d.m}">${gd(grade(d.m).g)}<span>${d.m.join(', ')}</span></button></li>`).join('')}</ul><p class="dim"><small>누르면 파티 짜기에서 열립니다.</small></p>`:'<p class="dim">이 캐릭터가 들어간 추천 조합이 아직 없습니다.</p>'}</section></div></div>`;$('dlg').scrollTop=0;if(!$('dlg').open)$('dlg').showModal()}
// ---- 공략 ----
const GD=[['hotel','힐베르트 호텔','깨달음 파밍 · 주간 공적'],['lab','가상 실험','2파티 도전 · 수잔 획득'],['chal','챌린지','육성 재료 · 주간 보스'],['walk','도시 유람','일일 과제 · 명성'],['rank','위기 등급','레벨 상한 · 진급 시험'],['todo','할 일 점검','일일 · 주간']];
const BOOK=[['찬란한 세월','딜러용',[['탐정','모르그 거리 참사'],['신데렐라','신데렐라'],['코델리아','아첨과 진심']]],['속삭임과 비화','서포터·생존용',[['페시','다이아몬드 목걸이'],['그라티아','안녕, 기사의 시대'],['퍼소','죽은 자의 귀환'],['신시아 2세','일어나 보니 벌레'],['수잔','소년의 번뇌']]],['모던 에이지','전격 파티용',[['틴슬리','성기사의 노래'],['렉스','마견의 저주, 벼락의 일격'],['그림','말단 관리의 죽음'],['로른','피맺힌 원한']]]];
const WK=[[500,'리액터 결정 20'],[1000,'〈만물 연구〉 확장편 5'],[1500,'리액터 결정 30'],[2000,'재연의 도금 책갈피 5'],[2500,'추리 탄환 1'],[3000,'이야기의 맥락 20']];
const TD=[['d','도시 유람 상자 5개 열기 (행동력 100)'],['d','행동력 240 쓰기'],['d','힐베르트 호텔 1회 (유람 행동력 80)'],['d','부동산 보상 받기'],['w','호텔 주간 공적 2,500 (추리 탄환)'],['w','호텔 주간 공적 3,000'],['w','사건 회고 보상 3회']];
let GS={sel:'hotel',merit:0,per:1000,done:{}};const dk=()=>{const d=Math.floor((Date.now()+4*36e5)/864e5);return[d,Math.floor((d+3)/7)]};
try{const g=JSON.parse(LS.getItem('notebook-guide'));if(g&&typeof g=='object'){const[d,w]=dk();GS.merit=g.w==w?Math.min(3000,Math.max(0,g.merit|0)):0;GS.per=[200,1000,1500].includes(g.per)?g.per:1000;TD.forEach(([k],i)=>{if(g.done?.[i]&&(k=='d'?g.d==d:g.w==w))GS.done[i]=1})}}catch{}
const gsave=()=>{const[d,w]=dk();try{LS.setItem('notebook-guide',JSON.stringify({d,w,merit:GS.merit,per:GS.per,done:GS.done}))}catch{}};
const mini=m=>`<ul class="mf">${m.map(n=>`<li style="--e:${E[C[n].e]}">${face(n)}<span>${n}</span></li>`).join('')}</ul>`;
const GP={
hotel(){const P=pick(),m1=P.best?.a.m||P.full[0]?.m||[],main=m1.find(n=>C[n].k=='d'),first=BOOK.find(b=>b[2].some(x=>x[0]==main));
 return`<h2>힐베르트 호텔</h2><p>메인 캐릭터 한 명으로 방 8개를 차례로 돌파하는 로그라이크 전투입니다. 깨달음을 얻는 곳이고, 주간 공적으로 추리 탄환과 리액터 결정도 받습니다.</p>
<details class="base stay" open><summary tabindex="-1">기본 정보</summary><dl class="fx"><dt>해금</dt><dd>명성 Lv.26, 3막 2절 완료</dd><dt>구성</dt><dd>찬란한 세월 I~VI, 속삭임과 비화 I~V, 모던 에이지 I~V. 단계는 난이도가 아니라 얻는 깨달음의 종류를 나눕니다.</dd><dt>전투</dt><dd>메인 캐릭터만 싸웁니다. 교대하면 동료가 기습기만 쓰고 돌아갑니다. 마지막 방은 보스입니다.</dd><dt>행동력</dt><dd>도전과 주간 공적에는 들지 않습니다. 투숙 지원 보상을 받을 때만 60이 듭니다.</dd><dt>5성 깨달음</dt><dd>위기 등급 4 이후 상위 난이도에서 나옵니다. 그 전에는 보상 상자에 행동력을 쓰지 않는 편이 좋습니다.</dd></dl></details>
<h3 class="band">내 캐릭터 기준 깨달음</h3><p class="dim">입장 전에 단계마다 깨달음을 두 권까지 지정합니다.${first?` 1파티 딜러가 ${main}이므로 <b>${first[0]}</b>부터 도는 것을 권합니다.`:''}</p><div class="bk">${BOOK.map(([t,u,l])=>`<div class="${first&&first[0]==t?'on':''}"><b>${t}</b><small>${u}</small><ul>${l.map(([n,b])=>`<li class="${has(n)?'':'miss'}" style="--e:${E[C[n].e]}">${face(n)}<span>${n}<small>${b}</small></span></li>`).join('')}</ul></div>`).join('')}</div>
<h3 class="band">주간 공적 계산</h3><div class="row"><label>현재 공적 <input type="number" id="gm" min="0" max="3000" step="100" value="${GS.merit}"></label><label>도는 난이도 <select id="gpr">${[[200,'회당 200 (낮은 난이도)'],[1000,'회당 1,000 (찬란한 세월 III·IV)'],[1500,'회당 1,500 (찬란한 세월 V·VI)']].map(([v,t])=>`<option value="${v}" ${GS.per==v?'selected':''}>${t}</option>`).join('')}</select></label></div>
<table><thead><tr><th>목표 공적</th><th>보상</th><th>남은 판수</th></tr></thead><tbody>${WK.map(([g,w])=>{const n=Math.ceil(Math.max(0,g-GS.merit)/GS.per);return`<tr class="${n?'':'got'}"><td>${g.toLocaleString()}</td><td>${w}, 10,000온스</td><td>${n?n+'판':'달성'}</td></tr>`}).join('')}</tbody></table><p class="dim"><small>공적은 매주 월요일에 초기화됩니다. 위기 등급에 따라 완료 시 공적이 더 붙을 수 있습니다.</small></p>
<h3 class="band">요령</h3><ul class="tip"><li>공적만 모을 때는 마지막 전투 뒤 푸른 문으로 체크아웃하면 됩니다.</li><li>파티 교대 사이클은 통하지 않습니다. 혼자 싸워도 강한 딜러를 메인으로 세웁니다.</li><li>빨간 모래시계는 강적 전투입니다. 식탁 방의 음식으로 체력을 회복합니다.</li><li>명성 40 이후에는 60레벨 장비보다 깨달음에 행동력을 먼저 쓰는 편이 좋다고 합니다.</li></ul>`},
lab(){const P=pick(),b=P.best;return`<h2>가상 실험</h2><p>가설 단계를 하나씩 통과하는 도전 콘텐츠입니다. 단계마다 얻은 별 수에 따라 리액터 결정 등을 받습니다.</p>
<dl class="fx"><dt>2파티</dt><dd>5번째 가설부터 캐릭터가 겹치지 않는 두 파티가 필요합니다.</dd><dt>보상</dt><dd>5번째 가설을 완료하면 4성 수잔을 얻습니다. 수잔은 탐정의 전용 짝입니다.</dd><dt>행동력</dt><dd>확인하지 못했습니다.</dd></dl>
<h3 class="band">내 2파티 준비</h3>${b?`<div class="two2">${[b.a,b.b].map((d,i)=>`<div>${gd(grade(d.m).g)}<b>${i+1}파티</b>${mini(d.m)}<p class="dim"><small>평균 Lv.${Math.round(d.m.reduce((x,n)=>x+st.own[n],0)/4)}</small></p></div>`).join('')}</div><p>겹치지 않는 두 파티를 꾸릴 수 있습니다. ${RK.indexOf(grade(b.b.m).g)>1?'2파티 등급이 낮습니다. 2파티 딜러와 서포터 육성이 먼저입니다.':'두 파티 모두 역할이 갖춰져 있습니다.'}</p>`:'<p>지금 보유한 캐릭터로는 겹치지 않는 추천 조합 두 개를 꾸릴 수 없습니다.</p>'}<a class="btn" href="#deck">추천 덱에서 자세히 보기</a>
<h3 class="band">요령</h3><ul class="tip"><li>보스는 연속 패링과 휴식을 반복합니다. 패링이 끝난 틈에 끊기지 않는 콤보를 넣습니다.</li><li>기습기는 메인 딜러가 쓰도록 게이지를 보고 교대합니다.</li><li>밀려나거나 거리가 벌어지면 교대로 동작을 끊을 수 있습니다.</li><li>커뮤니티에서는 벤담이 보스전에 특히 강하다는 평이 있습니다.</li></ul>`},
chal(){return`<h2>챌린지</h2><p>행동력을 써서 육성 재료를 얻는 곳입니다. 위기 등급이 오르면 더 높은 난이도가 열립니다.</p><table><thead><tr><th>종류</th><th>얻는 것</th><th>행동력</th></tr></thead><tbody><tr><td>실전 훈련</td><td>캐릭터·동기 경험치, 온스, 돌파 재료</td><td>30</td></tr><tr><td>동기 분석</td><td>동기 돌파 재료</td><td>확인 못 함</td></tr><tr><td>사건 회고</td><td>주간 보스전. 수법 강화 핵심 재료</td><td>60, 보상 주 3회</td></tr></tbody></table><h3 class="band">요령</h3><ul class="tip"><li>행동력은 6분에 1씩 차고 240까지 쌓입니다. 넘치기 전에 씁니다.</li><li>사건 회고 보상 3회는 주간 초기화 전에 챙깁니다.</li><li>재료는 메인 딜러부터 씁니다. 필요한 재료는 <a href="#roster">내 캐릭터</a>와 <a href="#dex">도감</a>에서 확인합니다.</li></ul>`},
walk(){return`<h2>도시 유람</h2><p>일일 과제입니다. 행동력 100을 채워 상자 5개를 열면 명성 1,500과 리액터 결정을 받습니다. 매일 오전 5시에 초기화됩니다.</p><details class="base stay" open><summary tabindex="-1">과제별 행동력</summary><table><thead><tr><th>과제</th><th>행동력</th></tr></thead><tbody><tr><td>힐베르트 호텔 1회 클리어</td><td>80</td></tr><tr><td>행동력 150 소모</td><td>40</td></tr><tr><td>적의 정체를 드러내고 처치 1회</td><td>40</td></tr><tr><td>접속</td><td>20</td></tr><tr><td>채집물 3개</td><td>20</td></tr><tr><td>보물상자 1개 열기, 소모품 1개 사용</td><td>각 20</td></tr></tbody></table></details><h3 class="band">하루 명성</h3><p>도시 유람 1,500에 행동력 240을 모두 쓰면 1,200이 더해져 하루 2,700입니다. 행동력 1을 쓸 때마다 명성 5를 얻습니다.</p>`},
rank(){return`<h2>위기 등급</h2><p>계정 전체에 적용되는 단계입니다. 명성이 20, 30, 40, 50, 60, 70에 닿으면 진급 시험 「자아 극복」을 통과해야 다음 구간이 열립니다. 통과 전에는 명성이 더 오르지 않습니다.</p><table><thead><tr><th>등급</th><th>필요 명성</th><th>명성 상한</th><th>캐릭터 레벨 상한</th><th>촉매제 한도</th></tr></thead><tbody>${[[1,0,20,30,1],[2,20,30,40,3],[3,30,40,50,7],[4,40,50,60,14],[5,50,60,70,14],[6,60,70,80,14],[7,70,80,80,14]].map(x=>`<tr>${x.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><h3 class="band">요령</h3><ul class="tip"><li>두 번째 시험의 상대는 감독관 렉스이고 권장 레벨은 40입니다. 금색 표시에는 패링, 붉은 표시에는 회피로 대응합니다.</li><li>등급을 올린 뒤에는 캐릭터마다 잠재 능력 돌파를 해야 레벨 상한이 풀립니다.</li><li>5성 깨달음은 위기 등급 4부터입니다.</li></ul>`},
todo(){const li=k=>TD.map(([t,x],i)=>t==k?`<li><label><input type="checkbox" id="td${i}" data-td="${i}" ${GS.done[i]?'checked':''}> ${x}</label></li>`:'').join('');return`<h2>할 일 점검</h2><p>체크한 내용은 이 브라우저에만 저장됩니다. 일일 항목은 매일 오전 5시, 주간 항목은 월요일에 지워집니다.</p><h3 class="band">오늘</h3><ul class="td">${li('d')}</ul><h3 class="band">이번 주</h3><ul class="td">${li('w')}</ul>`}};
function guide(){const P=pick();$('gsay').textContent={hotel:'호텔은 혼자 들어가. 믿을 건 메인 한 명뿐이지.',lab:'두 파티가 필요해. 한쪽만 키워선 못 넘어.',chal:'행동력은 넘치기 전에 써. 남기면 손해야.',walk:'행동력은 매일 100까지. 거르지 마.',rank:'명성이 막혔다면 시험부터 치러.',todo:'놓친 게 없는지 확인해.'}[GS.sel];
 $('gl').innerHTML=GD.map(([k,t,u])=>`<button role="tab" id="gt-${k}" data-g="${k}" aria-selected="${GS.sel==k}"><b>${t}</b><small>${u}</small></button>`).join('');$('gp').innerHTML=GP[GS.sel]()}
// ---- 운용법 ----
// 커뮤니티 공략을 이 사이트의 말로 줄여 적었다. [단계들, 교대 시점, 스킬 강화 순서, 요령]
const OP={
탐정:[['격파나 생존 캐릭터로 먼저 들어가 판을 깝니다','서포터로 교대해 강화 효과를 켭니다','탐정으로 기습 후 스킬을 잇고, 그로기 구간에 필살기와 주력기를 몰아 씁니다'],'그로기가 열렸을 때 나와서 딜을 넣고 서포터로 돌아갑니다','','5성 메인 딜러를 얻은 뒤에는 짧게 나와 보조 화력만 맡기는 편이 낫습니다.'],
신데렐라:[['일반 공격으로 복수의 불꽃을 모읍니다','재용련을 두 번 써 열에너지를 가득 채웁니다','일반 공격을 길게 눌러 강화 차지 공격을 넣습니다','필살기를 쓰면 12초 동안 4단 공격과 강화 차지 공격을 반복하고, 재용련 뒤 필살기를 다시 눌러 마무리합니다'],'강화 차지 공격 직후에 교대합니다','일반 공격, 열 폭주(1레벨이 최대) 먼저. 그다음 필살기, 재용련 순','전용 동기 유무에 따른 치명타 차이가 크다고 합니다.'],
틴슬리:[['교대해 들어와 일반·강공격으로 도끼 탄환 3칸을 채웁니다','스킬로 포격 태세에 들어가 그로기를 쌓습니다','필살기로 터뜨립니다'],'적이 쓰러지면 바로 메인 딜러로 넘깁니다','스킬, 필살기, 일반·강공격 순','탄환을 다 쓴 뒤 평타만 치고 있으면 손해입니다.'],
'신시아 2세':[['필살기로 적을 한데 모읍니다','스킬을 이어 써 파티 강화 효과를 띄웁니다'],'필살기를 쓴 뒤 메인 딜러로 교대합니다','스킬, 일반 공격, 필살기, 기습 순','흩어진 잡몹이 많은 곳에서 특히 좋습니다.'],
그라티아:[['교대해 스킬로 파티 보호막을 칩니다','필살기로 파티 강화와 필살기 충전을 돕습니다'],'보스의 강한 패턴 직전에 들어오고, 보호막을 확인한 뒤 딜러로 넘깁니다','스킬과 필살기 위주','평타를 길게 치지 말고 스킬과 필살기만 넣고 빠집니다.'],
렉스:[['서포터로 강화와 생존을 먼저 확보합니다','렉스가 필드에 오래 머물며 그로기와 연속 전격 콤보를 넣습니다'],'','','필드에 오래 서는 딜러라 서포터와 생존의 지원이 먼저 깔려야 합니다.'],
코델리아:[['기습으로 나와 스킬을 씁니다','일반 공격 3타 뒤 특수 패링을 누릅니다','회전 속도가 오르면 4타째를 길게 눌러 강공격을 넣습니다','필살기를 쓰고 딜러로 넘깁니다'],'톱날을 적에게 붙인 뒤 메인 딜러로 교대합니다','스킬, 필살기, 기습, 일반 공격 순','3타 뒤 특수 패링을 놓치면 스태미나가 바닥납니다.'],
모르가네:[['적에게 부식 중첩을 끝까지 쌓습니다','필살기로 필드 밖에서도 남는 기계 꽃을 깝니다','강공격으로 중첩을 터뜨려 파티의 공명 치명 효과를 켭니다'],'터뜨린 직후 메인 딜러로 교대합니다','필살기, 기습, 스킬, 일반 공격 순','필살기 충전 효율부터 맞춥니다.'],
퍼소:[['대기하는 동안 특수 혈청이 찹니다','혈청이 차면 교대해 스킬을 길게 눌러 광역 회복을 넣습니다','필살기로 지속 회복을 겁니다'],'혈청이 다 찼을 때 들어옵니다. 너무 일찍 나오면 회복량이 모자랍니다','필살기와 스킬 먼저. 그다음 기습','스킬은 짧게 누르지 말고 길게 누릅니다.'],
로른:[['자원이 차면 교대해 들어옵니다','길게 누르는 스킬로 주먹을 꽂아 그로기를 깎습니다','필살기를 쓰고 딜러에게 처형을 넘깁니다'],'주먹이 맞고 격파 게이지를 확인한 뒤 교대합니다','스킬, 필살기, 일반 공격 순','가디언 계열 동기를 껴야 동기 스킬이 켜집니다.'],
벤담:[['일반 공격으로 자금을 쌓습니다','스킬로 계약 영역을 펼칩니다','그로기가 열리면 강공격과 필살기를 몰아 씁니다'],'그로기 전에는 격파 캐릭터에게 맡기고, 그로기가 열리면 돌아옵니다','일반 공격, 필살기, 스킬 순','격파 캐릭터 없이 혼자 쓰면 힘을 못 씁니다.'],
아르고스:[['스킬로 응결 게이지를 쌓습니다','필살기를 씁니다','딜러가 차지 공격을 시작하기 전에 응결 지원을 걸어 둡니다'],'적이 그로기에 빠지기 직전에 들어와 지원을 걸고 딜러로 넘깁니다','필살기, 스킬, 기습 순','회복 담당이 아닙니다. 어려운 곳에서는 생존 캐릭터를 따로 둡니다.'],
알프:[['격파 캐릭터로 그로기를 깎고 서포터로 강화를 겁니다','그로기 직전에 기습으로 들어옵니다','스킬을 이으며 예비탄을 특수탄으로 바꿉니다','그로기 동안 차지 공격을 넣습니다'],'그로기 직전에 들어옵니다','스킬과 필살기 먼저. 그다음 일반 공격','그로기 전에 특수탄을 준비해 둡니다.'],
그림:[['격파 캐릭터가 그로기를 쌓습니다','들어와서 정보를 모으고 촬영한 뒤 기습을 씁니다'],'기습을 쓴 뒤 곧바로 메인 딜러로 넘깁니다. 머뭇거리지 않습니다','필살기와 스킬 먼저. 그다음 기습','윗니스 계열 동기를 껴야 무기 스킬이 켜집니다.'],
'덜커덩 팀장':[['서포터의 강화를 받고 교대합니다','일반 공격 2타나 스킬로 준비합니다','길게 눌러 차지한 뒤 놓습니다','처형 표시가 뜨면 처형합니다'],'차지 공격과 처형을 마친 뒤 딜러로 교대합니다','스킬과 필살기 먼저. 그다음 기습','적이 사거리를 벗어나기 전에 차지를 놓습니다.'],
구시아:[['격파 캐릭터로 그로기를 쌓고 교대합니다','기습 뒤 연구 게이지 두 개를 확인합니다','스킬과 필살기를 쓰고 차지 공격이 되는지 봅니다'],'연구 게이지 두 개를 확인한 뒤 딜러로 교대합니다','필살기와 스킬 먼저. 그다음 기습','1파티 서포터는 신시아 2세를 우선하고, 구시아는 2파티에서 틴슬리와 함께 쓰기 좋습니다.'],
수잔:[['스킬을 두 번 씁니다','스킬을 길게 누릅니다','차지 샷을 쏩니다. 필살기가 있으면 함께 씁니다'],'지원 효과가 뜨면 바로 탐정으로 넘깁니다. 차지 샷이 맞기 전에는 교대하지 않습니다','필살기와 스킬 먼저. 그다음 기습','출혈을 쓰는 조합이라 회복 담당을 먼저 갖춥니다.'],
페시:[['대기합니다','기습으로 들어와 보호 효과를 겁니다','스킬과 필살기로 체력을 회복합니다'],'파티 체력이 깎였거나 보스의 광역 패턴 직전에 들어오고, 회복 뒤 곧바로 딜러로 넘깁니다','필살기와 스킬 먼저. 일반 공격은 올리지 않아도 됩니다','가디언 계열 동기를 껴야 무기 패시브가 켜집니다.'],
블루텅:[['격파 캐릭터로 그로기를 깎습니다','기습으로 단검 2개를 얻고 일반 공격으로 6개까지 모읍니다','스킬을 길게 누르고 필살기를 씁니다'],'단검 6개를 모아 스킬을 쓴 뒤 딜러에게 넘깁니다','필살기와 스킬 먼저. 그다음 기습','단검 6개가 되기 전에 스킬을 길게 누르면 손해입니다.']};
const opHtml=n=>{const o=OP[n];return o?`<h3>운용법</h3><ol class="op">${o[0].map(x=>`<li>${x}</li>`).join('')}</ol><dl>${o[1]?`<dt>교대 시점</dt><dd>${o[1]}</dd>`:''}${o[2]?`<dt>스킬 강화</dt><dd>${o[2]}</dd>`:''}<dt>요령</dt><dd>${o[3]}</dd></dl><p class="dim"><small>커뮤니티 공략을 정리한 내용입니다. 패치에 따라 달라질 수 있습니다.</small></p>`:''};
// 파티 교대 순서: 격파로 그로기, 서포터로 강화, 딜러로 마무리. 생존은 위험할 때.
const turn=m=>{const by=k=>m.filter(n=>C[n].k==k),b=by('b'),s=by('s'),d=by('d'),h=by('h');return[...b.map(n=>[n,'그로기를 깎습니다']),...s.map(n=>[n,'강화를 겁니다']),...d.map(n=>[n,'그로기 동안 몰아칩니다']),...h.map(n=>[n,'강한 패턴 직전이나 체력이 깎였을 때 나옵니다'])]};
// ---- 육성 계획 ----
// 배분 규칙은 이 사이트의 자체 기준이다: 주간 한정 보상 먼저, 메인 딜러가 상한에 닿기 전에는 재료, 위기 등급 4부터는 깨달음.
const CAP=[30,40,50,60,70,80,80];
// 돌파 비용(레벨 20,30,…,70에서 치르는 순서): [원액, 채집 재료, 몬스터 재료, 몬스터 재료 등급, 온스]. thegameswiki와 All Things How 두 곳이 일치한 값.
const BRK=[[1,3,3,'C',6000],[2,5,3,'B',18000],[4,10,5,'B',30000],[8,15,5,'A',60000],[12,25,8,'A',96000],[20,35,5,'S',144000]];
const brk=(n,l,cap)=>{const c=C[n],f=Math.max(20,Math.ceil(l/10)*10),st=[];for(let b=f;b<cap;b+=10)st.push(b);if(!st.length)return'';const q=(i,t,k)=>`<span class="mt">${i?`<img src="img/m/${i}.webp" alt="" width="36" height="36" loading="lazy">`:''}${t}<b class="qn">×${k}</b></span>`,row=b=>{const r=BRK[b/10-2];return`<span class="mts">${q(MI[c.boss],c.boss,r[1])}${q('m'+c.mob.trim()[0],BM[c.mob.trim()[0]]+' 계열 '+r[3]+'급',r[2])}${q('q'+QI[c.e],c.e+' 원액',r[0])}<span class="mt oz">온스 ${r[4].toLocaleString()}</span></span>`},sum=st.reduce((a,b)=>{const r=BRK[b/10-2];return[a[0]+r[0],a[1]+r[1],a[2]+r[4]]},[0,0,0]);
 return`<small class="mat need"><b>다음 돌파 · Lv.${st[0]}</b>${row(st[0])}${st.length>1?`<span class="dim">지금 상한 ${cap}까지 돌파 ${st.length}번: ${c.boss} ${sum[1]}개, ${c.e} 원액 ${sum[0]}개, 온스 ${sum[2].toLocaleString()}</span>`:''}<span class="dim">수량은 공개 자료 두 곳이 일치한 값입니다. 게임 화면과 다르면 게임이 맞습니다.</span></small>`};
let PL={r:1,s:240,w:0,t:'a'};try{const p=JSON.parse(LS.getItem('notebook-plan'));if(p)PL={r:Math.min(7,Math.max(1,p.r|0||1)),s:Math.min(240,Math.max(0,p.s|0)),w:Math.min(3,Math.max(0,p.w|0)),t:/^(a|b|s[0-5]|d[0-3])$/.test(p.t)?p.t:'a'}}catch{}
const teams=()=>{const P=pick(),l=[];const a=P.best?.a||P.full[0];if(a)l.push(['a','추천 1파티',a.m]);if(P.best)l.push(['b','추천 2파티',P.best.b.m]);P.full.filter(d=>d!==a&&d!==P.best?.b).slice(0,4).forEach((d,i)=>l.push(['d'+i,'다른 추천 '+(i+1),d.m,d.t]));st.saved.forEach((x,i)=>l.push(['s'+i,x.name,x.m,'직접 저장한 파티']));return l.map(x=>x[3]?x:[...x,(D.find(d=>d.m.every(n=>x[2].includes(n)))||{}).t||''])};
const team1=()=>{const L=teams(),od='dbsh',by=(a,b)=>od.indexOf(C[a].k)-od.indexOf(C[b].k),cur=L.find(x=>x[0]==PL.t)||L[0],oth=L.find(x=>x!==cur&&!x[2].some(n=>cur[2].includes(n)));
 return{known:!!cur,label:cur?cur[1]:'',a:cur?cur[2].slice().sort(by):Object.keys(st.own).sort((a,b)=>st.own[b]-st.own[a]).slice(0,4).sort(by),b:oth?oth[2].slice().sort(by):[]}};
function gain(){const base=pick(),bn=base.full.length,out=[];
 for(const n of Object.keys(C)){if(has(n))continue;st.own[n]=1;const P=pick();delete st.own[n];const nw=P.full.filter(d=>d.m.includes(n));if(!nw.length)continue;
  const top=nw.slice().sort((a,b)=>RK.indexOf(grade(a.m).g)-RK.indexOf(grade(b.m).g)||a.r-b.r)[0],g=grade(top.m).g,two=!base.best&&!!P.best;
  out.push({n,cnt:P.full.length-bn,top,g,two,sc:(two?100:0)+(4-RK.indexOf(g))*10+nw.length})}
 return out.sort((a,b)=>b.sc-a.sc)}
function planOut(){const T=team1(),cap=CAP[PL.r-1],lv=n=>st.own[n]||0,dealer=T.a.find(n=>C[n].k=='d')||T.a[0],under=T.a.filter(n=>lv(n)<cap),focus=under[0]||T.b.find(n=>lv(n)<cap);
 let S=PL.s;const rows=[],boss=Math.min(3-PL.w,Math.floor(S/60));
 if(boss>0){rows.push(['사건 회고',boss,boss*60,`주간 보상이 ${3-PL.w}회 남았습니다. 주마다 사라지므로 가장 먼저 씁니다.`]);S-=boss*60}
 const needMat=dealer&&lv(dealer)<cap;
 if(PL.r>=4&&!needMat){const h=Math.floor(S/60);if(h>0){rows.push(['힐베르트 호텔 투숙 지원',h,h*60,`${dealer||'메인 딜러'}가 레벨 상한에 닿았습니다. 5성 깨달음이 나오는 등급이므로 깨달음에 씁니다.`]);S-=h*60}}
 const tr=Math.floor(S/30);if(tr>0){rows.push(['실전 훈련',tr,tr*30,focus?`${focus}의 경험치와 돌파 재료를 모읍니다.${PL.r<4?' 위기 등급 4 전에는 호텔 보상에 행동력을 쓰지 않습니다.':''}`:'이 파티는 모두 상한입니다. 온스와 다음 등급 재료를 미리 모읍니다.']);S-=tr*30}
 const need=Math.max(0,3000-GS.merit),runs=Math.ceil(need/GS.per),used=PL.s-S;
 $('psay').textContent=!Object.keys(st.own).length?'명단부터 채워. 그래야 순서를 짚어주지.':focus?`${focus}부터야. 자원을 흩뿌리지 마.`:'이 파티는 상한이야. 등급을 올리거나 다른 파티를 봐.';
 $('pout').innerHTML=`<h3 class="band">행동력 ${PL.s} 배분</h3>${rows.length?`<table><thead><tr><th>쓸 곳</th><th>이유</th><th>횟수 · 행동력</th></tr></thead><tbody>${rows.map(([a,c,e,w])=>`<tr><td><b>${a}</b></td><td>${w}</td><td>${c}회 · ${e}</td></tr>`).join('')}</tbody></table>`:'<p>쓸 수 있는 행동력이 30보다 적습니다.</p>'}<p class="dim"><small>${S?`남는 행동력 ${S}은 다음에 씁니다. `:''}${used?`행동력 ${used}을 쓰면 명성 ${(used*5).toLocaleString()}을 얻습니다.`:''}</small></p>
<h3 class="band">행동력 없이 먼저 할 일</h3><ul class="tip"><li>도시 유람 상자 5개를 엽니다. 명성 1,500입니다.</li><li>${need?`힐베르트 호텔 주간 공적이 ${need.toLocaleString()} 남았습니다. 지금 난이도로 ${runs}판이며 행동력이 들지 않습니다.`:'힐베르트 호텔 주간 공적은 모두 채웠습니다.'} <a href="#guide/hotel">공적 계산 열기</a></li></ul>
<h3 class="band">재료를 줄 순서</h3><p class="dim">${T.known?`${T.label} 기준입니다.`:'꾸릴 수 있는 추천 덱이 없어 레벨이 높은 네 명을 기준으로 했습니다.'} 메인 딜러를 상한까지 올린 뒤 다음 순서로 넘어갑니다. 지금 레벨 상한은 ${cap}입니다.</p><ol class="pl">${T.a.map((n,i)=>{const l=lv(n),now=n==focus;return`<li class="${now?'on':''}" style="--e:${E[C[n].e]}">${face(n)}<div><b>${n}</b> <small class="dim">${KN[C[n].k]}</small><div class="bar"><i style="width:${Math.min(100,l/cap*100)}%"></i></div><small>Lv.${l} / ${cap}${l>=cap?' · 상한 도달':now?` · 지금 여기에 씁니다 (${cap-l}레벨 남음)`:' · 대기'}</small>${now?brk(n,l,cap):''}${now?`<small class="mat"><b>돌파</b>${mA(C[n])}<b>스킬</b>${mS(C[n])}${OP[n]?.[2]?`스킬 강화 순서: ${OP[n][2]}`:''}</small>`:''}</div></li>`}).join('')}</ol>
${!under.length&&T.a.length?`<p>${PL.r<7?`이 파티는 모두 상한입니다. 명성이 차면 진급 시험으로 위기 등급을 올리는 것이 다음 순서입니다.`:'이 파티는 모두 최고 레벨입니다.'}${T.b.length?` 가상 실험 5번째 가설부터는 2파티가 필요하므로, 남는 자원은 다른 파티의 ${T.b.find(n=>lv(n)<cap)||T.b[0]}에게 씁니다.`:''}</p>`:''}`;
 const G=gain().slice(0,5);
 $('pwant').innerHTML=`<h3 class="band">누구를 얻으면 달라지는가</h3><p class="dim">아직 없는 캐릭터를 한 명 얻었을 때 꾸릴 수 있는 추천 덱이 어떻게 바뀌는지 계산했습니다. 커뮤니티 추천 조합만 기준으로 하며 캐릭터 단독 성능은 반영하지 않습니다.</p>${G.length?`<ol class="pl want">${G.map(x=>`<li style="--e:${E[C[x.n].e]}">${face(x.n)}<div><b>${star(x.n)}${x.n}</b> <small class="dim">${KN[C[x.n].k]}</small><small>꾸릴 수 있는 추천 덱 +${x.cnt}개${x.two?' · 겹치지 않는 2파티가 가능해집니다':''}</small><small>열리는 가장 좋은 조합: ${gd(x.g)} ${x.top.m.join(', ')}</small>${x.n=='수잔'?'<small class="mat">가상 실험 5번째 가설을 완료하면 얻습니다.</small>':''}</div><button data-use="${x.top.m}">빌더에서 보기</button></li>`).join('')}</ol>`:'<p>한 명을 더 얻어도 새로 열리는 추천 덱이 없습니다.</p>'}`}
function plan(){const L=teams(),z=none()&&!st.saved.length;$('v-plan').classList.toggle('none',z);if(z){$('psay').textContent='명단부터 채워. 그래야 순서를 짚어주지.';$('pout').innerHTML=OUT?EMPTY('보유 캐릭터와 레벨을 알아야 행동력과 재료를 쓸 순서를 정할 수 있습니다.'):'';$('pwant').innerHTML='';return}if(!L.some(x=>x[0]==PL.t))PL.t=L[0]?.[0]||'a';$('pteam').innerHTML=L.length?L.map(([k,t,m,r])=>`<button role="radio" id="pt-${k}" data-t="${k}" aria-checked="${k==PL.t}"><i class="hd">${gd(grade(m).g)}<b>${t}</b></i><span>${m.map(n=>face(n)).join('')}</span><small class="nm">${m.join(', ')}</small>${r?`<small class="why">${r}</small>`:''}</button>`).join(''):'<p class="dim">꾸릴 수 있는 파티가 없습니다. 내 캐릭터를 먼저 채우거나 파티 짜기에서 파티를 저장해 주세요.</p>';$('pr').value=PL.r;$('ps').value=PL.s;$('pso').textContent=PL.s;$('pw').value=PL.w;planOut()}
// ---- 현황 ----
function roster(){$('gate').innerHTML=OUT?EMPTY('로그인한 뒤 게임 화면 한 장으로 명단을 불러옵니다.'):'';const P=pick(),t=P.best?.a||P.full[0],od='dbsh',z=none(),V=$('v-roster');
 $('rsay').textContent=t?`${t.m.slice().sort((a,b)=>od.indexOf(C[a].k)-od.indexOf(C[b].k))[0]}부터 키워. 딜러가 먼저야.`:OUT?'누구 명단인지부터 밝혀. 로그인해.':z?'캐릭터 목록을 넘겨. 화면 한 장이면 돼.':'가진 캐릭터부터 표시해.';
 $('grow').innerHTML=t?`<div class="grow"><h2>1파티 육성 상태</h2><ul>${t.m.slice().sort((a,b)=>od.indexOf(C[a].k)-od.indexOf(C[b].k)).map(n=>`<li style="--e:${E[C[n].e]}">${pic(n)}<div><b>${n}</b><small>${KN[C[n].k]}</small><span class="big">Lv.${st.own[n]}</span><div class="bar"><i style="width:${st.own[n]/.8}%"></i></div></div></li>`).join('')}</ul></div>`:'';const o=Object.keys(st.own),nm={d:'딜러',b:'격파',s:'서포터',h:'생존'};
 $('kpi').innerHTML=Object.keys(nm).map(k=>{const l=o.filter(n=>C[n].k==k),mx=l.sort((a,b)=>st.own[b]-st.own[a])[0];return`<div><small class="dim">${nm[k]}</small><br><span class="big" style="font-size:30px">${l.length}명</span><br><small>${mx?`최고 ${mx} Lv.${st.own[mx]}`:'보유 없음'}</small></div>`}).join('');
 $('ros').innerHTML=Object.keys(C).sort((a,b)=>has(b)-has(a)||(st.own[b]||0)-(st.own[a]||0)).map(n=>{const i=ID[n],c=C[n],l=st.own[n]||0;return`<div class="r ${l?'':'off'}" style="--e:${E[c.e]}">${face(n)}<div><h3>${star(n)}${n}</h3><small class="dim">${c.e} · ${c.cl} · ${c.role}</small>${l?`<input type="range" id="g${i}" min="1" max="80" value="${l}" data-l="${n}" aria-label="${n} 레벨">`:''}<div class="row"><label><input type="checkbox" id="o${i}" data-o="${n}" ${l?'checked':''}> 보유</label> ${l?`<label>Lv. <input type="number" id="l${i}" min="1" max="80" value="${l}" data-l="${n}"></label>`:''}</div></div></div>`}).join('')}

// ---- 업데이트 로그: 공식 공지에서 캐릭터 관련 항목만 줄여 적는다 ----
const LOG=[
{d:'2026-12-24',o:[['조정',['캐릭터·파트너·승마술 화면이 더 빨리 열립니다.','채집 재료 「캔뱅이」와 미니맵의 일부 보물상자 아이콘이 더 잘 보이게 바뀌었습니다.','리액터 화면에서 장착한 촉매제를 알아보기 쉬워졌습니다.','힐베르트 호텔 「투숙 지원」 보상 팝업의 표시가 다듬어졌습니다.','「기이 사건 추론」 일부 대사의 중국어 음성이 교체됐습니다.','12개 언어의 텍스트와 스토리 효과음이 다듬어졌습니다.']],['퀘스트 · 콘텐츠',['시민 의뢰 「지난날에 바치는 노래」 도중 미니 수수께끼와 거리 소탕을 할 수 없던 문제가 고쳐졌습니다.','사업 확장 「공모가 되기 위한 첫걸음」에서 알프와의 상호작용이 막혀 진행할 수 없던 문제가 고쳐졌습니다.','챌린지 「이국의 도전」에서 장검 전문가의 스킬 연출 중에도 남은 시간이 흐르던 문제가 고쳐졌습니다.','위험 구역 정리의 몬스터가 사라지거나, LS 조종이 듣지 않거나, 특무 대책의 대상과 상호작용할 수 없던 문제가 고쳐졌습니다.','채집물을 추적할 수 없거나 일부 보물상자가 열리지 않던 문제가 고쳐졌습니다.','획득 경로로 채집 지역에 이동한 뒤 재료가 추적되지 않던 문제가 고쳐졌습니다.','교회 북쪽 구역, 브릿지헤드구 등에서 캐릭터가 맵 밖으로 떨어지던 문제가 고쳐졌습니다.','프롤로그 「높은 곳」에서 타깃 고정 안내가 사라지지 않던 문제가 고쳐졌습니다.','깨달음을 분해하고 화면을 닫으면 게임이 멈추던 문제가 고쳐졌습니다.']],['화면 · 표시',['챌린지와 장기 과제의 스테이지 아이콘 색이 잘못 나오던 문제가 고쳐졌습니다.','동기를 분해한 뒤 동기 일러스트가 보이지 않던 문제가 고쳐졌습니다.','버드 우편의 빨간 점이 사라지지 않던 문제가 고쳐졌습니다.','아이템 「탐정의 자질」에 탐정 이름이 잘못 나오던 문제가 고쳐졌습니다.','탐정의 지령 수행 화면의 보상 팝업 표시가 고쳐졌습니다. 실제로 받는 보상은 그대로입니다.','안정제 획득 경로의 문구와 일일 영업 튜토리얼의 시연 화면이 고쳐졌습니다.','게임패드 키 설정이 서로 충돌하던 문제가 고쳐졌습니다.']],['기기',['AMD 그래픽카드를 쓰는 일부 기기에서 배경과 모델이 잘못 보이던 문제가 고쳐졌습니다.','PS5에서 센터 원탑 하수도 화면이 깜빡이던 문제가 고쳐졌습니다.','PS5의 사무소 명함 화면에서 조작 안내 아이콘과 UID가 보이지 않던 문제가 고쳐졌습니다.']]],gift:'리액터 결정 100',c:[[['퍼소'],'fix','두 번째 심장','스킬을 쓴 뒤 리액터 에너지 회복이 잘못 적용되던 문제가 고쳐졌습니다.','eq'],[['렉스'],'fix','두 번째 천성 각성','쌍경찰봉·긴 봉 스킬에 쓴 분노를 돌려받는 효과가 발동하지 않던 문제가 고쳐졌습니다.','up'],[['구시아'],'fix','두 번째 천성 각성','기습기를 쓰면 파티 전체 피해가 10% 오르는 효과가 잘못 발동하던 문제가 고쳐졌습니다.','eq'],[['덜커덩 팀장','코델리아'],'fix','패시브','적을 그로기로 만든 뒤 리액터 에너지 20pt를 얻는 효과가 빠지던 문제가 고쳐졌습니다.','up'],[['신시아 2세'],'fix','케이크볼의 도약','스킬을 쓰는 동안 적에게 받는 피해가 잘못 계산되던 문제가 고쳐졌습니다.','eq'],[['알프'],'fix','영식 산탄','사격 피해 범위가 잘못 적용되던 문제가 고쳐졌습니다.','eq']],g:['적이 여럿 나올 때 적의 공격 빈도가 조정됐습니다.','일부 캐릭터가 기습기 도중에도 피해를 받던 문제가 고쳐졌습니다.','간편 모드에서 자동 필살기를 꺼도 필살기가 나가던 문제가 고쳐졌습니다.','부활한 캐릭터로 교체할 수 없던 문제가 고쳐졌습니다.','힐베르트 호텔에서 다음 객실 전투가 시작되지 않던 문제가 고쳐졌습니다.']},
{d:'2026-12-19',o:[['뽑기',['기간 한정 공연과 기간 한정 독백의 다음 확정 획득까지 남은 횟수가 90회, 70회로 바뀌어 보이던 문제가 고쳐졌습니다.']]],c:[[['탐정'],'adj','전투 조작감','전투 조작감이 다듬어졌습니다. 공지에 수치 변화는 없습니다.','eq'],[['페시'],'fix','적당한 노력','스킬 발동 뒤 사격 상태로 바꿀 수 없던 문제가 고쳐졌습니다.','up']],g:['3성·4성 동기를 심화 재료로 쓸 때 경험치가 잘못 들어오던 문제가 고쳐졌습니다.']},
{d:'2026-12-18',gift:'리액터 결정 100',c:[[['틴슬리'],'fix','총포 형태','3연발 강철탄의 탄환이 모자랄 때 총포 형태가 풀리지 않던 문제가 고쳐졌습니다.','up']],g:[]},
{d:'2026-12-16',o:[['조정',['12개 언어의 텍스트가 다듬어졌습니다. 실제 효과는 바뀌지 않습니다.']],['퀘스트 · 콘텐츠',['메인 퀘스트 「중대 사건」 2막 3절에서 NPC 「완벽주의 메이드」와 상호작용할 수 없던 문제가 고쳐졌습니다.','3막 1절의 컷신 뒤 임무를 이어 갈 수 없던 문제가 고쳐졌습니다.','4막 1절에서 전투를 마쳐도 다음 스토리가 이어지지 않던 문제가 고쳐졌습니다.','5막 일부 던전에서 게임이 꺼진 뒤 다시 접속하면 진행할 수 없던 문제가 고쳐졌습니다.','리버사이드구의 사고 압핀을 푼 뒤 단계별 계획 1단계 퀘스트가 완료되지 않던 문제가 고쳐졌습니다.']],['화면 · 표시',['3막 2절에서 NPC 「브라이오니」의 모델이 잘못 보이던 문제가 고쳐졌습니다(한국어 음성).','개인 의뢰 「덜커덩 어디 가?」의 컷신 일부가 가려지던 문제가 고쳐졌습니다.','캐릭터 수법의 학습 조건을 확인한 뒤 화면이 잘못 나오던 문제가 고쳐졌습니다.','리액터 결정으로 행동력을 살 때 팝업의 구매 가능 횟수와 필요 수량이 잘못 나오던 문제가 고쳐졌습니다.']]],c:[[['틴슬리'],'fix','처형','적을 처형하는 동작이 도중에 끊기던 문제가 고쳐졌습니다.','up']],g:[]}];
let LM=false;const DN={up:['▲','좋은 영향'],down:['▼','나쁜 영향'],fix:['✔','오류 수정'],eq:['―','영향 없음']},KD=(t,d)=>t=='fix'?'fix':d,DR=d=>`<i class="dr v${d}"><b aria-hidden="true">${DN[d][0]}</b>${DN[d][1]}</i>`;
function log(){const TG={fix:'오류 수정',adj:'조정'},mine=x=>x[0].some(has),all=LOG.flatMap(l=>l.c),my=all.filter(mine).length;
 $('lsay').textContent=none()?`캐릭터에 걸린 변동은 ${all.length}건. 전부 고쳐진 쪽이야.`:my?`네 명단에 걸린 변동은 ${my}건이야. 놓치지 마.`:'네 명단에 걸린 변동은 없어.';
 $('lflt').innerHTML=`<label class="row"><input type="checkbox" id="lm" ${LM?'checked':''} ${none()?'disabled':''}> 내 캐릭터만 보기</label><span class="dim">공식 공지 ${LOG[0].d.slice(5).replace('-','월 ')}일까지 반영</span><button class="jump" id="ljump" type="button">내 파티 영향 보기 <i aria-hidden="true">↓</i></button>`;
 $('logl').innerHTML=`<p class="lnote">지금까지 능력치를 올리거나 내린 조정은 없습니다. 모두 오류 수정과 조작감 조정입니다.</p>`+LOG.map((l,di)=>{const cs=l.c.filter(x=>!LM||mine(x));if(!cs.length&&LM)return'';const[,m,d]=l.d.split('-');
  return`<section class="ld"><h2><span>${+m}월 ${+d}일</span><small class="dim">${l.g.length&&!LM?`공통 ${l.g.length}건 · `:''}캐릭터 ${cs.length}건${l.o&&!LM?` · 그 밖 ${l.o.reduce((a,x)=>a+x[1].length,0)}건`:''}${l.gift?` · 보상 ${l.gift}`:''}</small><button class="jump lall" type="button" data-ug="${di},-1">전문 보기</button></h2>${l.g.length&&!LM?`<div class="lg"><h3>전투 공통 변경 <small>${l.g.length}건 · 모든 캐릭터에 적용</small></h3><ul>${l.g.map((x,gi)=>`<li><button type="button" data-ug="${di},${gi}" aria-haspopup="dialog"><span>${x}</span><i aria-hidden="true">→</i></button></li>`).join('')}</ul></div>`:''}${cs.length?`<h3 class="lh">캐릭터별 변경 <small>${cs.length}건</small></h3>`:''}<div class="lc car">${cs.map(([ns,t,sk,tx,dr])=>{const n=ns[0],dk=D.filter(x=>ns.some(q=>x.m.includes(q))).length;return`<button class="lcard ${t} v${KD(t,dr)}" data-uc="${di},${l.c.findIndex(x=>x[2]==sk&&x[0]==ns)}" aria-haspopup="dialog" style="--e:${E[C[n].e]}"><span class="lp">${ns.map(q=>pic(q)).join('')}</span><span class="lb">${t=='fix'?DR('fix'):`<i class="tg">${TG[t]}</i>`+DR(dr)}${mine([ns])?'<i class="tg own">내 명단</i>':''}<strong>${ns.join(' · ')}</strong><em>${sk}</em><span>${tx}</span><small class="more">자세히 보기 <i aria-hidden="true">→</i></small></span></button>`}).join('')}</div></section>`}).join('')+limp(TG)}
const NOTICE=id=>`https://silverpalace.elementagames.com/ko-kr/newsDetail?id=${id||390}`,UWHY={up:'공지에 적힌 내용대로라면 전보다 효과가 제대로 나오거나 좋아지는 변경입니다.',down:'공지에 적힌 내용대로라면 전보다 효과가 줄어드는 변경입니다.',fix:'잘못 동작하던 것을 원래 설명대로 고친 변경입니다. 능력치를 올리거나 내린 것은 아닙니다.',eq:'수치를 바꾸지 않은 조정입니다.'};
function upd(key,common){const[di,i]=key.split(',').map(Number),l=LOG[di],[,m,d]=l.d.split('-');let u=$('ud');if(!u){u=document.createElement('dialog');u.id='ud';u.setAttribute('aria-labelledby','udt');document.body.append(u);u.onclick=e=>{if(e.target==u||e.target.closest('[data-close]'))return u.close();const g=e.target.closest('[data-dn]');if(g){u.close();detail(g.dataset.dn)}}}
 const oc=(l.o||[]).reduce((a,x)=>a+x[1].length,0),tot=l.g.length+l.c.length+oc;
 u.innerHTML=`<div class="ud"><button class="x" data-close aria-label="닫기">닫기 <i aria-hidden="true">✕</i></button><p class="uw">업데이트 전문 · 모두 ${tot}건</p><h2 id="udt">${+m}월 ${+d}일 업데이트</h2>${l.gift?`<p class="ugift">보상 · ${l.gift}</p>`:''}${l.g.length?`<h3>전투 공통 변경 <small>${l.g.length}건</small></h3><ul class="ul">${l.g.map((t,j)=>`<li${common&&j==i?' class="on"':''}>${t}</li>`).join('')}</ul>`:''}${l.c.length?`<h3>캐릭터별 변경 <small>${l.c.length}건</small></h3><ul class="ul uc">${l.c.map(([ns,t,sk,tx,dr],j)=>`<li${!common&&j==i?' class="on"':''}><p class="ub">${t=='fix'?DR('fix'):`<i class="tg">조정</i>`+DR(dr)}${ns.some(has)?'<i class="tg own">내 명단</i>':''}</p><strong>${ns.join(' · ')}</strong> <em>${sk}</em><span>${tx}</span><span class="ulk">${ns.map(q=>`<button type="button" data-dn="${q}">도감에서 ${q} 보기</button>`).join('')}</span></li>`).join('')}</ul>`:''}${(l.o||[]).map(([h,L])=>`<h3>${h} <small>${L.length}건</small></h3><ul class="ul">${L.map(t=>`<li>${t}</li>`).join('')}</ul>`).join('')}<p class="uf"><a class="btn" href="${NOTICE(l.n)}" target="_blank" rel="noopener">공식 공지 원문 보기 <i aria-hidden="true">↗</i></a></p></div>`;
 if(!u.open)u.showModal();const on=u.querySelector('.on');u.scrollTop=0;if(on)u.scrollTop=Math.max(0,on.offsetTop-u.clientHeight/3)}
function limp(TG){const L=teams(),h='<section class="limp" id="limp" tabindex="-1"><h2><span>내 파티에 미치는 영향</span><small class="dim">공지에 이름이 나온 캐릭터가 내 파티에 있는지 봅니다</small></h2>';
 if(none()&&!st.saved.length)return h+EMPTY('명단이 있어야 내 파티와 맞춰 볼 수 있습니다.')+'</section>';if(!L.length)return h+'<p class="dim">꾸릴 수 있는 파티가 없습니다.</p></section>';
 const hit=m=>LOG.flatMap(l=>l.c.filter(x=>x[0].some(n=>m.includes(n))).map(x=>[l.d,...x])),cnt=c=>['up','down','fix','eq'].map(d=>c.filter(x=>KD(x[2],x[5])==d).length),R=L.map(x=>[x,hit(x[2])]),A=cnt([...new Map(R.flatMap(r=>r[1]).map(x=>[x[0]+x[3],x])).values()]),
 bar=([u,d,f,e])=>u+d+f+e?`<span class="bar" role="img" aria-label="좋은 영향 ${u}건, 나쁜 영향 ${d}건, 오류 수정 ${f}건, 영향 없음 ${e}건">${u?`<i class="vup" style="flex:${u}">▲ ${u}</i>`:''}${d?`<i class="vdown" style="flex:${d}">▼ ${d}</i>`:''}${f?`<i class="vfix" style="flex:${f}">✔ ${f}</i>`:''}${e?`<i class="veq" style="flex:${e}">― ${e}</i>`:''}</span>`:'<span class="bar none"><i>변동 없음</i></span>',
 tone=([u,d,f])=>d>u?'vdown':u>d?'vup':u+d?'mix':f?'vfix':'veq';
 return h+`<p class="lnote">${A[0]+A[1]+A[2]+A[3]?`내 파티에 걸린 변동은 좋은 영향 ${A[0]}건, 나쁜 영향 ${A[1]}건, 오류 수정 ${A[2]}건${A[3]?`, 영향 없음 ${A[3]}건`:''}입니다. ${A[1]?'나쁜 영향이 있는 파티는 붉은 테두리로 표시했습니다.':A[0]?'':'능력치를 올리거나 내린 변동은 없어 편성을 바꿀 이유는 없습니다.'}`:'내 파티에는 공지에 나온 캐릭터가 없습니다.'}</p><p class="lkey">${DR('up')}<span>능력치나 효과가 올라감</span>${DR('down')}<span>능력치나 효과가 내려감</span>${DR('fix')}<span>버그나 문제가 고쳐짐</span>${DR('eq')}<span>수치 변화 없는 조정</span></p><div class="lim car">${R.map(([[k,t,m],c])=>{const n=cnt(c);return`<article class="${c.length?tone(n):'off'}"><header><b>${t}</b><small>${c.length?'변동 '+c.length+'건':'변동 없음'}</small></header><span class="fs">${m.map(q=>face(q)).join('')}</span>${bar(n)}${c.length?`<ul>${c.map(([d,ns,tp,sk,tx,dr])=>(dr=KD(tp,dr),`<li class="v${dr}"><b class="mk" aria-hidden="true">${DN[dr][0]}</b><div><strong>${ns.filter(q=>m.includes(q)).join(' · ')}</strong> ${sk}<small>${+d.slice(5,7)}/${+d.slice(8)} · ${DN[dr][1]}</small><span>${tx}</span></div></li>`)).join('')}</ul>`:'<p class="dim">이 파티의 네 명은 공지에 없습니다.</p>'}<button class="jump" data-pt="${k}" type="button">이 파티 육성 계획 보기 <i aria-hidden="true">→</i></button></article>`}).join('')}</div></section>`}
$('lflt').onchange=e=>{if(e.target.id=='lm'){LM=e.target.checked;log()}};$('lflt').onclick=e=>{if(e.target.closest('#ljump')){const t=$('limp');t.scrollIntoView({behavior:matchMedia('(max-width:0px)').matches?'auto':'smooth',block:'start'});t.focus({preventScroll:true})}};$('logl').onclick=e=>{const p=e.target.closest('[data-pt]');if(p){PL.t=p.dataset.pt;location.hash='#plan';return}const b=e.target.closest('[data-uc],[data-ug]');if(b)upd(b.dataset.uc||b.dataset.ug,!!b.dataset.ug)};
// ---- AI ----
let sample=null;
async function ask(btn,out,m){btn.disabled=true;out.textContent='답변을 불러오는 중입니다.';const a=analyse(m);
 const q=`너는 게임 실버 팰리스의 파티 코치다. 아래 자료만 근거로 한국어로 3~5문장으로 답해라. 말투는 냉철하고 자신 있는 탐정의 짧은 반말(-지, -군, -해, -야)이며 욕설이나 비하는 하지 마라. 자료에 없는 수치나 스킬은 지어내지 말고, 모르면 확인이 필요하다고 말해라. 마크다운은 쓰지 마라. 강점 하나, 약점 하나, 먼저 육성할 캐릭터 한 명과 이유를 담아라.
파티: ${m.map(n=>`${n}(${C[n].e}, ${C[n].role}, ${has(n)?'Lv.'+st.own[n]:'미보유'})`).join(', ')}
규칙 분석: ${a.R.map(r=>`${r.name}=${LAB[r.t]}: ${r.x}`).join(' ')}
보유: ${Object.entries(st.own).map(([n,l])=>n+' Lv.'+l).join(', ')}
커뮤니티 원칙: 딜러, 격파, 서포터, 생존을 한 명씩 둔다. 생존 캐릭터는 필살기 충전을 돕는다. 전용 짝은 ${Object.entries(BEST).map(x=>x.join('-')).join(', ')}. 육성은 메인 딜러를 먼저 한다.
커뮤니티 조합: ${D.map(d=>d.m.join('+')+'('+grade(d.m).g+' 등급'+(d.t?', '+d.t:'')+')').join('; ')}`;
 try{const r=await sample(q,{onText:({text})=>out.textContent=text});out.textContent=r.text}catch(e){out.textContent=e?.code=='rate_limited'?'요청이 많습니다. 잠시 뒤 다시 눌러 주세요.':'답변을 불러오지 못했습니다. 다시 눌러 주세요.'}btn.disabled=false}
// ---- 이벤트 ----
$('decks').onclick=e=>{const u=e.target.dataset;if(u.use){hist.push([...st.p]);st.p=u.use.split(',');save();location.hash='build'}if(u.ai)ask(e.target,e.target.closest('article').querySelector('.ai'),u.ai.split(','))};
$('pool').onclick=e=>{const b=e.target.closest('[data-n]');if(b)put(b.dataset.n)};
$('slots').onclick=e=>{const b=e.target.closest('[data-rm]');if(b)put(b.dataset.rm)};
$('an').onclick=e=>{const w=e.target.dataset;if(w.in)return setP(st.p.map(n=>n==w.out?w.in:n));const n=w.fix;if(!n)return;const p=[...st.p];let i=p.indexOf(null);if(i<0){const k=C[n].k,g=k2=>p.filter(x=>C[x].k==k2);const dup=['h','d','b','s'].find(x=>x!=k&&g(x).length>1);i=g(k).length?p.indexOf(g(k)[0]):dup?p.indexOf(g(dup).at(-1)):-1}if(i<0)return say('누굴 뺄지부터 정해.');p[i]=n;setP(p)};
document.addEventListener('dragstart',e=>{const n=e.target.dataset?.n||e.target.dataset?.rm;if(n)e.dataTransfer.setData('text/plain',n)});
for(const t of['dragover','dragleave','drop'])$('slots').addEventListener(t,e=>{const s=e.target.closest('.slot');if(!s)return;e.preventDefault();s.classList.toggle('over',t=='dragover');if(t=='drop'){const n=e.dataTransfer.getData('text/plain');if(C[n])put(n,+s.dataset.i)}});
$('undo').onclick=()=>{if(hist.length){st.p=hist.pop();save();build()}};$('clear').onclick=()=>setP([null,null,null,null]);$('all').onchange=e=>{st.all=e.target.checked;save();build()};
const keepImg=()=>{try{LS.setItem('notebook-img',JSON.stringify(IM));return true}catch{return false}};
$('ros').onclick=e=>{const n=e.target.dataset.x;if(n){delete IM[n];keepImg();roster()}};
$('ros').onchange=async e=>{const d=e.target.dataset;if(d.f){const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f),z=Math.min(b.width,b.height),v=document.createElement('canvas');v.width=v.height=240;v.getContext('2d').drawImage(b,(b.width-z)/2,Math.min((b.height-z)/2,b.height*.05),z,z,0,0,240,240);const old=IM[d.f];IM[d.f]=v.toDataURL('image/jpeg',.82);if(!keepImg()){if(old)IM[d.f]=old;else delete IM[d.f];$('rmsg').textContent='저장 공간이 부족해 이미지를 바꾸지 못했습니다.'}else $('rmsg').textContent=d.f+' 이미지를 바꿨습니다. 이 브라우저에만 저장됩니다.'}catch{$('rmsg').textContent='읽을 수 없는 파일입니다. JPG나 PNG로 다시 선택해 주세요.'}roster();return}if(d.o){if(e.target.checked)st.own[d.o]=1;else delete st.own[d.o]}if(d.l)st.own[d.l]=Math.min(80,Math.max(1,e.target.value|0||1));save();const f=e.target.id;roster();$(f)?.focus()};
$('ros').oninput=e=>{if(e.target.type=='range')$('l'+e.target.id.slice(1)).value=e.target.value};
$('gl').onclick=e=>{const b=e.target.closest('[data-g]');if(b){GS.sel=b.dataset.g;history.replaceState(null,'','#guide/'+GS.sel);guide();document.querySelectorAll('nav .dd a').forEach(a=>a.hash=='#guide/'+GS.sel?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('gt-'+GS.sel).focus()}};
$('gp').onchange=e=>{const t=e.target;if(t.id=='gm')GS.merit=Math.min(3000,Math.max(0,t.value|0));else if(t.id=='gpr')GS.per=+t.value;else if(t.dataset.td){if(t.checked)GS.done[t.dataset.td]=1;else delete GS.done[t.dataset.td]}else return;gsave();const f=t.id;guide();$(f)?.focus()};
$('pin').oninput=e=>{const t=e.target;if(t.id=='ps'){PL.s=+t.value;$('pso').textContent=PL.s}else if(t.id=='pr')PL.r=+t.value;else if(t.id=='pw')PL.w=+t.value;try{LS.setItem('notebook-plan',JSON.stringify(PL))}catch{}planOut()};
$('pwant').onclick=e=>{const u=e.target.dataset.use;if(u){hist.push([...st.p]);st.p=u.split(',');save();location.hash='build'}};
$('an').addEventListener('click',e=>{if(e.target.dataset.save===undefined)return;const m=st.p.filter(Boolean);if(m.length!=4)return;st.saved.push({name:'내 파티 '+(st.saved.length+1),m:[...m]});save();build();window.toast?.('파티를 저장했습니다. 육성에서 이 파티 기준으로 볼 수 있습니다.')});
$('saved').onclick=e=>{const d=e.target.closest('[data-load],[data-del],[data-plan]')?.dataset;if(!d)return;if(d.load!==undefined)setP([...st.saved[d.load].m]);else if(d.del!==undefined){st.saved.splice(+d.del,1);if(PL.t=='s'+d.del)PL.t='a';save();build()}else if(d.plan!==undefined){PL.t='s'+d.plan;try{LS.setItem('notebook-plan',JSON.stringify(PL))}catch{}}};
$('pteam').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;PL.t=b.dataset.t;try{LS.setItem('notebook-plan',JSON.stringify(PL))}catch{}plan();$('pt-'+PL.t)?.focus()};
$('flt').onclick=e=>{const d=e.target.dataset;if('st' in d)FL.st=d.st;else if('own' in d)FL.own=!FL.own;else return;dex()};
$('flt').onchange=e=>{FL[e.target.id=='fe'?'e':'k']=e.target.value;const i=e.target.id;dex();$(i).focus()};
$('dexl').onclick=e=>{const b=e.target.closest('[data-d]');if(b)detail(b.dataset.d)};
$('dlg').onclick=e=>{if(e.target==$('dlg')||e.target.closest('[data-close]'))return $('dlg').close();const u=e.target.closest('[data-use]'),o=e.target.dataset.own1;if(u){$('dlg').close();hist.push([...st.p]);st.p=u.dataset.use.split(',');save();location.hash='build'}if(o){if(has(o))delete st.own[o];else st.own[o]=1;save();dex();detail(o)}};
$('nl').innerHTML=Object.keys(C).map(n=>`<a href="${namu(n)}">${n}</a>`).join(', ');$('sl').innerHTML=Object.entries(S).map(([k,x])=>`<h3><a href="${x[1]}">${k=='arcac'?'아카라이브 파티조합 공략의 댓글':x[0]}</a></h3><ul>${D.filter(d=>d.s==k).map(d=>`<li>${d.m.join(', ')}</li>`).join('')}</ul>`).join('');
const HP=['신데렐라','틴슬리','신시아 2세','그라티아'];
const HR=['메인 딜러','격파','서포터','생존'];
function home(){}
const V={home,deck(){location.replace('#plan')},build,roster,plan,dex,guide,log,terms(){}};
const GRP={roster:'grow',plan:'grow'},SUBS={grow:[]};
function show(){const[h,sub]=location.hash.slice(1).split('/'),v=V[h]?h:'home';if(v=='guide'&&GP[sub])GS.sel=sub;for(const k in V)$('v-'+k).hidden=k!=v;document.querySelectorAll('nav a').forEach(a=>{const on=a.dataset.g?a.dataset.g.split(' ').includes(v):a.hash=='#'+v||a.hash=='#guide/'+GS.sel&&v=='guide';on?a.setAttribute('aria-current',a.dataset.g?'true':'page'):a.removeAttribute('aria-current')});$('sub').hidden=true;if(v=='plan'||v=='roster'){const h=$('v-'+v).querySelector('h1');let m=h.parentNode.querySelector(':scope>a.mine');if(!m){m=document.createElement('a');m.className='mine';h.after(m)}m.hidden=OUT||(v=='plan'&&none());m.href=v=='roster'?'#plan':'#roster';m.innerHTML=v=='roster'?'육성 계획으로 돌아가기':`내 명단 <b>${Object.keys(st.own).length}</b>명 · 수정`}{const sc=$('scan'),need=none()&&!OUT&&(v=='plan'||v=='deck');(need?$('need-'+v):$('scanhome')).append(sc);sc.classList.toggle('first',need);const hw=sc.querySelector('details.how');if(hw)hw.open=none()}if($('dlg').open)$('dlg').close();V[v]();scrollTo(0,0);dispatchEvent(new CustomEvent('nb:view',{detail:v}))}
const go=()=>document.startViewTransition&&!matchMedia('(max-width:0px)').matches?document.startViewTransition(show):show();addEventListener('hashchange',go);const ro=new ResizeObserver(()=>{if(!$('v-build').hidden)thread(analyse(st.p))});ro.observe($('board'));show();
window.claude?.use?.('sample').then(s=>{if(s){sample=s;const v=location.hash.slice(1);if(v=='build')build();else if(v=='deck')decks()}}).catch(()=>{});
// 다른 스크립트(스크린샷 인식)가 쓰는 창구
window.NB={names:Object.keys(C),level:n=>st.own[n]||0,face,merge(o){let c=0;for(const n in o)if(C[n]){st.own[n]=Math.min(80,Math.max(1,o[n]|0||st.own[n]||1));c++}save();show();return c},count:()=>Object.keys(st.own).length,out:OUT};
dispatchEvent(new Event('nb:ready'));
}// ---- 탐정 초상: 메뉴를 옮길 때마다 여탐정과 남탐정이 번갈아 나옴(화면 안에서는 고정) ----
(()=>{const RX=/img\/([ad])([01])\.webp(\?.*)?$/;['a1','d1'].forEach(f=>{new Image().src=`img/${f}.webp`});let g=0,busy=0;
 const sync=()=>{if(busy)return;busy=1;document.querySelectorAll('img').forEach(i=>{const m=(i.getAttribute('src')||'').match(RX);if(m&&+m[2]!=g)i.setAttribute('src',`img/${m[1]}${g}.webp`)});busy=0};
 let v=location.hash.slice(1).split('/')[0];addEventListener('hashchange',()=>{const n=location.hash.slice(1).split('/')[0];if(n==v)return;v=n;g^=1;sync();setTimeout(sync,60)});
 new MutationObserver(()=>{if(g)sync()}).observe(document.body,{childList:true,subtree:true})})();
