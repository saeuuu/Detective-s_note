// 스크린샷에서 캐릭터 이름과 레벨을 읽어 명단에 넣는다. 이미지는 브라우저 밖으로 나가지 않는다.
(()=>{
const $=i=>document.getElementById(i),NB=window.NB,sz=$('sz'),sf=$('sf'),out=$('sres');if(!NB||!sz)return;
const base=new URL('vendor/tesseract/',document.baseURI).href;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>s.replace(/[^가-힣0-9A-Za-z]/g,'');
const NAMES=NB.names.map(n=>[n,norm(n)]).concat([['신시아 2세','신시아']]).sort((a,b)=>b[1].length-a[1].length);
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!=b[j-1]));p=t}}return d[b.length]};
// 게임 글꼴에서는 Lv가 1\\ 나 Iv 로 읽히기도 한다
const LV=/(?:(?<![0-9A-Za-z])[Ll1I|][vVyY\\]|레벨)\s*[.:,·]?\s*(\d{1,2})(?!\d)/g;

// 한 줄에서 이름 찾기: 정확히 일치하는 것 먼저, 남은 글자에서 한 글자 오차까지
function names(text){let t=norm(text);const hit=[];
 for(const[n,k]of NAMES){let i;while((i=t.indexOf(k))>=0){hit.push(n);t=t.slice(0,i)+' '.repeat(k.length)+t.slice(i+k.length)}}
 for(const[n,k]of NAMES){if(k.length<3||hit.includes(n))continue;for(let i=0;i+k.length<=t.length;i++){const w=t.slice(i,i+k.length);if(!w.includes(' ')&&/^[가-힣0-9]+$/.test(w)&&lev(w,k)==1){hit.push(n);t=t.slice(0,i)+' '.repeat(k.length)+t.slice(i+k.length);break}}}
 return hit}
// 인식 결과(줄 목록)에서 이름과 가장 가까운 레벨을 짝짓는다
function pair(lines,W){const ns=[],ls=[];
 for(const l of lines){const c=[(l.bbox.x0+l.bbox.x1)/2,(l.bbox.y0+l.bbox.y1)/2];for(const n of names(l.text))ns.push({n,c});for(const m of l.text.matchAll(LV)){const v=+m[1];if(v>=1&&v<=80)ls.push({v,c,used:false})}}
 const res={};
 for(const a of ns){let best=null,bd=Infinity;for(const b of ls){if(b.used)continue;const d=Math.hypot(a.c[0]-b.c[0],(a.c[1]-b.c[1])*1.5);if(d<bd){bd=d;best=b}}
  if(best&&(bd<W*.3||ns.length==1)){best.used=true;res[a.n]=Math.max(res[a.n]||0,best.v)}else if(!(a.n in res))res[a.n]=0}
 return res}
// 어두운 게임 화면을 밝은 바탕의 검은 글자로 바꾸고 키운다
async function prep(file){const b=await createImageBitmap(file),k=Math.min(2,Math.max(1,2400/b.width)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);
 const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(b,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height),p=d.data;let sum=0;
 for(let i=0;i<p.length;i+=4){const g=p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=g;sum+=g}
 const dark=sum/(p.length/4)<128;for(let i=0;i<p.length;i+=4){let g=dark?255-p[i]:p[i];g=Math.max(0,Math.min(255,(g-128)*1.35+128));p[i]=p[i+1]=p[i+2]=g}
 x.putImageData(d,0,0);return c}

let worker,prog=()=>{};
async function engine(){if(worker)return worker;
 if(!window.Tesseract)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=base+'tesseract.min.js';s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.append(s)});
 worker=await Tesseract.createWorker(['kor','eng'],1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',gzip:true,workerBlobURL:false,logger:m=>prog(m)});
 await worker.setParameters({tessedit_pageseg_mode:'11'});return worker}

let found={};
const bar=(t,p)=>{out.innerHTML=`<div class="sp" style="--p:${p}"><p>${esc(t)}</p><i></i></div>`};
async function run(files){files=[...files].filter(f=>f.type.startsWith('image/')).slice(0,12);if(!files.length||sz.classList.contains('busy'))return;
 sz.classList.add('busy');found={};let bad=0;bar('인식 준비 중입니다. 처음에는 조금 걸립니다.',3);
 try{const w=await engine();
  for(let i=0;i<files.length;i++){prog=m=>{if(m.status=='recognizing text')bar(`${files.length}장 중 ${i+1}장을 읽는 중입니다.`,Math.round((i+m.progress)/files.length*100))};bar(`${files.length}장 중 ${i+1}장을 읽는 중입니다.`,Math.round(i/files.length*100));
   try{const c=await prep(files[i]),r=await w.recognize(c,{},{blocks:true}),lines=(r.data.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)),got=pair(lines,c.width);
    for(const n in got)found[n]=Math.max(found[n]||0,got[n])}catch{bad++}}
  show(bad,files.length)}
 catch{out.innerHTML='<p>인식 기능을 불러오지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하거나, 아래에서 직접 입력해 주세요.</p>'}
 sz.classList.remove('busy');sf.value=''}
function show(bad,total){const l=Object.keys(found);
 if(!l.length){out.innerHTML=`<p>${bad==total?'읽을 수 없는 파일입니다. JPG나 PNG로 다시 넣어 주세요.':'캐릭터 이름을 찾지 못했습니다. 이름과 레벨이 함께 보이는 화면을 원본 크기로 넣어 주세요.'}</p>`;return}
 out.innerHTML=`<h2>${l.length}명을 찾았습니다</h2><p class="dim">반영하기 전에 레벨을 확인해 주세요. 틀린 값은 여기서 고칠 수 있습니다.</p><ul class="sl">${l.map((n,i)=>{const v=found[n],cur=NB.level(n);return`<li style="--i:${i}"><input type="checkbox" id="sc${i}" data-n="${esc(n)}" checked aria-label="${esc(n)} 반영">${NB.face(n)}<label for="sv${i}"><b>${esc(n)}</b>${v?cur&&cur!=v?`<small>지금 Lv.${cur}</small>`:'':'<small>레벨을 읽지 못했습니다</small>'}</label><input type="number" id="sv${i}" min="1" max="80" value="${v||cur||1}" aria-label="${esc(n)} 레벨"></li>`}).join('')}</ul><div class="row"><button class="pri" id="sok">명단에 반영</button><button id="sno">취소</button></div>`}
out.addEventListener('click',e=>{if(e.target.id=='sno'){out.innerHTML='';return}if(e.target.id!='sok')return;const o={};out.querySelectorAll('.sl input[type=checkbox]:checked').forEach(c=>{o[c.dataset.n]=out.querySelector('#sv'+c.id.slice(2)).value|0});
 const c=NB.merge(o);out.innerHTML='';window.toast?.(`${c}명을 명단에 반영했습니다.`)});
sf.addEventListener('change',()=>run(sf.files));
for(const t of['dragenter','dragover'])sz.addEventListener(t,e=>{e.preventDefault();sz.classList.add('over')});
for(const t of['dragleave','drop'])sz.addEventListener(t,e=>{e.preventDefault();sz.classList.remove('over');if(t=='drop')run(e.dataTransfer.files)});
addEventListener('paste',e=>{if($('v-roster').hidden)return;const f=[...e.clipboardData?.files||[]];if(f.length){e.preventDefault();run(f)}});
window.NBscan={names,pair};
})();
