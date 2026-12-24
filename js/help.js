// 페이지별 첫 방문 안내와 사용법
(()=>{
const $=i=>document.getElementById(i),ob=$('ob'),KEY='notebook-seen';if(!ob)return;
const H={
home:['탐정의 육성 수첩','보유 캐릭터를 바탕으로 파티와 육성 순서를 정리해 주는 실버 팰리스 팬 사이트입니다.',['<b>육성</b>에 처음 들어가면 스크린샷으로 보유 캐릭터를 불러오는 안내가 나옵니다.','<b>육성</b>에서 추천 파티 중 기준을 고르고, 기력과 재료를 쓸 순서를 봅니다.','<b>업데이트</b>에서 패치로 내 캐릭터에 생긴 변동을 확인합니다.','아직 없는 캐릭터까지 넣어 조합을 시험해 보고 싶을 때는 <b>파티 시뮬레이터</b>를 씁니다.','<b>공략</b>에서 콘텐츠별 구조와 준비 상태를 확인합니다.']],
deck:['추천 덱','보유 캐릭터로 꾸릴 수 있는 조합을 등급순으로 보여 줍니다.',['1파티와 2파티는 캐릭터가 서로 겹치지 않습니다.','한 명이 모자란 덱은 누구를 얻으면 완성되는지 알려 줍니다.','<b>시뮬레이터에서 열기</b>를 누르면 그 조합을 파티 시뮬레이터로 가져가 고칠 수 있습니다.']],
build:['파티 시뮬레이터','보유 여부와 상관없이 조합을 넣어 보고 등급과 부족한 역할을 확인합니다.',['아래 목록에서 캐릭터를 누르거나 끌어서 자리에 넣습니다.','넣을 때마다 옆의 분석이 바로 바뀝니다.','네 명이 차면 S부터 D까지 등급 도장이 찍힙니다.','자리에 있는 캐릭터를 누르면 빠집니다.','마음에 드는 조합은 <b>슬롯에 담기</b>로 육성의 파티 슬롯에 보냅니다.']],
roster:['내 캐릭터 불러오기','육성 계획은 내 캐릭터 풀을 알아야 짤 수 있습니다. 게임 화면 한 장으로 보유 캐릭터와 레벨을 불러옵니다.',[['<b>Alt</b>로 퀵 메뉴를 열고 <b>T</b>를 누릅니다.','how1'],['또는 <b>Esc</b>로 메뉴를 열고 <b>파트너</b>를 눌러도 같은 화면으로 갑니다.','how1b','또는'],['파트너 화면 오른쪽 아래 <b>빠른 편성</b>을 누릅니다.','how2'],['왼쪽에 <b>캐릭터 목록</b>이 나오면 화면 전체를 캡처합니다. 목록이 길면 스크롤해 여러 장을 찍습니다.','how3'],['안내를 닫으면 나오는 칸에 캡처를 끌어다 놓거나 붙여 넣고, 읽은 결과를 확인한 뒤 <b>명단에 반영</b>을 누릅니다. 명단은 이 기기의 브라우저에만 저장되어 다른 기기나 다른 사람과 섞이지 않습니다.']]],
plan:['육성 계획','게임이 알려 주지 않는 자원 쓰는 순서를 내 명단에 맞춰 정리합니다.',['기준 파티를 고릅니다. 내 명단으로 꾸릴 수 있는 추천 파티와 직접 저장한 파티가 등급과 함께 나옵니다.','위기 등급과 지금 기력을 맞춥니다.','기력을 어디에 몇 번 쓸지와 그 이유가 표로 나옵니다.','재료는 표시된 한 명에게 먼저 모아 씁니다.','맨 아래에서 누구를 얻으면 파티가 달라지는지 봅니다.']],
log:['업데이트 로그','공식 패치 공지에서 캐릭터에 생긴 변동만 골라 카드로 보여 줍니다.',['날짜별로 캐릭터 카드가 나옵니다. 카드를 누르면 그 캐릭터의 도감 상세가 열립니다.','<b>내 캐릭터만 보기</b>를 켜면 내 명단에 있는 캐릭터의 변동만 남습니다.','공지에 적힌 내용만 옮기며, 성능 평가는 덧붙이지 않습니다.']],
dex:['캐릭터 도감','전체 캐릭터의 속성, 역할, 육성 재료를 봅니다.',['위의 버튼으로 성급, 속성, 역할, 보유 여부를 걸러 봅니다.','카드를 누르면 운용법, 육성 재료, 그 캐릭터가 들어가는 추천 파티가 나옵니다.','게임에서는 보기 어려운 미보유 캐릭터도 여기서 확인할 수 있습니다.']],
guide:['콘텐츠 공략','비중이 큰 콘텐츠의 구조와 보상, 내 캐릭터 기준 준비 상태를 정리했습니다.',['왼쪽 목록이나 상단 <b>공략</b> 메뉴에서 콘텐츠를 고릅니다.','힐베르트 호텔에서는 주간 공적까지 남은 판수를 계산할 수 있습니다.','<b>할 일 점검</b>의 체크는 일일, 주간 초기화에 맞춰 지워집니다.']]};
let seen={};try{seen=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let cur='home';
let si=0;
function open(v,first){const h=H[v];if(!h||ob.open)return;si=0;draw(v,first);ob.showModal()}
function draw(v,first){const h=H[v],cap=`<p class="cap" aria-hidden="true">${first?'First Visit':'How To Use'}</p><h2 id="obt">${h[0]}</h2>`,foot='<p class="dim"><small>상단의 사용법 버튼으로 언제든 다시 볼 수 있습니다.</small></p>',off=first?'<button data-all>안내 모두 끄기</button>':'';
 if(Array.isArray(h[2][0])){const n=h[2].length,[t,im,lb]=h[2][si],no=h[2].slice(0,si+1).filter(x=>!x[2]).length,last=si==n-1;
  ob.innerHTML=`<div class="ob sl" data-v="${v}" data-f="${first?1:''}">${cap}${si?'':`<p>${h[1]}</p>`}<figure>${im?`<img src="img/${im}.webp" alt="" width="800" height="450">`:'<div class="fin" aria-hidden="true"></div>'}<figcaption aria-live="polite"><b${lb?' class="alt"':''}>${lb||no}</b><span>${t}</span></figcaption></figure><div class="dots" aria-hidden="true">${h[2].map((_,i)=>`<i class="${i==si?'on':''}"></i>`).join('')}</div><div class="row">${si?'<button data-prev>이전</button>':''}<button class="pri" ${last?'data-ok':'data-next'} autofocus>${last?'확인':`다음 (${si+1}/${n})`}</button>${off}</div>${foot}</div>`;ob.querySelector('.pri')?.focus();return}
 ob.innerHTML=`<div class="ob">${cap}<p>${h[1]}</p><ol>${h[2].map(x=>`<li>${x}</li>`).join('')}</ol><div class="row"><button class="pri" data-ok autofocus>${v=='home'&&first?'시작하기':'확인'}</button>${off}</div>${foot}</div>`}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(seen))}catch{}};
ob.addEventListener('click',e=>{const sl=e.target.closest('[data-next],[data-prev]');if(sl){const o=ob.querySelector('.ob').dataset;si+=sl.dataset.next!==undefined?1:-1;draw(o.v,!!o.f);return}if(e.target.dataset.all!==undefined){for(const k in H)seen[k]=1;keep();ob.close()}else if(e.target.dataset.ok!==undefined||e.target==ob)ob.close()});
addEventListener('nb:view',e=>{cur=e.detail;if((cur=='plan'||cur=='deck')&&window.NB&&!NB.out&&!NB.count())cur='roster';if(ob.open)ob.close();if(H[cur]&&!seen[cur]){seen[cur]=1;keep();setTimeout(()=>open(cur,true),350)}});
$('hb')?.addEventListener('click',()=>open(H[cur]?cur:'home',false));
// 첫 화면은 스크립트 순서상 이미 그려졌으므로 직접 확인한다
const v0=location.hash.slice(1).split('/')[0];cur=H[v0]?v0:'home';if((cur=='plan'||cur=='deck')&&window.NB&&!NB.out&&!NB.count())cur='roster';if(!seen[cur]){seen[cur]=1;keep();setTimeout(()=>open(cur,true),600)}
})();
