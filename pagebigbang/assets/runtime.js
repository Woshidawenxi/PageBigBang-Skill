(()=>{
'use strict';
const loader=document.currentScript,raw=new TextDecoder().decode(Uint8Array.from(atob(loader.dataset.source),c=>c.charCodeAt(0)));
const boot=()=>{
const host=document.createElement('div');host.style.cssText='all:initial;position:fixed;right:16px;top:38%;z-index:2147483647';document.body.append(host);
const ui=host.attachShadow({mode:'open'}),reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const cloud=`<svg class="mark solo" aria-hidden="true" viewBox="0 0 60 74"><g transform="translate(0 10)"><path fill="currentColor" fill-rule="evenodd" d="M3 24C0 21 2 16 6 15C5 11 9 7 13 8C15 3 22 3 25 5C30 0 38 2 41 7C47 5 53 10 52 15C59 16 60 23 55 26C49 30 40 28 36 30C33 35 37 40 43 43C46 43 50 45 51 47H10C12 44 16 43 20 43C26 39 28 35 25 30C18 29 8 30 3 24ZM7 21Q12 25 21 23Q18 28 10 25ZM23 22Q32 25 44 21Q39 27 27 26ZM42 13Q48 12 50 18Q46 15 42 15ZM29 31Q31 35 27 40Q34 36 32 31Z"/></g></svg><svg class="mark dual" aria-hidden="true" viewBox="0 0 60 74"><g transform="translate(11 0) scale(.61)"><path fill="currentColor" fill-rule="evenodd" d="M3 24C0 21 2 16 6 15C5 11 9 7 13 8C15 3 22 3 25 5C30 0 38 2 41 7C47 5 53 10 52 15C59 16 60 23 55 26C49 30 40 28 36 30C33 35 37 40 43 43C46 43 50 45 51 47H10C12 44 16 43 20 43C26 39 28 35 25 30C18 29 8 30 3 24ZM7 21Q12 25 21 23Q18 28 10 25ZM23 22Q32 25 44 21Q39 27 27 26ZM42 13Q48 12 50 18Q46 15 42 15ZM29 31Q31 35 27 40Q34 36 32 31Z"/></g><g transform="translate(3 31) scale(.86)"><path fill="currentColor" fill-rule="evenodd" d="M3 24C0 21 2 16 6 15C5 11 9 7 13 8C15 3 22 3 25 5C30 0 38 2 41 7C47 5 53 10 52 15C59 16 60 23 55 26C49 30 40 28 36 30C33 35 37 40 43 43C46 43 50 45 51 47H10C12 44 16 43 20 43C26 39 28 35 25 30C18 29 8 30 3 24ZM7 21Q12 25 21 23Q18 28 10 25ZM23 22Q32 25 44 21Q39 27 27 26ZM42 13Q48 12 50 18Q46 15 42 15ZM29 31Q31 35 27 40Q34 36 32 31Z"/></g></svg>`;
ui.innerHTML=`<style>
:host{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;color:#1d1d1f}*{box-sizing:border-box}button,textarea,label{font:inherit}button,label{cursor:pointer}button{color:inherit}button:focus-visible,label:focus-within,textarea:focus-visible{outline:3px solid #0071e3;outline-offset:3px}
#action{margin-left:auto;display:flex;gap:8px;align-items:center;min-height:46px;padding:5px 16px 5px 11px;font-size:14px;font-weight:650;letter-spacing:-.025em;background:#1d1d1f;color:#fff;border:1px solid #ffffff38;border-radius:24px;transition:background .16s,transform .16s}#action:hover{background:#333336}#action:active{transform:scale(.965)}#action.on{background:#0066cc}.tier{opacity:0;transform-origin:center;transform:translateY(-3px);transition:.22s ease}.on .tier{opacity:1;transform:none}
#box{position:absolute;right:0;top:55px;width:min(272px,calc(100vw - 32px));max-height:53vh;overflow:auto;border:1px solid #d3d3d8;border-radius:19px;padding:17px;background:#fff;color:#1d1d1f;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}#box[hidden]{display:none}.top{display:flex;justify-content:space-between;align-items:center;color:#646469;font-size:10px;font-weight:650;letter-spacing:.1em}.dots{display:flex;gap:4px}.dots i{width:15px;height:4px;border-radius:3px;background:#d8d8df}.on+#box .dots i:first-child,#box.inner .dots i{background:#0066cc}
#mode{display:block;font-size:21px;font-weight:650;letter-spacing:-.04em;margin:9px 0 3px}#info{font-weight:550;overflow-wrap:anywhere}#hint{color:#616166;font-size:12px;margin:4px 0 12px}textarea{display:block;width:100%;resize:vertical;min-height:52px;border:1px solid #dedee3;border-radius:9px;padding:8px;background:#fafafc}label{color:#0066cc;display:inline-block;padding:7px 0}small{display:block;color:#636369}footer{display:flex;gap:6px;flex-wrap:wrap;margin-top:11px;padding-top:10px;border-top:1px solid #e4e4e8}footer button{background:#f5f5f7;border:0;border-radius:14px;padding:6px 10px;font-size:12px}#save{background:#0066cc;color:white}#exit{background:transparent;color:#0066cc;padding-left:0}@media(prefers-reduced-motion:reduce){*{transition:none!important}}#knife:not([hidden]){display:block;margin:9px 0;padding:6px 12px;border:1px solid #c5cbd2;border-radius:9px;background:#fafafc;color:#174775}#knife[aria-pressed=true]{background:#0066cc;color:white}#action{--cap:#35424c;--lip:#18242f;background:linear-gradient(178deg,var(--cap),var(--lip));border:1px solid #233546;box-shadow:inset 0 1px 0 #ffffff45,inset 0 -2px 0 #0003,0 2px 0 #111b24,0 4px 8px #152b401e;text-shadow:0 1px 1px #1236}#action.on{--cap:#2484dc;--lip:#1164b6;background:linear-gradient(178deg,var(--cap),var(--lip));border-color:#125596;box-shadow:inset 0 1px 0 #ffffff55,inset 0 -2px 0 #0002,0 2px 0 #0b447e,0 4px 8px #152b401e}#action:hover{filter:brightness(1.06)}#action:active{transform:translateY(2px);box-shadow:inset 0 2px 3px #0003}#action svg{filter:drop-shadow(0 1px 0 #142e495c)}#action{--cap:#383b35;--lip:#161913;border:2px solid #191c17;border-radius:15px;box-shadow:inset 0 1px #ffffdf55,2px 4px 0 #080a06;color:#effbc4}#action.on{--cap:#c2ed59;--lip:#96c43d;color:#17200e;border:2px solid #1e2617;box-shadow:inset 0 1px #efffb2,2px 4px 0 #151d10;text-shadow:none}#action:active{box-shadow:0 1px #182115;transform:translate(1px,3px)}#save:not([hidden]){display:block;margin:9px 0 0 auto;padding:7px 16px;border:1px solid #35372c;border-bottom:3px solid #33382b;border-radius:11px;background:#f4f1dc;color:#1e241a;font-weight:700}#box{top:99px}#commentBubble,#composer{position:fixed;z-index:2}#bubble{width:32px;height:30px;border-radius:9px;background:#eff9cc;border:1px solid #343a24;box-shadow:1px 2px #262c1e;font-size:17px}#composer{width:min(260px,88vw);padding:11px;background:#fffef6;border:1px solid #545841;border-radius:12px;box-shadow:2px 4px 0 #20261b2b}#field{border:1px solid #a4ac92;border-radius:8px;background:white}#field textarea{border:0;background:transparent}#thumbs{display:flex;gap:4px;flex-wrap:wrap;padding:0 5px}#thumbs button{border:0;background:none;padding:2px}#thumbs img{width:46px;height:40px;object-fit:cover;border-radius:5px}#who{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#closeNote{margin-top:5px;border:0;background:#edf2e2;border-radius:6px}#box:has(#composer:not([hidden])){backdrop-filter:none}#action,#action.on{min-height:50px;padding:4px 15px 4px 9px;border-radius:13px;background:#23271f;color:#f1f0d9;border:1px solid #141912;box-shadow:inset 0 1px #ffffff35,0 3px #080b07;text-shadow:none;gap:7px}#action.on{background:#d9ff70;color:#20261a}#action .mark{width:32px;height:40px}#action .dual,#action.on .solo{display:none}#action.on .dual{display:block}#save{border-radius:10px}#box{border-radius:13px}#action:hover{filter:brightness(1.07)}</style><button id="action" aria-controls="box">${cloud}<span>BigBang</span></button><button id="save" hidden>保存</button><div id="box" hidden><div class="top">PAGEBIGBANG <span class="dots" aria-hidden="true"><i></i><i></i></span></div><b id="mode"></b><div id="info"></div><p id="hint"></p><button id="knife" type="button" aria-pressed="false" hidden>✂ 切一刀</button><span id="commentBubble" hidden><button id="bubble" aria-label="打开块评论" title="打开块评论"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8h8M8 12h5"/></svg></button></span><section id="composer" hidden><strong id="who"></strong><div id="field"><textarea aria-label="整卡备注" placeholder="写意见，或直接粘贴截图…"></textarea><div id="thumbs"></div></div><button id="closeNote">完成备注</button></section><small id="receipt" role="status"></small><footer><button id="packet">去粘贴修改指令</button><button id="present" title="按 Esc 恢复编辑入口">演示模式 · Esc 返回</button><button id="clean">导出无按钮 HTML</button><button id="exit">返回阅读</button></footer></div>`;
const $=s=>ui.querySelector(s),tag=e=>e?.dataset?.pbb,by=(d,id)=>d.querySelector('[data-pbb="'+id+'"]');
const grip=ui.querySelector('.top'),panel=ui.querySelector('#box');grip.style.cssText+=';cursor:grab;touch-action:none;user-select:none';grip.title='拖动面板';grip.prepend(document.createTextNode('⠿　'));let grab=null;
function movePanel(x,y){const r=panel.getBoundingClientRect();Object.assign(panel.style,{position:'fixed',right:'auto',bottom:'auto',left:Math.max(0,Math.min(x,innerWidth-r.width))+'px',top:Math.max(0,Math.min(y,innerHeight-r.height))+'px'})}
grip.onpointerdown=e=>{if(e.button)return;const r=panel.getBoundingClientRect();grab=[e.clientX-r.left,e.clientY-r.top];grip.setPointerCapture(e.pointerId);e.preventDefault()};
grip.onpointermove=e=>{if(grab)movePanel(e.clientX-grab[0],e.clientY-grab[1])};grip.onlostpointercapture=()=>{grab=null};window.addEventListener('resize',()=>{if(panel.style.position==='fixed'&&!panel.hidden){const r=panel.getBoundingClientRect();movePanel(r.left,r.top)}});
let editingNote=null,sending=false;const pending=new Set();let mode=0,cards=[],groups=[],active=null,drag,typing=null,style;const inverses=[],ops=[],notes=new Map();
for(const id of ['commentBubble','composer'])ui.append($('#'+id));
const say=s=>$('#receipt').textContent=s;
const styleText='[data-pbb-cutting] [data-pbb-active],[data-pbb-cutting] [data-pbb-active] *{cursor:crosshair!important}[data-pbb-unit]{outline:1px dashed #0066cc55!important;outline-offset:-1px;cursor:grab;touch-action:pan-x}[data-pbb-active]{outline:2px solid #0066cc!important;outline-offset:-2px}[data-pbb-target]{outline:2px dashed #0071e3!important;background:#dbeaffaa!important}[data-pbb-target]>*{opacity:.12!important}[data-pbb-edit]{cursor:text!important;outline:2px solid #0071e3!important;user-select:text!important}';
function group(parent,nodes){let seq=[];const flush=()=>{if(seq.length>1)groups.push(seq);seq=[]};for(const el of parent.children){if(nodes.includes(el))seq.push(el);else flush()}flush()}
function findCards(){cards=[];for(const selector of ['article,.card,[role=article],[data-card]','section','main>div,body>div','header,aside,nav,footer','main'])for(const el of document.querySelectorAll(selector)){if(tag(el)&&!cards.some(c=>c.contains(el)||el.contains(c)))cards.push(el)}}
function render(){document.querySelectorAll('[data-pbb-unit],[data-pbb-active]').forEach(e=>{e.removeAttribute('data-pbb-unit');e.removeAttribute('data-pbb-active')});groups=[];
 if(mode===1){for(const p of new Set(cards.map(e=>e.parentElement)))group(p,cards);for(const el of cards)el.dataset.pbbUnit=''}
 if(mode===2){for(const card of cards)for(const p of [card,...card.querySelectorAll('div,section,ol,ul,blockquote')])group(p,[...p.children].filter(e=>tag(e)&&e.matches('p,h1,h2,h3,h4,h5,h6,li,ol,ul,blockquote,pre,figure,div,section')));groups.flat().forEach(e=>e.dataset.pbbUnit='')}
 if(active&&mode)active.dataset.pbbActive='';
 again.hidden=!!mode||!last;feedback.hidden=!!mode;$('#save').hidden=!mode;if(!mode||editingNote!==active)editingNote=null;positionNote();$('#knife').hidden=mode!==2;$('#knife').disabled=mode!==2||!cards.some(c=>boundaries(c).length);$('#box').hidden=!mode;$('#box').classList.toggle('inner',mode===2);$('#action').setAttribute('aria-expanded',String(!!mode));$('#hint').textContent=mode===2?'直接拖动任一卡片内的组件，双击文字可改字。':'拖动卡片调整顺序，再炸一层可编辑全页内容。';$('#action').classList.toggle('on',!!mode);$('#action span').textContent=['BigBang','再炸一层','返回整卡'][mode];$('#mode').textContent=['','整卡编辑','块内编辑'][mode];$('#info').textContent=active?(active.querySelector('h1,h2,h3')?.textContent||active.textContent).trim().slice(0,40):(mode===2?'所有卡片均可编辑':'整页卡片均可排序');$('textarea').value=notes.get(tag(active))?.comment||'';$('textarea').disabled=!active; say(active?'已附 '+(notes.get(tag(active))?.images.length||0)+' 张截图':'');}
let waves=[];
function reveal(m){
 for(const a of waves)a.cancel();waves=[];if(!m||reduced())return;
 const opts={duration:190,easing:'cubic-bezier(.2,.8,.2,1)'};
 waves.push($('#box').animate([{opacity:.6,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],opts));
 const nodes=m===1?cards:groups.flat();
 nodes.filter(e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).slice(0,15).forEach((e,i)=>{
   waves.push(e.animate([{boxShadow:'inset 0 0 0 0 transparent'},{boxShadow:'inset 0 0 0 2px #0071e399',offset:.56},{boxShadow:getComputedStyle(e).boxShadow}],{duration:330,delay:Math.min(i,6)*24,easing:'ease-out'}))
 })
}
function setMode(m){disarm();typing?.blur();if(drag)finish(false);mode=m;if(m&&!style){style=document.createElement('style');style.textContent=styleText;document.head.append(style);findCards()}if(!m){style?.remove();style=null;active=null}render();reveal(m)}
$('#action').onclick=()=>{setMode(mode===2?1:mode+1)};$('#exit').onclick=()=>setMode(0);
function note(id){if(!notes.has(id))notes.set(id,{id,comment:'',images:[]});return notes.get(id)}
$('textarea').oninput=e=>{if(active)note(tag(active)).comment=e.target.value};
function positionNote(){const icon=$('#commentBubble'),box=$('#composer'),rect=active?.getBoundingClientRect();icon.hidden=!mode||!rect||rect.bottom<0||rect.top>=innerHeight;box.hidden=icon.hidden||!editingNote;if(icon.hidden)return;
 const x=Math.max(4,Math.min(innerWidth-39,rect.right-37)),y=Math.max(4,Math.min(innerHeight-35,rect.top+5));Object.assign(icon.style,{left:x+'px',top:y+'px'});Object.assign(box.style,{left:Math.max(4,Math.min(innerWidth-266,x-228))+'px',top:Math.max(2,Math.min(innerHeight-180,y+34))+'px'})}
function thumbs(){const wrap=$('#thumbs');wrap.replaceChildren();const n=notes.get(tag(active));(n?.images||[]).forEach((src,i)=>{const btn=document.createElement('button'),im=new Image();btn.title='移除截图';im.src=src.preview||src;btn.append(im);btn.onclick=()=>{n.images.splice(i,1);thumbs()};wrap.append(btn)})}
$('#bubble').onclick=()=>{editingNote=active;$('#who').textContent=$('#info').textContent;thumbs();positionNote();$('textarea').focus()};$('#closeNote').onclick=async()=>{const n=notes.get(tag(active));try{await Promise.all([...pending]);await diskImages(n||notes.get(tag(active)));editingNote=null;positionNote();say('备注已完成')}catch(e){say(e.message);$('#who').textContent=e.message}};window.addEventListener('scroll',positionNote,true);window.addEventListener('resize',positionNote);
async function diskImages(n){
 if(!n)return;
 for(const img of [...n.images]){
  if(typeof img!=='string'||!img.startsWith('data:'))continue;
  if(!loader.dataset.port)throw Error('未连接截图保存服务，请用本机脚本重新打开页面');
  const res=await fetch('http://127.0.0.1:'+loader.dataset.port+'/images',{method:'POST',headers:{'Content-Type':'application/json','X-PBB-Key':loader.dataset.key},body:JSON.stringify({image:img})});
  const data=await res.json();if(!res.ok||!data.path)throw Error(data.error||'截图保存失败');
  const thumb=new Image();thumb.src=img;await thumb.decode();const c=document.createElement('canvas'),scale=Math.min(1,128/thumb.width,128/thumb.height);c.width=Math.max(1,Math.round(scale*thumb.width));c.height=Math.max(1,Math.round(scale*thumb.height));c.getContext('2d').drawImage(thumb,0,0,c.width,c.height);
  const i=n.images.indexOf(img);if(i>=0)n.images[i]={path:data.path,preview:c.toDataURL('image/webp',.65)}
 }
}
async function flushImages(){for(const n of notes.values())await diskImages(n)}
async function attach(fs){const n=note(tag(active));for(const f of fs)if(['image/jpeg','image/png','image/webp'].includes(f.type))n.images.push(await new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(f)}));thumbs()}
$('textarea').onpaste=e=>{const fs=[...e.clipboardData.files];if(fs.length){e.preventDefault();const job=attach(fs);pending.add(job);job.then(()=>pending.delete(job),()=>{pending.delete(job);say('截图读取失败')})}};
let cutting=false,line=null;
const sectionPart='h1,h2,h3,h4,h5,h6,p,blockquote,pre,table,ul,ol,figure,div,section,article,aside,hr,img,details,dl';
function boundaries(card=active){
 if(!card)return [];
 const result=[];
 function scan(parent){
  const kids=[...parent.children].filter(c=>tag(c)&&c.matches(sectionPart)&&c.getBoundingClientRect().height);
  for(let i=1;i<kids.length;i++){
   const prev=kids[i-1].getBoundingClientRect(),cur=kids[i].getBoundingClientRect();
   if(cur.top>=prev.bottom-2)result.push({node:kids[i],y:(prev.bottom+cur.top)/2})
  }
  for(const c of kids)if(c.matches('div,section,article,aside'))scan(c)
 }
 scan(card);return result
}
function disarm(){cutting=false;line?.remove();line=null;$('#knife').setAttribute('aria-pressed','false');document.documentElement.removeAttribute('data-pbb-cutting')}
function preview(e){
 if(!cutting)return null;
 const card=cards.find(c=>c.contains(e.target));if(e.composedPath().includes(host)||!card){line.hidden=true;return null}
 const opts=boundaries(card).sort((a,b)=>Math.abs(e.clientY-a.y)-Math.abs(e.clientY-b.y));if(!opts.length){line.hidden=true;return null}
 const b=opts[0],r=card.getBoundingClientRect();line.hidden=false;Object.assign(line.style,{top:b.y+'px',left:r.left+'px',width:r.width+'px'});return b.node
}
$('#knife').onclick=()=>{if(cutting){disarm();say('已取消切分');return}if(mode!==2)return;
 cutting=true;$('#knife').setAttribute('aria-pressed','true');document.documentElement.dataset.pbbCutting='';line=document.createElement('div');line.hidden=true;line.setAttribute('aria-hidden','true');line.dataset.pbbCutline='';line.style.cssText='position:fixed;height:3px;background:#0066cc;pointer-events:none;z-index:2147483646;box-shadow:0 0 0 2px #ffffffbb';const flag=document.createElement('span');flag.textContent='✂ 点击切开';flag.style.cssText='position:absolute;right:8px;bottom:4px;background:#0066cc;color:white;border-radius:12px;padding:2px 9px;font:12px/1.6 system-ui';line.append(flag);document.body.append(line);say('移到内容之间，点击蓝线切开。Esc 取消。')
};
function splitCard(el,boundary,keys,pairs){
 if(!el||!boundary||el===boundary||!el.contains(boundary))throw Error('切分位置与原文不一致');
 let first=boundary,lower=null,i=0;
 for(;;){
  const parent=first.parentElement,copy=parent.cloneNode(false);copy.removeAttribute('id');
  for(const a of [...copy.attributes])if(a.name.startsWith('data-pbb')||a.name.startsWith('on'))copy.removeAttribute(a.name);
  pairs?.push([parent,copy]);copy.dataset.pbb=keys[i++];if(lower)copy.append(lower);
  let n=lower?first.nextSibling:first;while(n){const next=n.nextSibling;copy.append(n);n=next}
  if(parent===el){copy.setAttribute('data-card','');el.after(copy);return copy}
  first=parent;lower=copy
 }
}
function commitCut(node){
 active=cards.find(c=>c.contains(node));
 const id=tag(active),anchor=tag(node),keys=[];for(let p=node.parentElement;;p=p.parentElement){keys.push('cut-'+crypto.getRandomValues(new Uint32Array(2)).join('-'));if(p===active)break}
 const original=active,pairs=[],tail=splitCard(active,node,keys,pairs);
 inverses.push(()=>{
  const extra=notes.get(tag(tail));if(extra){const keep=note(id);keep.comment=[keep.comment,extra.comment].filter(Boolean).join('\n');keep.images.push(...extra.images);notes.delete(tag(tail))}
  for(const [head,copy] of pairs){while(copy.firstChild)head.append(copy.firstChild);copy.remove()}
  active=original
 });ops.push({type:'split',id,anchor,keys,newId:tag(tail)});disarm();setMode(1);findCards();active=tail;render();say('已切为两块。原备注留在上块，下块可单独拖动或批注。Ctrl+Z / ⌘Z 可撤销。')
}
document.addEventListener('keydown',e=>{
 if(!mode||sending||drag||typing||pending.size||!inverses.length||e.defaultPrevented||e.isComposing||e.altKey||e.shiftKey||!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=='z')return;
 if(e.composedPath().some(n=>n.isContentEditable||n.matches?.('input,textarea,select')))return;
 e.preventDefault();disarm();const undo=inverses.pop();undo();ops.pop();findCards();render();say('已撤销上一步')
},true);
document.addEventListener('pointermove',e=>{if(cutting)preview(e)},true);
document.addEventListener('keydown',e=>{if(cutting&&e.key==='Escape'){disarm();say('已取消切分')}},true);
window.addEventListener('scroll',()=>{if(line)line.hidden=true},true);
const outside=e=>!mode||e.composedPath().includes(host);
document.addEventListener('click',e=>{if(!outside(e)&&!typing){e.preventDefault();e.stopImmediatePropagation();if(cutting){const n=preview(e);if(n)commitCut(n)}}},true);
document.addEventListener('dragstart',e=>{if(!outside(e))e.preventDefault()},true);
document.addEventListener('pointerdown',e=>{if(cutting||outside(e)||e.button||typing?.contains(e.target))return;
 const c=cards.find(c=>c.contains(e.target));if(!c)return;if(active!==c){active=c;render()}
 const el=e.target.closest('[data-pbb-unit]'),g=groups.find(a=>a.includes(el));if(!g)return;
 drag={el,g,pid:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,start:[...el.parentElement.children].indexOf(el),next:el.nextSibling,anim:new Map()};},true);
function animatePeers(d,fn){const peers=d.g.filter(p=>p!==d.el),tops=peers.map(p=>p.getBoundingClientRect().top);for(const a of d.anim.values())a.cancel();d.anim.clear();fn();if(!reduced())peers.forEach((p,i)=>{const delta=tops[i]-p.getBoundingClientRect().top;if(Math.abs(delta)>1)d.anim.set(p,p.animate([{translate:'0 '+delta+'px'},{translate:'0 0'}],{duration:280,easing:'cubic-bezier(.18,.8,.2,1)'}))})}
function lift(d){const r=d.el.getBoundingClientRect();d.dx=d.sx-r.left;d.dy=d.sy-r.top;d.w=r.width;d.h=r.height;d.ghost=d.el.cloneNode(true);for(const el of [d.ghost,...d.ghost.querySelectorAll('*')]){for(const a of [...el.attributes])if(a.name==='id'||a.name.startsWith('data-pbb')||a.name.startsWith('on'))el.removeAttribute(a.name)}
 Object.assign(d.ghost.style,{position:'fixed',left:'0',top:'0',margin:'0',boxSizing:'border-box',width:r.width+'px',height:r.height+'px',pointerEvents:'none',overflow:'hidden',zIndex:'2147483646',transformOrigin:d.dx+'px '+d.dy+'px',boxShadow:'0 20px 56px #14293640,0 2px 9px #17344129',borderRadius:'12px',backgroundColor:getComputedStyle(d.el).backgroundColor==='rgba(0, 0, 0, 0)'?'#fff':getComputedStyle(d.el).backgroundColor});
 d.ghost.setAttribute('aria-hidden','true');d.ghost.inert=true;document.body.append(d.ghost);document.documentElement.setPointerCapture(d.pid);getSelection()?.removeAllRanges();d.el.dataset.pbbTarget='';if(!reduced())d.ghost.animate([{scale:'1'},{scale:'.96'}],{duration:145,easing:'ease-out',fill:'forwards'});tick()}
function tick(){const d=drag;if(!d?.ghost)return;const {x,y,el}=d,r=el.getBoundingClientRect();d.ghost.style.transform='translate3d('+(x-d.dx)+'px,'+(y-d.dy)+'px,0)';
 const dir=y>r.bottom?1:y<r.top?-1:0,seq=[...el.parentElement.children].filter(e=>d.g.includes(e));let dest=el;
 for(let i=seq.indexOf(el)+dir;dir&&seq[i];i+=dir){const p=seq[i],b=p.getBoundingClientRect(),shift=parseFloat((getComputedStyle(p).translate||'').split(' ')[1])||0;if(dir>0?y<b.top-shift+Math.min(32,b.height/2):y>b.bottom-shift-Math.min(32,b.height/2))break;dest=p}
 if(dest!==el)animatePeers(d,()=>dir>0?dest.after(el):dest.before(el));
 if(y<44||y>innerHeight-44)window.scrollBy(0,y<44?-10:10);d.raf=requestAnimationFrame(tick)}
document.addEventListener('pointermove',e=>{const d=drag;if(!d||e.pointerId!==d.pid)return;d.x=e.clientX;d.y=e.clientY;if(!d.ghost&&Math.hypot(d.x-d.sx,d.y-d.sy)>=6)lift(d);if(d.ghost)e.preventDefault()},{capture:true,passive:false});
function finish(commit){const d=drag;if(!d)return;drag=null;if(!d.ghost)return;cancelAnimationFrame(d.raf);const el=d.el;
 if(!commit)el.parentNode.insertBefore(el,d.next);else if([...el.parentElement.children].indexOf(el)!==d.start){const seq=[...el.parentElement.children].filter(p=>d.g.includes(p));const next=d.next;inverses.push(()=>el.parentNode.insertBefore(el,next));ops.push({type:'order',id:tag(el),sequence:seq.map(tag)})}
 const r=el.getBoundingClientRect();delete el.dataset.pbbTarget;const ghost=d.ghost;if(reduced())ghost.remove();else{const a=ghost.animate([{transform:ghost.style.transform,scale:'.96'},{transform:'translate3d('+r.left+'px,'+r.top+'px,0)',scale:'1'}],{duration:190,easing:'cubic-bezier(.18,.82,.22,1)',fill:'forwards'});a.finished.then(()=>ghost.remove(),()=>ghost.remove())}}
document.addEventListener('pointerup',()=>finish(true),true);document.addEventListener('pointercancel',()=>finish(false),true);document.addEventListener('lostpointercapture',()=>finish(false),true);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drag)finish(false)},true);
document.addEventListener('dblclick',e=>{if(cutting||outside(e)||typing)return;const c=cards.find(c=>c.contains(e.target));if(!c)return;const n=document.caretRangeFromPoint?.(e.clientX,e.clientY)?.startContainer||document.caretPositionFromPoint?.(e.clientX,e.clientY)?.offsetNode;
 if(n?.nodeType!==3||!tag(n.parentElement)||!c.contains(n))return;e.preventDefault();const par=n.parentElement,id=tag(par),idx=[...par.childNodes].indexOf(n),before=n.data,span=document.createElement('span');typing=span;span.dataset.pbbEdit='';span.contentEditable='plaintext-only';span.textContent=before;n.replaceWith(span);span.focus();let cancel=false;const range=document.createRange();range.selectNodeContents(span);getSelection().removeAllRanges();getSelection().addRange(range);
 span.onkeydown=k=>{if(!k.isComposing&&['Escape','Enter'].includes(k.key)){k.preventDefault();cancel=k.key==='Escape';span.blur()}};span.onblur=()=>{const v=span.textContent;if(!cancel&&before!==v){inverses.push(()=>{n.data=before});ops.push({type:'text',id,idx,before,value:v});n.data=v}span.replaceWith(n);typing=null}},true);
function apply(d,op){
 const el=by(d,op.id);if(!el)throw Error('块结构已变化，未保存');
 if(op.type==='split')splitCard(el,by(d,op.anchor),op.keys);
 else if(op.type==='text'){const n=el.childNodes[op.idx];if(n?.nodeType!==3||n.data!==op.before)throw Error('文字来源已变化，未保存');n.data=op.value}
 else if(op.type==='model'){
  const tpl=document.createElement('template');tpl.innerHTML=op.value.trim();const node=tpl.content.firstElementChild;
  if(tpl.content.children.length!==1||node?.tagName!==el.tagName||tag(node)!==tag(el))throw Error('返回块不匹配');
  for(const child of [node,...node.querySelectorAll('*')]){
   if(!child.matches('article,section,div,aside,header,footer,main,nav,p,span,h1,h2,h3,h4,h5,h6,ul,ol,li,dl,dt,dd,table,caption,thead,tbody,tfoot,tr,th,td,b,strong,i,em,s,u,sub,sup,code,pre,blockquote,figure,figcaption,a,img,br,hr,details,summary,small,mark,time'))throw Error('返回块含不支持的元素');
   for(const a of [...child.attributes])if(!/^(id|class|title|lang|dir|alt|colspan|rowspan|open|role|start|data-[\w-]+|aria-[\w-]+)$/i.test(a.name)&&!(['href','src'].includes(a.name)&&/^(https?:|#|\/[^/]|\.\.?\/|data:image\/(png|jpeg|webp);base64,)/i.test(a.value)))child.removeAttribute(a.name)
  }el.replaceWith(node)
 }else{const seq=op.sequence.map(id=>by(d,id));if(seq.some(n=>!n||n.parentElement!==el.parentElement))throw Error('块结构已变化，未保存');const mark=d.createComment('');[...el.parentElement.children].find(n=>seq.includes(n)).before(mark);for(const n of seq)mark.before(n);mark.remove()}
}
function replay(){const d=new DOMParser().parseFromString(raw,'text/html');for(const op of ops)apply(d,op);return d}
function packet(d){const orig=new DOMParser().parseFromString(raw,'text/html');return {instruction:'按每块的修改要求与截图调整当前源码。手动改字和排序已生效。',operations:ops,blocks:[...notes.values()].filter(n=>n.comment.trim()||n.images.length).map(n=>{const el=by(d,n.id);return {...n,images:n.images.map(im=>im.path||im),source:el.outerHTML,location:{file:location.pathname,blockId:n.id,selector:'[data-pbb="'+n.id+'"]',originalOffset:/^\d+$/.test(n.id)?Number(n.id):null,originalSource:by(orig,n.id)?.outerHTML||null}}})}}
const hash=Array.from(raw).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
const storeKey='pbb-v2:'+location.pathname+location.search+':'+raw.length+':'+hash;
let last=null,lastAt=-1;
const feedback=document.createElement('small');feedback.setAttribute('role','status');feedback.style.cssText='display:block;max-width:240px;background:white;color:#263020;border-radius:6px';ui.append(feedback);
const alertUser=x=>{feedback.textContent=x;say(x)};
const state=()=>JSON.stringify({ops,notes:[...notes],last,lastAt});
const draft=()=>{const r=packet(replay());return !r.blocks.length&&last&&lastAt===ops.length?last:r};
async function copy(){try{typing?.blur();if(pending.size)await Promise.all([...pending]);await flushImages();const packet=structuredClone(draft());for(const b of packet.blocks){await diskImages(b);b.images=b.images.map(im=>im.path||im)}const text=JSON.stringify(packet,(k,v)=>typeof v==='string'?v.replace(/data:image\/[\w.+-]+;base64,[A-Za-z0-9+/=]+/gi,'[embedded image omitted]'):v,2);
 try{await navigator.clipboard.writeText(text)}catch{const t=document.createElement('textarea');ui.append(t);t.value=text;t.select();const ok=document.execCommand('copy');if(!ok){alertUser('请选择文本并手动复制');return}t.remove()}
 alertUser('已复制，去对话框粘贴即可')
 }catch(e){alertUser(e.message)}}
$('#packet').onclick=copy;
const again=$('#packet').cloneNode(true);again.removeAttribute('id');again.hidden=true;again.onclick=copy;ui.append(again);
function readBack(message){setMode(0);again.hidden=false;alertUser(message)}
// Present on this tab only. Export from source plus edits, never from the editor DOM.
let presenting=false;
$('#present').onclick=()=>{if(sending)return;setMode(0);presenting=true;host.style.setProperty('display','none','important')};
document.addEventListener('keydown',e=>{if(presenting&&e.key==='Escape'){presenting=false;host.style.removeProperty('display');e.stopImmediatePropagation();e.preventDefault();$('#action').focus()}},true);
$('#clean').onclick=()=>{
 if(sending)return;
 try{
  typing?.blur();
  const d=replay();
  d.querySelectorAll('[data-pbb]').forEach(el=>el.removeAttribute('data-pbb'));
  const content=Array.from(d.childNodes,n=>n.nodeType===1?n.outerHTML:new XMLSerializer().serializeToString(n)).join('\n');
  const url=URL.createObjectURL(new Blob([content],{type:'text/html;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=(location.pathname.split('/').pop()||'report').replace(/\.html?$/i,'')+'.final.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
  say('已生成定稿副本；相对路径资源请随文件一起交付。');
 }catch(e){alertUser(e.message)}
};
$('#save').onclick=async()=>{
 if(sending)return;sending=true;$('#save').disabled=true;$('#action').disabled=true;
 try{typing?.blur();await Promise.all([...pending]);await flushImages();const req=packet(replay());
 if(req.blocks.length||!last||ops.length!==lastAt){last=JSON.parse(JSON.stringify(req));lastAt=ops.length}
 localStorage.setItem(storeKey,state());readBack('已保存在此浏览器');
 if(!req.blocks.length)return;
 if(!loader.dataset.port||loader.dataset.imagesOnly){alertUser('备注已保存，可复制后交给 Agent');return}
 alertUser('正在向 Agent 提交整批备注…');
 const res=await fetch('http://127.0.0.1:'+loader.dataset.port+'/review',{method:'POST',headers:{'Content-Type':'application/json','X-PBB-Key':loader.dataset.key},body:JSON.stringify(req)});
 const data=await res.json();if(!res.ok)throw Error(data.error||'Agent 请求失败');
 const ids=new Set(req.blocks.map(b=>b.id)),d=replay();
 if(!Array.isArray(data.edits)||data.edits.length!==ids.size)throw Error('返回块不完整');
 const edits=data.edits.map(e=>{if(!ids.delete(e.id))throw Error('返回块不匹配');const op={type:'model',id:e.id,value:e.replacement};apply(d,op);return op});
 localStorage.setItem(storeKey,JSON.stringify({ops:[...ops,...edits],notes:[],last,lastAt:ops.length+edits.length}));
 for(const op of edits){apply(document,op);ops.push(op)}notes.clear();inverses.length=0;lastAt=ops.length;alertUser('Agent 修改已保存')
 }catch(e){alertUser(e.message)}finally{sending=false;$('#save').disabled=false;$('#action').disabled=false}
};
render();
try{const v=JSON.parse(localStorage.getItem(storeKey));if(v){const d=new DOMParser().parseFromString(raw,'text/html');for(const op of v.ops)apply(d,op);for(const op of v.ops){apply(document,op);ops.push(op)}for(const [id,n] of v.notes)notes.set(id,n);last=v.last;lastAt=v.lastAt;again.hidden=false}}catch(e){alertUser(e.message)}
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
