'use strict';
// No network requests. All media paths are relative, including under file://.
const $=s=>document.querySelector(s);
const {catalog,groups}=JSON.parse($('#catalog').textContent);
const wrap=(tag,cls='',content,attr={})=>{
 const el=document.createElement(tag);
 if(cls)el.className=cls;
 if(content!==undefined)el.textContent=content;
 for(const [k,v] of Object.entries(attr))el.setAttribute(k,v);
 return el;
};
const a=(url,name)=>wrap('a','',name,{href:url,...(/^https:/.test(url)?{target:'_blank',rel:'noreferrer noopener'}:{})});
const click=(s,fn)=>{const b=wrap('button','',s,{type:'button'});b.onclick=fn;return b};
const has=(e,f)=>e.media.includes(f);
const files=e=>'cases/'+e.id+'/';
const activeId=()=>catalog.find(x=>x.id===location.hash.slice(1))?.id||'A01';
const side=$('#side'), finder=$('#find'), menu=$('#show-index'), main=$('#work');
function showMenu(open){
 const wasOpen=side.classList.contains('show');
 side.classList.toggle('show',open);
 document.body.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 main.inert=open;
 if(open)finder.focus();else if(wasOpen&&matchMedia('(max-width:850px)').matches)menu.focus({preventScroll:true});
}
menu.onclick=()=>showMenu(true);$('#close-index').onclick=()=>showMenu(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('show'))showMenu(false)});
matchMedia('(max-width:850px)').addEventListener('change',()=>showMenu(false));
function index(scroll){
 const nav=$('#toc'),q=finder.value.trim().toLowerCase();nav.replaceChildren();let count=0;
 for(const [group,label] of Object.entries(groups)){
  const rows=catalog.filter(x=>x.id[0]===group&&[x.id,x.name,x.method,x.before,x.after,x.caption,x.notes,label].join(' ').toLowerCase().includes(q));
  if(!rows.length)continue;
  nav.append(wrap('h2','',label));count+=rows.length;
  for(const x of rows){
   const el=a('#'+x.id,x.name);el.prepend(wrap('span','',x.id));el.onclick=()=>{showMenu(false);window.scrollTo(0,0)};
   if(x.id===activeId())el.setAttribute('aria-current','page');nav.append(el);
  }
 }
 if(!count)nav.append(wrap('p','helper','다른 번호나 단어를 입력해 보세요.'));
 $('#quantity').textContent=count+'편';
 const current=nav.querySelector('[aria-current]');
 if(scroll&&current){
  const top=current.getBoundingClientRect().top-nav.getBoundingClientRect().top;
  if(top<0||top+current.clientHeight>nav.clientHeight)nav.scrollTop+=top-(current.previousElementSibling?.tagName==='H2'?51:20);
 }
}
finder.oninput=()=>index(false);
finder.onkeydown=e=>{if(e.key==='Enter')$('#toc a')?.click()};
function mark(order,name,cls='label'){
 const p=wrap('div',cls);p.classList.add('mark-'+order.toLowerCase());p.append(wrap('b','',order),name);return p;
}
function sound(e,out){
 const dir=files(e),section=wrap('section','audio');
 const row=wrap('div','sounds');let audios=[],lastPlayed=1;
 function player(file,title){
   const audio=wrap('audio','',undefined,{controls:'',preload:'metadata',src:dir+file,'aria-label':title});
   audio.volume=.67;
   audio.onplay=()=>audios.filter(t=>t!==audio).forEach(t=>t.pause());
   audios.push(audio);return audio;
 }
 for(let i=0;i<2;i++){
  const key=i?'after':'before',name=e[key],slot=wrap('div');
  slot.append(mark(i?'B':'A',name),player(key+'.wav',name));
  const links=wrap('div','actions');links.append(a(dir+key+'.wav','WAV'),a(dir+key+'.mp3','MP3'));slot.append(links);row.append(slot);
 }
 section.append(wrap('p','helper','처음에는 작게 들어 보세요. 다른 소리를 재생하면 앞의 소리는 멈춥니다.'),row);
 const controls=wrap('div','track');
 const live=wrap('span','helper','',{role:'status'});
 async function swap(){
   const second=lastPlayed===1;
   const prev=audios[second?1:0],next=audios[second?0:1];
   const pos=prev.ended?0:prev.currentTime;
   prev.pause();next.volume=prev.volume;
   if(next.readyState===0){next.onloadedmetadata=()=>{next.currentTime=Math.min(next.duration||pos,pos)}}
   else next.currentTime=Math.min(next.duration||pos,pos);
   try{await next.play();live.textContent=(second?'A':'B')+' 재생 중'}
   catch{live.textContent='위쪽 재생 버튼을 사용해 주세요.'}
 }
 controls.append(click('같은 시점으로 바꿔 듣기',swap),live);
 for(const [i,s] of audios.entries()){
    s.addEventListener('play',()=>{lastPlayed=i;live.textContent=(i?'B':'A')+' 재생 중'});
    s.addEventListener('pause',()=>{if(audios.every(x=>x.paused))live.textContent='일시 정지'});
 }
 section.append(controls);
 if(has(e,'loop.wav')){
   const wrapLoop=wrap('div','loop'),loop=player('loop.wav','8.25초 파도 반복용 원본');loop.loop=true;
   wrapLoop.append(wrap('p','helper','8.25초 반복용 파일 · 위 비교본의 1.7초 지점이 이 파일의 끝과 시작입니다.'),loop);section.append(wrapLoop);
 }
 out.append(section);
}
function visual(e,out){
 const dir=files(e),mode=wrap('div','controls'),buttons=wrap('div'),stage=wrap('section');
 stage.setAttribute('aria-label','앞뒤 결과');
 const stills=['before','after'],film=has(e,'compare.mp4'),gif=has(e,'compare.gif'),isRadio=e.id==='D01';
 const opts=[['pair','나란히'],['slider','비교선'],['before','A'],['after','B']];
 if(film||gif)opts.push(['film',film?'영상':'움직임']);
 const overlays=[];
 const overlay=()=>{const n=wrap('div','overlay','저녁 항로',{'aria-hidden':'true'});n.append(wrap('span','','계속하기'),wrap('span','','새로 시작'),wrap('span','','설정'));overlays.push(n);return n};
 const check=wrap('input','','',{type:'checkbox'});
 check.checked=isRadio;
 check.onchange=()=>overlays.forEach(n=>n.hidden=!check.checked);
 const pic=(f,label)=>wrap('img','',undefined,{src:dir+f,alt:label});
 const fig=k=>{
   const f=wrap('figure'),frame=wrap('div','frame'),p=mark(k==='after'?'B':'A',e[k]);
   const l=a(dir+k+'.png','');l.append(pic(k+'.png',e[k]));frame.append(l);
   if(isRadio)frame.append(overlay());f.append(p,frame);return f;
 };
 const links=wrap('div','actions');
 const pathmap={'before.png':'A 그림','after.png':'B 그림','before.glb':'A 모델 GLB','after.glb':'B 모델 GLB','before.obj':'A 모델 OBJ','after.obj':'B 모델 OBJ','compare.mp4':'MP4','compare.gif':'GIF','metrics.json':'측정값 JSON'};
 for(const [f,v] of Object.entries(pathmap))if(has(e,f))links.append(a(dir+f,v));
 for(const [f,v] of e.extras)links.append(a(dir+f,v));
 function draw(kind){
   for(const btn of buttons.children)btn.setAttribute('aria-pressed',String(btn.dataset.mode===kind));
   stage.replaceChildren();overlays.length=0;
   stage.className=e.id[0]==='B'&&e.id!=='B08'?'crispy':'';
   if(kind==='pair'){
     const p=wrap('div','duo');p.append(...stills.map(fig));stage.append(p);
   }else if(kind==='slider'){
     const p=wrap('div','compare');
     p.style.setProperty('--reveal','50%');
     const cover=wrap('div','layer');cover.append(pic('before.png',e.before));
     const line=wrap('div','divider');
     const slider=wrap('input','',undefined,{type:'range',min:'0',max:'100',value:'50','aria-label':'왼쪽 A의 표시 비율'});
     slider.oninput=()=>p.style.setProperty('--reveal',slider.value+'%');
     p.append(pic('after.png',e.after),cover);
     if(isRadio)p.append(overlay());
     p.append(line,slider);stage.append(p,wrap('p','helper','왼쪽 A · '+e.before+'　/　오른쪽 B · '+e.after+'　손잡이를 좌우로 옮겨 보세요.'));
   }else if(kind==='film'){
     const motion=wrap('div','motion');
     let clip;
     if(film)clip=wrap('video','',undefined,{src:dir+'compare.mp4',controls:'',loop:'',playsinline:'',preload:'metadata','aria-label':e.name+' 무음 비교 영상'});
     else clip=pic('compare.gif',e.name+' 움직임 비교');
     motion.append(clip);stage.append(motion,wrap('p','helper','왼쪽 A · '+e.before+'　/　오른쪽 B · '+e.after+(film?'　무음 영상':'　움직임을 멈추려면 나란히를 누르세요.')));
   }else stage.append(fig(kind));
   check.onchange();
 }
 for(const [key,label] of opts){const b=click(label,()=>draw(key));b.dataset.mode=key;buttons.append(b)}
 mode.append(buttons);
 if(isRadio){const label=wrap('label','checkbox');label.append(check,'메뉴 겹쳐 보기');mode.append(label)}
 draw('pair');
 out.append(mode,stage,links);
 for(const [f,v] of e.extras){
   if(!['native-zoom.png','source.png','reverse.png','difference.png','corrected.png'].includes(f))continue;
   const item=wrap('div','extra'),figure=wrap('figure');
   figure.append(wrap('figcaption','',v));
   const l=a(dir+f,'');l.append(pic(f,v));figure.append(l);item.append(figure);out.append(item);
 }
 if(has(e,'after-detail.png')){
   const p=wrap('div','duo');p.append(pic('before-detail.png','A의 경계 확대'),pic('after-detail.png','B의 경계 확대'));
   for(const t of p.children){t.style.maxWidth='100%'}
   out.append(p);
 }
}
function render(){
 const id=activeId(),i=catalog.findIndex(e=>e.id===id),e=catalog[i];
 document.querySelectorAll('video,audio').forEach(x=>x.pause());
 document.title=e.id+' · '+e.name+' | Aideafork Creator Lab';
 $('#category').textContent=groups[id[0]];
 $('#counter').textContent=String(i+1).padStart(2,'0')+' / '+catalog.length;
 for(const [p,row] of [['prev',catalog[i-1]],['next',catalog[i+1]]]){
   const btn=$('#'+p);if(row){btn.setAttribute('href','#'+row.id);btn.title=row.name}
   else {btn.removeAttribute('href');btn.removeAttribute('title')}
 }
 showMenu(false);index(true);
 const out=$('#reading');out.replaceChildren(wrap('h1','',e.id+'　'+e.name),wrap('p','eyebrow',e.method),wrap('p','finding',e.caption));
 if(has(e,'before.wav'))sound(e,out);
 visual(e,out);
 const note=wrap('div','note');
 note.append(wrap('p','',e.notes));if(e.study)note.append(wrap('p','',e.study));out.append(note);
 const detail=wrap('details');
 detail.append(wrap('summary','','원본과 재현 방법'));
 const parts=wrap('div','actions');
 parts.append(a('REPRODUCE.md','실행 환경'));
 for(const file of e.code)parts.append(a('src/'+file,file));
 for(const f of e.inputs)parts.append(a(f,f.split('/').pop()));
 detail.append(parts);
 if(e.command)detail.append(wrap('p','helper','환경을 준비하고 새 사본의 최상위 폴더에서 실행하세요.'),wrap('pre','',e.command));
 else detail.append(wrap('p','','입력 시안을 순서대로 변형한 뒤 부품 수와 방향을 기준 모델과 대조한 실험입니다. 생성 결과는 매번 달라질 수 있습니다.'));
 const references=wrap('details'),list=wrap('ul');
 references.append(wrap('summary','','참고한 문제와 방법 · '+e.refs.length));
 for(const r of e.refs){
  const li=wrap('li');
  li.append(a(r.url,(r.paper?'논문 · ':'')+r.label));
  if(r.excerpt)li.append(' (검색 발췌 확인)');
  list.append(li)
 }
 references.append(list);out.append(detail,references);
 window.scrollTo(0,0);
}
addEventListener('hashchange',render);
render();
