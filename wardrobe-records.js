(()=>{
'use strict';
const $=id=>document.getElementById(id), page=document.querySelector('main'),dock=$('outfit-dock');
const catalog=new Map([...document.querySelectorAll('article.item')].map(a=>[a.dataset.id,a]));
for(const [a,b] of [['W0046','W0045'],['W0136','W0135']])catalog.set(a,catalog.get(b));
const style=document.createElement('style');
style.textContent=`#journal [hidden]{display:none!important}
#journal .jmodes,#journal .je,#journal .jlegend,#journal .jdots{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#journal .jmodes{margin:14px 0}
#journal button{cursor:pointer}
#journal button:disabled{cursor:default;opacity:.48}
#journal .jlabel{display:block;font-size:13px;margin:16px 0 8px;border-top:1px solid var(--line);padding-top:13px}
#journal .je select{flex:1;min-width:86px;font-size:14px;padding:7px 4px;height:42px}
#journal .je button{padding:6px 10px}
#journal .jbox{padding:16px;background:white;border-radius:18px;border:1px solid var(--line);max-width:670px;margin:14px auto}
#journal .jbox h3{margin:4px 0}
#journal .jbox .jbtn{padding:6px 10px;font-size:13px}
#journal .jdays{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:18px 0 10px;text-align:center;font-size:13px;color:var(--muted)}
#journal .jdays .jbtn{padding:4px 0;min-width:0;border-radius:9px;background:#edf3e9;border:1px solid transparent}
#journal .jdays .jbtn:disabled{background:transparent}
#journal .jdays .jbtn.jgo{background:var(--forest)}
#journal .jdays .jbtn.now{border-color:var(--accent)}
#journal .jdots{height:8px;justify-content:center;gap:3px;margin-top:3px}
#journal .jlegend{font-size:12px;justify-content:center;margin:12px 0}
#journal i{display:block;border-radius:50%;width:7px;height:7px;box-shadow:0 0 0 1px white}
#journal i.done{background:#1d725b}#journal i.part{background:#bc782e}#journal i.plan{background:#818ab8}
#journal .jusage{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:12px;border:1px solid var(--line);background:white;padding:12px;border-radius:14px;font-size:13px;overflow-wrap:anywhere}
#journal .jusage img{width:54px;height:54px;object-fit:contain}
#journal .jusage p{margin:2px 0;font-size:12px}
#journal #jtime,#journal #jtip,#journal #jnote{font-size:12px;line-height:1.6}
#journal #jnote{color:var(--forest);font-weight:650}
#journal #jtime{display:block;margin:8px 0;color:var(--forest)}
#journal #jstatus:not(:empty){padding:9px 12px;border-radius:10px;background:#fff0dd;color:#73461b}
#journal .jmeta{overflow-wrap:anywhere}
@media(max-width:440px){#journal .jbox{padding:10px}#journal .jbox .jbtn{padding:6px;font-size:12px}#journal .jline{gap:6px}#journal .jmodes .jbtn{flex:auto;padding:6px 8px}}

#record-nav{display:flex;max-width:1294px;margin:auto;padding:14px 22px 0;gap:20px;border-bottom:1px solid var(--line)}
#record-nav button{border:0;border-bottom:3px solid transparent;color:var(--muted);padding:11px 4px;background:none;font-size:15px;font-weight:700}
#record-nav button[aria-pressed=true]{color:var(--forest);border-color:var(--forest)}
#journal{max-width:1294px;padding:24px 22px 80px;margin:auto;font-size:14px}
#journal h2{margin:0;letter-spacing:-.04em;font-size:24px}
#journal p{margin:6px 0;color:var(--muted);line-height:1.65}
#journal .jtop,#journal .jtools,#journal .jline{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
#journal .jbtn{border:1px solid #cad6cd;border-radius:10px;min-height:42px;background:white;color:var(--forest);padding:8px 14px;font-weight:650}
#journal .jgo{background:var(--forest);color:white}
#journal .jtools{margin:16px 0 6px;gap:8px}
#journal .jtools input{flex:1 1 240px;min-width:0;font-size:16px}
#journal .jtools select{width:auto;min-width:125px}
#jlocked{margin:28px auto;background:white;max-width:520px;text-align:center;border:1px solid var(--line);border-radius:18px;padding:30px 18px}
#jlocked b{font-size:18px}#jlocked .jbtn{margin-top:15px}
#jstatus{font-size:13px;overflow-wrap:anywhere}
#jgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(355px,100%),1fr));gap:14px;margin-top:16px;align-items:start}
#journal .jlook{max-width:605px;background:#fff;border:1px solid var(--line);border-radius:15px;padding:16px;min-width:0}
#journal .jlook h3{font-size:17px;line-height:1.4;letter-spacing:-.035em;margin:10px 0 12px;word-break:keep-all;overflow-wrap:anywhere}
#journal .jmeta{font-size:12px;color:#64726b;font-variant-numeric:tabular-nums}
#journal .jtag{font-size:12px;font-weight:700;color:#265542;background:#eaf2e7;padding:4px 9px;border-radius:7px}
#journal .jpieces{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
#journal .jpiece{font-size:12px;line-height:1.4;overflow-wrap:anywhere;min-width:0}
#journal .jpiece img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#f6f6f6;border-radius:9px}
#journal .jpiece small{display:block;font-size:11px;font-weight:700;color:var(--muted);margin:6px 0 2px}
#journal .jwarn{color:#874322;font-size:12px;margin:10px 0 0}
#jmore{display:block;margin:22px auto}
body.jmode #outfit-dock{display:none!important}
@media(max-width:580px){#record-nav{padding:7px 14px 0;gap:6px}#record-nav button{flex:1;font-size:14px}#journal{padding:16px 12px 54px}#journal .jtools select{width:100%}#journal .jlook{padding:13px}#journal .jpieces{gap:6px}#journal .jtop{gap:6px}#journal h2{font-size:21px}}
`;
document.head.append(style);
page.insertAdjacentHTML('beforebegin',`<nav id="record-nav" aria-label="내 옷장 메뉴"><button aria-pressed="true">옷장</button><button aria-pressed="false">선호 리스트</button><button aria-pressed="false">착용 기록</button></nav>
<section id="journal" hidden aria-labelledby="jtitle">
<div class="jtop"><h2 id="jtitle"></h2><div id="jactions" hidden><button class="jbtn" id="jreload">새로고침</button> <button class="jbtn" id="jlock">잠그기 · 자동 열기 해제</button></div></div>
<div id="jlocked"><b>처음 한 번만 연결하세요</b><p>개인 키 파일을 선택하면 선호 리스트와 착용 기록이 열립니다.<br>파일은 서버로 보내지 않습니다.</p>
<label style="display:flex;justify-content:center;gap:8px;align-items:center;padding-top:10px"><input type="checkbox" id="jremember" checked style="width:19px;height:19px;accent-color:var(--forest)">이 브라우저에서 다음부터 자동으로 열기</label><p style="font-size:12px">이 브라우저를 쓰는 사람은 기록을 볼 수 있습니다.<br>공용 기기에서는 체크를 해제하세요.</p>
<input type="file" id="jfile" hidden><button id="jchoose" class="jbtn jgo">개인 키 파일 선택</button></div>
<p id="jstatus" role="status"></p>
<div id="jresults" hidden><div id="jtime"></div><p id="jtip">평가와 즐겨찾기 변경은 이 브라우저에만 암호화해 저장합니다. 사이트 데이터를 지우면 삭제됩니다.</p><p id="jnote" role="status"></p><div class="jmodes" id="jmodes"></div><div id="jpanel"></div><div id="jtools" class="jtools"><input class="control" id="jsearch" type="search" placeholder="W번호, 품목명, 날짜, 코디 검색" aria-label="저장한 코디 검색"><select id="jfilter" class="control" aria-label="기록 분류"></select></div>
<div class="jline"><p id="jcount" aria-live="polite"></p></div>
<div id="jgrid"></div><button id="jmore" class="jbtn" hidden>더 보기</button></div></section>`);
const tabs=[...$('record-nav').children],el=(tag,cls,msg)=>{const a=document.createElement(tag);a.className=cls;a.textContent=msg;return a};
const grades=['최선호','만족','보류'], feels=['더움','적당함','추움'], levels=['매우 만족','만족','보통','불만족','매우 불만족'];
const offline=!!window.wardrobeSnapshot, enc=new TextEncoder(), stash='closet.journal.v2';
let notes={}, localKey=null, revision=null, writable=false, mode=0, selected='', month='', lastV=null, lastRaw='', saving=false;
const group=i=>catalog.get(i)?.dataset.id||i;
const pieces=r=>[...new Set(r.items.map(group))].sort();
const identity=r=>(tab===1?'fav/':'wear/'+r.id+'/'+r.date+'/')+pieces(r).join('/');
const grade=r=>notes[identity(r)]?.grade||(['매우 만족','최선호'].includes(r.kind)?grades[0]:['만족','선호'].includes(r.kind)?grades[1]:'');
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const pad=n=>String(n).padStart(2,'0');
const shift=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
const stamp=x=>new Date(x).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
const button=(label,fn,on=false)=>{const b=el('button','jbtn'+(on?' jgo':''),label);b.type='button';b.onclick=fn;return b};
const picker=(name,list,value)=>{const sel=el('select','control','');sel.setAttribute('aria-label',name);sel.append(new Option(name,''),...list.map(x=>new Option(x,x)));sel.value=value||'';return sel};
async function deviceKey(input){
 const hk=await crypto.subtle.importKey('raw',input,'HKDF',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode(stash),info:enc.encode(location.origin+'/personal-feedback')},hk,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function readLocal(k){
 const raw=localStorage.getItem(stash);
 if(!raw)return [{},null];
 const {iv,box}=JSON.parse(raw);
 const value=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},k,bytes(box));
 const obj=JSON.parse(new TextDecoder().decode(value));
 if(!obj||Array.isArray(obj)||typeof obj!=='object')throw Error();
 return [obj,raw];
}
const b64=arr=>btoa(Array.from(new Uint8Array(arr),v=>String.fromCharCode(v)).join(''));
async function saveLocal(id,choice){
 if(saving||!writable||!localKey)return;
 saving=true;
 const k=localKey, next={...notes}, msg=$('jnote');
 if(Object.values(choice).some(Boolean))next[id]=choice;else delete next[id];
 msg.textContent='저장 중…';
 try{
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const box=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(JSON.stringify(next)));
  if(k!==localKey)return;
  if(localStorage.getItem(stash)!==revision){msg.textContent='다른 창에서 기록이 변경됐습니다. 잠근 뒤 다시 열어 주세요.';return}
  const raw=JSON.stringify({iv:b64(iv),box:b64(box)});
  localStorage.setItem(stash,raw);revision=raw;notes=next;
  render();msg.textContent='이 브라우저에 암호화해 저장했습니다.';
 }catch{if(k===localKey)msg.textContent='저장 실패 · 브라우저의 저장 공간과 권한을 확인해 주세요.'}
 finally{saving=false;if(remotePending)checkLive()}
}
function editor(card,r){
 const fav=tab===1,id=identity(r),saved=notes[id]||{};
 const row=el('div','je','');
 const first=fav?picker('기본 등급',grades,saved.grade):picker('체감',feels,saved.feel);
 const second=fav?null:picker('만족도',levels,saved.rating);
 const label=fav?'즐겨찾기 · '+(grade(r)||'미지정'):'실착 평가'+(saved.feel||saved.rating?' · '+[saved.feel,saved.rating].filter(Boolean).join(' / '):'');
 card.append(el('strong','jlabel',label));
 row.append(first);if(second)row.append(second);
 const save=button('저장',()=>saveLocal(id,fav?{grade:first.value}:{feel:first.value,rating:second.value}),true);
 row.append(save);for(const c of row.children)c.disabled=!writable;
 card.append(row)
}
const finalWear=()=>data.history.filter(r=>r.date&&r.kind!=='변경 전');
const confirmed=()=>finalWear().filter(r=>r.kind==='실착 확인'&&r.date<=today());
function repeatTops(r){
 if(!r.date||r.kind==='변경 전')return [];
 const before=new Set(confirmed().filter(x=>x.date===shift(r.date,-1)).flatMap(pieces));
 return pieces(r).filter(x=>before.has(x)&&/티셔츠|셔츠|맨투맨|후드|니트|가디건/.test(catalog.get(x)?.dataset.category||''));
}
function modes(){
 const bar=$('jmodes');bar.hidden=tab!==2;bar.replaceChildren();
 if(tab===2)['목록','착용 달력','활용도'].forEach((s,i)=>{
  const b=button(s,()=>{mode=i;selected='';limit=12;$('jfilter').value='0';$('jsearch').value='';render()},mode===i);
  b.setAttribute('aria-pressed',String(mode===i));bar.append(b)
 });
 $('jpanel').replaceChildren();$('jtools').hidden=mode===2;$('jfilter').hidden=mode!==0;
}
function calendar(){
 const days=finalWear(), panel=$('jpanel'), now=today();
 if(!month)month=(days.some(r=>r.date.startsWith(now.slice(0,7)))?now:days[0]?.date||now).slice(0,7);
 const [y,m]=month.split('-').map(Number);
 function move(n){month=n===0?now.slice(0,7):new Date(Date.UTC(y,m-1+n,1)).toISOString().slice(0,7);selected='';limit=12;render()}
 const box=el('div','jbox',''),title=el('div','jline',''),grid=el('div','jdays','');
 title.append(button('이전',()=>move(-1)),el('strong','',y+'년 '+m+'월'),button('이번 달',()=>move(0)),button('다음',()=>move(1)));
 for(const d of '일월화수목금토')grid.append(el('span','',d));
 for(let n=0;n<new Date(Date.UTC(y,m-1,1)).getUTCDay();n++)grid.append(el('span','',''));
 for(let n=1;n<=new Date(Date.UTC(y,m,0)).getUTCDate();n++){
  const date=month+'-'+pad(n),rows=days.filter(r=>r.date===date);
  const b=button(String(n),()=>{selected=selected===date?'':date;limit=12;render()},selected===date);
  b.setAttribute('aria-pressed',String(date===selected));b.disabled=!rows.length;
  b.setAttribute('aria-label',date+' · '+rows.length+'건');
  const marks=el('span','jdots','');
  for(const type of new Set(rows.map(r=>r.kind==='실착 확인'?'실착':r.kind==='일부 실착'?'일부':'예정')))marks.append(el('i',type==='실착'?'done':type==='일부'?'part':'plan',''));
  b.append(marks);if(date===now)b.classList.add('now');grid.append(b);
 }
 const legend=el('div','jlegend','');
 for(const [c,v] of [['done','전체 실착'],['part','일부 실착'],['plan','확정 · 미확인']])legend.append(el('i',c,''),el('span','',v));
 box.append(title,grid,legend,el('p','',selected?'선택한 날짜를 다시 누르면 월 전체를 봅니다.':'날짜를 누르면 해당 날의 코디만 보입니다.'));panel.append(box);
 return days.filter(r=>r.date.startsWith(selected||month));
}
let statFilter=0;
function usage(){
 const counts=new Map(),days=new Set(),now=today();
 for(const r of confirmed()){days.add(r.date);for(const id of pieces(r)){if(!counts.has(id))counts.set(id,new Set());counts.get(id).add(r.date)}}
 const list=[...new Set(catalog.values())].filter(x=>x&&x.dataset.wear==='wearable').map(a=>{
 const id=a.dataset.id,d=[...(counts.get(id)||[])].sort();return {id,a,n:d.length,last:d.at(-1)||''}});
 const box=el('div','jbox',''),bar=el('div','jmodes','');
 const worn=list.filter(x=>x.n).sort((a,b)=>b.n-a.n||b.last.localeCompare(a.last)),idle=worn.filter(x=>x.last<=shift(now,-30)).sort((a,b)=>a.last.localeCompare(b.last)),unknown=list.filter(x=>!x.n);
 const groups=[worn,idle,unknown];
 box.append(el('h3','',days.size+'일 실착 확인 · '+worn.length+'개 품목'),el('p','','현재 착용 가능한 품목만 표시합니다. 같은 실물은 하루 한 번만 세고 일부 실착, 예정, 외부앱 저장은 제외합니다.'));
 ['자주 입은 순','마지막 실착 30일 이상','기록 없음'].forEach((s,i)=>bar.append(button(s+' '+groups[i].length,()=>{statFilter=i;limit=12;render()},statFilter===i)));
 box.append(bar);$('jpanel').append(box);
 const rows=groups[statFilter],grid=$('jgrid');grid.replaceChildren();
 $('jcount').textContent=rows.length?rows.length+'개 품목':'해당하는 품목이 없습니다.';
 for(const x of rows.slice(0,limit)){
  const row=el('div','jusage',''),img=x.a.querySelector('img')?.cloneNode();if(img){img.alt='';row.append(img)}
  const t=el('div','','');t.append(el('b','',x.id+' · '+x.a.dataset.name),el('p','',x.n?'마지막 실착 '+x.last:'전체 실착 기록 없음'));
  row.append(t,el('b','',x.n?x.n+'일':'—'));grid.append(row);
 }
 $('jmore').hidden=rows.length<=limit;
}

let tab=0,key=null,data=null,clock='',limit=12,serial=0;
const filters=[[],['전체 선호','최선호 · 매우 만족','선호 · 만족','캐주얼 선호','즐겨찾기 · 최선호','즐겨찾기 · 만족','보류'],['최종 기록','실착 확인','일부 실착','확정 · 실착 미확인','변경 전','외부앱 · 실착 미확인']];
// Only the browser receives a user-selected file. Persist non-exportable Web Crypto handles.
const slot='my-wardrobe:journal', channel=(()=>{try{return typeof BroadcastChannel==='function'?new BroadcastChannel(slot):null}catch{return null}})();
let restoring=false;
function handles(action,entry){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(slot,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('handles');
  req.onerror=req.onblocked=()=>reject(Error('storage'));
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('handles',action==='get'?'readonly':'readwrite');
    const st=tx.objectStore('handles');
    const q=action==='get'?st.get('access'):action==='put'?st.put(entry,'access'):st.delete('access');
    tx.oncomplete=()=>{db.close();resolve(q.result)};
    tx.onabort=()=>{db.close();reject(Error('storage'))};
   }catch(e){db.close();reject(e)}
  };
 });
}
async function forget(){
 locked();$('jremember').checked=false;
 try{await handles('delete');channel?.postMessage('lock');$('jstatus').textContent='자동 열기를 해제했습니다.'}
 catch{$('jstatus').textContent='이 화면을 잠갔습니다. 자동 열기 해제를 확인하지 못했습니다. 공유 기기에서는 사이트 데이터를 삭제해 주세요.'}
}
if(channel)channel.onmessage=e=>{if(e.data==='lock'){locked();$('jremember').checked=false}};
async function restore(){
 if(restoring||data||!tab||!$('jremember').checked)return;
 const token=serial;
 restoring=true;$('jlocked').hidden=true;$('jstatus').textContent='기록 확인 중…';
 try{
  const item=await handles('get');
  if(token!==serial)return;
  if(item&&item.k?.extractable===false&&item.dk?.extractable===false){
   restoring=false;await load(null,item);return;
  }
 }catch{}
 finally{
  restoring=false;
  if(token===serial&&!data){$('jlocked').hidden=false;$('jstatus').textContent=''}
 }
}
window.addEventListener('pageshow',e=>{if(e.persisted&&tab)restore()});

function change(i){
 if(i===tab)return;
 mode=0;selected=month="";tab=i; tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 page.hidden=!!i;document.body.classList.toggle('jmode',!!i);$('journal').hidden=!i;
 $('jtitle').textContent=tabs[i].textContent;$('jsearch').value='';$('jfilter').replaceChildren(...filters[i].map((s,j)=>new Option(s,String(j))));
 limit=12;if(i&&data){render();checkLive()}else if(i)restore();
}
tabs.forEach((b,i)=>b.onclick=()=>change(i));
function locked(){
 ++serial;key=data=localKey=revision=lastV=null;notes={};writable=false;lastRaw=selected=month='';statFilter=mode=0;
 for(const n of ['jpanel','jmodes','jnote'])$(n).replaceChildren();
 $('jfilter').value='0';clock='';$('jgrid').replaceChildren();$('jsearch').value='';$('jcount').textContent=$('jtime').textContent=$('jstatus').textContent='';
 $('jlocked').hidden=false;$('jresults').hidden=$('jactions').hidden=true;$('jchoose').disabled=false;$('jfile').value='';
}
$('jlock').onclick=forget;
window.addEventListener('pagehide',locked);
function render(){
 if(!tab||!data)return;
 $('jtime').textContent=clock;modes();if(mode===2){usage();return}
 const f=+$('jfilter').value;
 let entries=mode===1?calendar():tab===1?data.favorites:f===5?data.external:data.history;
 const query=$('jsearch').value.toLowerCase().trim().split(/\s+/);
 entries=entries.filter(r=>{
 if(tab===1&&f>=4&&grade(r)!==grades[f-4])return false;
 if(tab===1&&f===1&&!['최선호','매우 만족'].includes(r.kind))return false;
 if(tab===1&&f===2&&!['선호','만족'].includes(r.kind))return false;
 if(tab===1&&f===3&&r.kind!=='캐주얼 선호')return false;
 if(tab===2&&(f?r.kind!==filters[2][f]:r.kind==='변경 전'))return false;
 const s=[r.title,r.date,r.id,r.kind,...(r.refs||[]),...r.items.map(i=>i+' '+(catalog.get(i)?.dataset.name||''))].join(' ').toLowerCase();
 return query.every(q=>s.includes(q))});
 $('jtime').textContent=clock;
 $('jcount').textContent=entries.length?entries.length+(tab===1?'벌':'건')+(tab===2&&f===0?' · 변경 전과 외부앱 저장 제외':''):'일치하는 조합이 없습니다.';
 const grid=$('jgrid');grid.replaceChildren();
 for(const r of entries.slice(0,limit)){
  const card=el('article','jlook',''),head=el('div','jline',''),row=el('div','jpieces',''),warnings=[];
  head.append(el('span','jtag',r.kind),el('span','jmeta',[r.date,(r.refs||[r.id]).join(' · ')].filter(Boolean).join('  /  ')));
  card.append(head,el('h3','',r.title),row);
  for(const code of r.items){
   const a=catalog.get(code),piece=el('div','jpiece',''),img=a?.querySelector('img');
   if(img){const pic=document.createElement('img');pic.src=img.src;pic.alt='';piece.append(pic)}
   piece.append(el('small','',code),el('span','',(a?.dataset.name||'등록 확인 필요').split(' (')[0]));row.append(piece);
   if(!a||a.dataset.wear!=='wearable')warnings.push(code);
  }
  if(warnings.length)card.append(el('p','jwarn','현재 착용 여부 확인 필요 · '+warnings.join(', ')));
  if(tab===2){
   const repeated=repeatTops(r);if(repeated.length)card.append(el('p','jwarn','전날과 같은 상의 · '+repeated.join(', ')));
  }
  if(tab===1||['실착 확인','일부 실착'].includes(r.kind))editor(card,r);
  grid.append(card);
 }
 $('jmore').hidden=limit>=entries.length;
}
$('jmore').onclick=()=>{limit+=12;render()};$('jfilter').onchange=$('jsearch').oninput=()=>{limit=12;render()};
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
async function load(file,remembered,incoming){
 const seq=++serial;$('jstatus').textContent='기록 확인 중…';$('jchoose').disabled=true;
 try{
  const raw=incoming||window.wardrobeSnapshot||await (async()=>{const res=await fetch('./wardrobe-records.json',{cache:'no-store',referrerPolicy:'no-referrer'});if(!res.ok)throw Error('fetch');return res.json()})();
  if(!crypto.subtle||raw.format!==1||!Array.isArray(raw.versions)||raw.versions.length!==4||!raw.versions.every(v=>Number.isSafeInteger(v)&&v>=0)||!Number.isFinite(Date.parse(raw.updated)))throw Error('format');
  if(lastV&&(raw.versions.some((v,i)=>v<lastV[i])||(raw.versions.join()===lastV.join()&&lastRaw!==raw.data)))throw Error('conflict');
  let k=remembered?.k||key,dk=remembered?.dk||localKey;
  if(file){
   if(file.size>12000)throw Error('file');
   const pem=(await file.text()).replace(/-----[^-]+-----|\s+/g,'');
   const material=bytes(pem);dk=await deviceKey(material);k=await crypto.subtle.importKey('pkcs8',material,{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);
  }
  const aes=await crypto.subtle.importKey('raw',await crypto.subtle.decrypt({name:'RSA-OAEP'},k,bytes(raw.wrapped)),'AES-GCM',false,['decrypt']);
  const decrypted=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(raw.iv),additionalData:new TextEncoder().encode(raw.versions.join(','))},aes,bytes(raw.data));
  const next=JSON.parse(new TextDecoder().decode(decrypted));
  if(!['favorites','history','external'].every(s=>Array.isArray(next[s])&&next[s].every(x=>Array.isArray(x.items))))throw Error('data');
  let hint='';
  if(seq!==serial)return;
  if(file){
   if($('jremember').checked){
    try{
     if(k.extractable||dk.extractable)throw Error();
     await handles('put',{k,dk});
     const test=await handles('get');
     if(!test||test.k?.extractable!==false||test.dk?.extractable!==false)throw Error();
     hint='자동 열기 사용 중 · 잠그면 이 브라우저에서 자동 열기가 해제됩니다.';
    }catch{hint='이 브라우저에서는 자동 열기를 저장하지 못했습니다. 다음에 파일을 다시 선택해 주세요.'}
   }else{
    try{await handles('delete')}catch{hint='브라우저의 자동 열기 저장 상태를 확인하지 못했습니다.'}
   }
  }else if(remembered)hint='이 브라우저에서 자동으로 열었습니다.';
  let saved;
  try{saved=await readLocal(dk)}catch{}
  if(seq!==serial)return;
  localKey=dk;notes=saved?.[0]||{};revision=saved?.[1]||null;writable=!!saved;
  $('jnote').textContent=saved?hint:'이 기기 저장소를 열지 못했습니다. 기존 값을 보호하기 위해 저장을 중지했습니다.';
  lastV=raw.versions;lastRaw=raw.data;
  key=k;data=next;clock=(offline?'오프라인 저장본':'서버 기록 확인 완료')+' · 원본 반영 '+stamp(raw.updated)+' · 열람 확인 '+stamp(Date.now())+' (한국 시간)';
  $('jlocked').hidden=true;$('jresults').hidden=$('jactions').hidden=false;$('jstatus').textContent='';render();
 }catch(e){if(seq===serial&&!data)$('jlocked').hidden=false;if(seq===serial)$('jstatus').textContent=(data?'이전 기록 유지 · ':'')+(e.message==='conflict'?'원본 버전 충돌로 갱신을 중단했습니다.':e.message==='format'?'파일 형식 또는 브라우저 보안 기능을 확인해 주세요.':e.message==='fetch'?'기록 파일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.':'열 수 없습니다. 개인 키 파일과 HTTPS 연결을 확인해 주세요.')}
 finally{if(seq===serial){$('jfile').value='';$('jchoose').disabled=false}}
}
$('jchoose').onclick=()=>$('jfile').click();$('jfile').onchange=()=>{if($('jfile').files[0])load($('jfile').files[0])};
$('jreload').onclick=()=>load();if(window.wardrobeSnapshot)$('jreload').hidden=true;
let checking=false, remotePending=false;
async function checkLive(){
 if(offline||document.hidden||checking||!data||!tab||saving)return;
 const token=serial;
 checking=true;
 try{
  const res=await fetch('./wardrobe-records.json',{cache:'no-store',referrerPolicy:'no-referrer'});
  if(!res.ok)throw Error();
  const candidate=await res.json();
  if(token!==serial||!data)return;
  if(candidate.format!==1||!Array.isArray(candidate.versions)||candidate.versions.length!==4||!candidate.versions.every((v,i)=>Number.isSafeInteger(v)&&v>=lastV[i]))throw Error('version');
  if(lastV.join()===candidate.versions.join()){
   if(candidate.data!==lastRaw)throw Error('version');
   if($('jstatus').dataset.live==='1')$('jstatus').textContent='';
   remotePending=false;
   $('jtime').textContent=clock.split(' · 열람 확인')[0]+' · 열람 확인 '+stamp(Date.now())+' (한국 시간)';
   return;
  }
  if(saving||document.querySelector('#jgrid .je[data-editing="yes"]')){
   remotePending=true;$('jstatus').dataset.live='1';$('jstatus').textContent='새 기록이 있습니다. 편집을 저장한 후 새로고침해 주세요.';return
  }
  remotePending=false;await load(null,null,candidate);
 }catch(e){
  if(token===serial&&data){$('jstatus').dataset.live='1';$('jstatus').textContent=e.message==='version'?'기록 버전이 충돌해 기존 목록을 유지합니다.':'업데이트 확인 실패 · 기존 목록을 표시합니다.'}
 }finally{checking=false}
}
$('jgrid').addEventListener('change',e=>{const row=e.target.closest('.je');if(row)row.dataset.editing='yes'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkLive()});
window.addEventListener('online',checkLive);
if(!offline)setInterval(checkLive,60000);

if(location.hash==='#favorites')change(1);if(location.hash==='#history')change(2);
})();
