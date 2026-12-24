(()=>{
'use strict';
const $=id=>document.getElementById(id), page=document.querySelector('main'),dock=$('outfit-dock');
const catalog=new Map([...document.querySelectorAll('article.item')].map(a=>[a.dataset.id,a]));
for(const [a,b] of [['W0046','W0045'],['W0136','W0135']])catalog.set(a,catalog.get(b));
const style=document.createElement('style');
style.textContent=`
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
<div class="jtop"><h2 id="jtitle"></h2><div id="jactions" hidden><button class="jbtn" id="jreload">새로고침</button> <button class="jbtn" id="jlock">잠그기</button></div></div>
<div id="jlocked"><b>내 기록 열기</b><p>개인 키 파일을 선택해 두 탭을 함께 열 수 있습니다.<br>키는 이 페이지에서만 사용하며 서버에 보내지 않습니다.</p>
<input type="file" id="jfile" hidden><button id="jchoose" class="jbtn jgo">개인 키 파일 선택</button></div>
<p id="jstatus" role="status"></p>
<div id="jresults" hidden><div class="jtools"><input class="control" id="jsearch" type="search" placeholder="W번호, 품목명, 날짜, 코디 검색" aria-label="저장한 코디 검색"><select id="jfilter" class="control" aria-label="기록 분류"></select></div>
<div class="jline"><p id="jcount" aria-live="polite"></p><span class="jmeta" id="jtime"></span></div>
<div id="jgrid"></div><button id="jmore" class="jbtn" hidden>더 보기</button></div></section>`);
const tabs=[...$('record-nav').children],el=(tag,cls,msg)=>{const a=document.createElement(tag);a.className=cls;a.textContent=msg;return a};
let tab=0,key=null,data=null,clock='',limit=12,serial=0;
const filters=[[],['전체 선호','최선호 · 매우 만족','선호 · 만족','캐주얼 선호'],['최종 기록','실착 확인','일부 실착','확정 · 실착 미확인','변경 전','외부앱 · 실착 미확인']];
function change(i){
 if(i===tab)return;
 tab=i; tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 page.hidden=!!i;document.body.classList.toggle('jmode',!!i);$('journal').hidden=!i;
 $('jtitle').textContent=tabs[i].textContent;$('jsearch').value='';$('jfilter').replaceChildren(...filters[i].map((s,j)=>new Option(s,String(j))));
 limit=12;if(i&&data)render();
}
tabs.forEach((b,i)=>b.onclick=()=>change(i));
function locked(){
 ++serial;key=data=null;clock='';$('jgrid').replaceChildren();$('jsearch').value='';$('jcount').textContent=$('jtime').textContent=$('jstatus').textContent='';
 $('jlocked').hidden=false;$('jresults').hidden=$('jactions').hidden=true;$('jchoose').disabled=false;$('jfile').value='';
}
$('jlock').onclick=locked;
window.addEventListener('pagehide',locked);
function render(){
 if(!tab||!data)return;
 const f=+$('jfilter').value;
 let entries=tab===1?data.favorites:f===5?data.external:data.history;
 const query=$('jsearch').value.toLowerCase().trim().split(/\s+/);
 entries=entries.filter(r=>{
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
  grid.append(card);
 }
 $('jmore').hidden=limit>=entries.length;
}
$('jmore').onclick=()=>{limit+=12;render()};$('jfilter').onchange=$('jsearch').oninput=()=>{limit=12;render()};
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
async function load(file){
 const seq=++serial;$('jstatus').textContent='기록 확인 중…';$('jchoose').disabled=true;
 try{
  const raw=window.wardrobeSnapshot||await (async()=>{const res=await fetch('./wardrobe-records.json',{cache:'no-store',referrerPolicy:'no-referrer'});if(!res.ok)throw Error('fetch');return res.json()})();
  if(!crypto.subtle||raw.format!==1)throw Error('format');
  let k=key;
  if(file){
   if(file.size>12000)throw Error('file');
   const pem=(await file.text()).replace(/-----[^-]+-----|\s+/g,'');
   k=await crypto.subtle.importKey('pkcs8',bytes(pem),{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);
  }
  const aes=await crypto.subtle.importKey('raw',await crypto.subtle.decrypt({name:'RSA-OAEP'},k,bytes(raw.wrapped)),'AES-GCM',false,['decrypt']);
  const decrypted=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(raw.iv),additionalData:new TextEncoder().encode(raw.versions.join(','))},aes,bytes(raw.data));
  const next=JSON.parse(new TextDecoder().decode(decrypted));
  if(!['favorites','history','external'].every(s=>Array.isArray(next[s])&&next[s].every(x=>Array.isArray(x.items))))throw Error('data');
  if(seq!==serial)return;
  key=k;data=next;clock=(window.wardrobeSnapshot?'저장본 ':'동기화 ')+new Date(raw.updated).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
  $('jlocked').hidden=true;$('jresults').hidden=$('jactions').hidden=false;$('jstatus').textContent='';render();
 }catch(e){if(seq===serial)$('jstatus').textContent=data?'갱신하지 못해 이전 기록을 표시합니다.':e.message==='fetch'?'기록 파일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.':'열 수 없습니다. 개인 키 파일과 HTTPS 연결을 확인해 주세요.'}
 finally{if(seq===serial){$('jfile').value='';$('jchoose').disabled=false}}
}
$('jchoose').onclick=()=>$('jfile').click();$('jfile').onchange=()=>{if($('jfile').files[0])load($('jfile').files[0])};
$('jreload').onclick=()=>load();if(window.wardrobeSnapshot)$('jreload').hidden=true;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&key&&tab&&!window.wardrobeSnapshot)load()});
if(location.hash==='#favorites')change(1);if(location.hash==='#history')change(2);
})();
