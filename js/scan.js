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

// ---- 캐릭터 목록 화면: 이름이 없으므로 칸 위치와 초상으로 맞힌다 ----
// 기준은 1080p 화면. 칸은 130x150, 가로 144 세로 166 간격, 첫 칸은 (45,140). UI가 세로 해상도에 비례한다고 본다.
const TN=['신데렐라','신시아 2세','틴슬리','그라티아','탐정','코델리아','페시','퍼소','덜커덩 팀장','벤담','아르고스','로른','알프','렉스','그림','구시아','모르가네','수잔','블루텅'],EXACT=13,GW=12,GH=10;
let refs;
const feat=(d,w,sx,sy,sw,sh)=>{const f=new Float32Array(GW*GH*3);let m=0;for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){let a=0,b=0,c=0,k=0;const x0=Math.floor(sx+gx*sw/GW),x1=Math.max(x0+1,Math.floor(sx+(gx+1)*sw/GW)),y0=Math.floor(sy+gy*sh/GH),y1=Math.max(y0+1,Math.floor(sy+(gy+1)*sh/GH));
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*w+x)*4;a+=d[i];b+=d[i+1];c+=d[i+2];k++}const o=(gy*GW+gx)*3;f[o]=a/k;f[o+1]=b/k;f[o+2]=c/k;m+=f[o]+f[o+1]+f[o+2]}
 m/=f.length;let n=0;for(let i=0;i<f.length;i++){f[i]-=m;n+=f[i]*f[i]}n=Math.sqrt(n)||1;for(let i=0;i<f.length;i++)f[i]/=n;return f};
const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};
async function loadRefs(){if(refs)return refs;const im=new Image();im.src=new URL('img/tiles.png',document.baseURI).href;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;
 return refs=TN.map((n,i)=>feat(d,c.width,i*24,0,24,20))}
async function grid(file,w){const R=await loadRefs(),b=await createImageBitmap(file),k=1080/b.height,cw=Math.min(Math.round(b.width*k),700),c=document.createElement('canvas');c.width=cw;c.height=1080;
 const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(b,0,0,Math.round(700/k),b.height,0,0,700,1080);const d=x.getImageData(0,0,cw,1080).data,cells=[];
 for(let r=0;r<5;r++)for(let q=0;q<4;q++){const x0=45+144*q,y0=140+166*r;let best={s:-1};
  for(let dy=-8;dy<=8;dy+=4)for(let dx=-8;dx<=8;dx+=4){if(x0+dx+130>cw)continue;const f=feat(d,cw,x0+dx+26,y0+dy+30,104,88);R.forEach((g,i)=>{const s=dot(f,g);if(s>best.s)best={s,i,dx,dy}})}
  if(best.s>=.5)cells.push({n:TN[best.i],s:best.s,exact:best.i<EXACT&&best.s>=.8,sure:best.i<EXACT&&best.s>=.8,x:x0+best.dx,y:y0+best.dy})}
 if(!cells.length)return null;
 // 칸 아래 띠에서 'Lv.' 뒤의 숫자만 잘라 읽는다. 점(.)은 글자 높이의 아래쪽에만 있는 조각으로 찾는다.
 await w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'0123456789'});const t=document.createElement('canvas'),tx=t.getContext('2d'),out=[];
 for(const e of cells){const SX=e.x,SY=e.y+127,SW=130,SH=23,col=[],top=[],bot=[];if(SY+SH>1080)continue;
  e.l=0;for(const TH of[165,195,140,220]){if(e.l)break;col.length=top.length=bot.length=0;if(!1)continue;
  for(let x=0;x<SW;x++){let n=0,a=SH,b=-1;for(let y=0;y<SH;y++){const k=((SY+y)*cw+SX+x)*4;if(d[k]*.3+d[k+1]*.59+d[k+2]*.11>TH){n++;if(y<a)a=y;if(y>b)b=y}}col.push(n);top.push(a);bot.push(b)}
  const seg=[];for(let x=0;x<SW;x++)if(col[x]){if(seg.length&&x-seg[seg.length-1].b<=1)seg[seg.length-1].b=x;else seg.push({a:x,b:x})}
  for(const g of seg){g.t=SH;g.u=-1;for(let x=g.a;x<=g.b;x++){if(top[x]<g.t)g.t=top[x];if(bot[x]>g.u)g.u=bot[x]}}
  const T=Math.min(...seg.map(g=>g.t)),U=Math.max(...seg.map(g=>g.u)),hh=U-T+1,di=seg.findIndex(g=>g.t>T+hh*.6&&g.b-g.a<hh*.35);  if(seg.length>=3&&di>0&&di<seg.length-1&&hh>=10){const dg=seg.slice(di+1),a=dg[0].a,b=dg[dg.length-1].b,wd=b-a+1;
   if(dg.length==1&&wd<hh*.45)e.l=1;
   else{t.width=(wd+16)*5;t.height=(hh+12)*5;tx.fillStyle='#fff';tx.fillRect(0,0,t.width,t.height);tx.filter='grayscale(1) invert(1) contrast(1.8)';tx.drawImage(c,SX+a-2,SY+T-2,wd+4,hh+4,30,20,(wd+4)*5,(hh+4)*5);tx.filter='none';
    const r=await w.recognize(t),m=r.data.text.replace(/\D/g,'');e.l=m&&+m>=1&&+m<=80?+m:0}}}
  // 초상이 완전히 같지 않으면 레벨 띠가 읽혀야만 칸으로 인정한다
  if(e.exact||e.l)out.push(e)}
 await w.setParameters({tessedit_pageseg_mode:'11',tessedit_char_whitelist:''});return out.length?out:null}


let worker,prog=()=>{};
async function engine(){if(worker)return worker;
 if(!window.Tesseract)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=base+'tesseract.min.js';s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.append(s)});
 worker=await Tesseract.createWorker(['kor','eng'],1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',gzip:true,workerBlobURL:false,logger:m=>prog(m)});
 await worker.setParameters({tessedit_pageseg_mode:'11'});return worker}

let found={},unsure={};
const bar=(t,p)=>{out.innerHTML=`<div class="sp" style="--p:${p}"><p>${esc(t)}</p><i></i></div>`};
async function run(files){files=[...files].filter(f=>f.type.startsWith('image/')).slice(0,12);if(!files.length||sz.classList.contains('busy'))return;
 sz.classList.add('busy');found={};unsure={};let bad=0;bar('인식 준비 중입니다. 처음에는 조금 걸립니다.',3);
 try{const w=await engine();
  for(let i=0;i<files.length;i++){prog=m=>{if(m.status=='recognizing text')bar(`${files.length}장 중 ${i+1}장을 읽는 중입니다.`,Math.round((i+m.progress)/files.length*100))};bar(`${files.length}장 중 ${i+1}장을 읽는 중입니다.`,Math.round(i/files.length*100));
   try{const cells=await grid(files[i],w);if(cells){for(const e of cells){found[e.n]=Math.max(found[e.n]||0,e.l);if(!e.sure)unsure[e.n]=1}}
    else{const c=await prep(files[i]),r=await w.recognize(c,{},{blocks:true}),lines=(r.data.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)),got=pair(lines,c.width);
    for(const n in got)found[n]=Math.max(found[n]||0,got[n])}}catch{bad++}}
  show(bad,files.length)}
 catch{out.innerHTML='<p>인식 기능을 불러오지 못했습니다. 연결 상태를 확인한 뒤 다시 시도하거나, 아래에서 직접 입력해 주세요.</p>'}
 sz.classList.remove('busy');sf.value=''}
function show(bad,total){const l=Object.keys(found);
 if(!l.length){out.innerHTML=`<p>${bad==total?'읽을 수 없는 파일입니다. JPG나 PNG로 다시 넣어 주세요.':'캐릭터를 찾지 못했습니다. 파티 화면에서 빠른 편성을 눌러 나오는 캐릭터 목록을 화면 전체로 캡처해 넣어 주세요.'}</p>`;return}
 out.innerHTML=`<h2>${l.length}명을 찾았습니다</h2><p class="dim">반영하기 전에 레벨을 확인해 주세요. 틀린 값은 여기서 고칠 수 있습니다.</p><ul class="sl">${l.map((n,i)=>{const v=found[n],cur=NB.level(n);return`<li style="--i:${i}"><input type="checkbox" id="sc${i}" data-n="${esc(n)}" checked aria-label="${esc(n)} 반영">${NB.face(n)}<label for="sv${i}">${unsure[n]?`<select id="sn${i}" aria-label="캐릭터">${NB.names.map(x=>`<option ${x==n?'selected':''}>${esc(x)}</option>`).join('')}</select><small>초상이 확실하지 않습니다. 맞는지 확인해 주세요</small>`:`<b>${esc(n)}</b>`}${v?cur&&cur!=v?`<small>지금 Lv.${cur}</small>`:'':'<small>레벨을 읽지 못했습니다</small>'}</label><input type="number" id="sv${i}" min="1" max="80" value="${v||cur||1}" aria-label="${esc(n)} 레벨"></li>`}).join('')}</ul><div class="row"><button class="pri" id="sok">명단에 반영</button><button id="sno">취소</button></div>`}
out.addEventListener('click',e=>{if(e.target.id=='sno'){out.innerHTML='';return}if(e.target.id!='sok')return;const o={};out.querySelectorAll('.sl input[type=checkbox]:checked').forEach(c=>{const k=c.id.slice(2);o[out.querySelector('#sn'+k)?.value||c.dataset.n]=out.querySelector('#sv'+k).value|0});
 const c=NB.merge(o);out.innerHTML='';window.toast?.(`${c}명을 명단에 반영했습니다.`)});
sf.addEventListener('change',()=>run(sf.files));
for(const t of['dragenter','dragover'])sz.addEventListener(t,e=>{e.preventDefault();sz.classList.add('over')});
for(const t of['dragleave','drop'])sz.addEventListener(t,e=>{e.preventDefault();sz.classList.remove('over');if(t=='drop')run(e.dataTransfer.files)});
addEventListener('paste',e=>{if($('v-roster').hidden)return;const f=[...e.clipboardData?.files||[]];if(f.length){e.preventDefault();run(f)}});
window.NBscan={names,pair};
})();
