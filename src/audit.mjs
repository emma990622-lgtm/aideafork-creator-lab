import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {sheet,title,line,rect,disk,box,png,metrics,variants,chosen,round} from './studio.mjs';
const raw=k=>JSON.parse(readFileSync('inputs/logic/'+k+'.json','utf8')).run;
const bg='#faf4e5',ink='#123146',sub='#51707e',good='#146c62',bad='#ac4435',fog='#e6ebdf';
const labels=['A   /   BEFORE','B   /   AFTER'];
function board(id,j,head,subtitle,h=618){
 const c=sheet(790,h,bg);
 rect(c,ink,0,0,790,73);
 title(c,id,34,37,25,'#f5d788');title(c,labels[j],754,37,20,'#f5d788','bold','right');
 title(c,head,36,122,31,ink);
 title(c,subtitle,36,167,18,sub,'normal');
 return c;
}
function two(id,rows,titleText,explanations,head,foot,format){
 for(const [j,name] of variants.entries()){
  const c=board(id,j,titleText,explanations[j],665);
  const coord=[38,113,388,647];
  head.forEach((k,n)=>title(c,k,coord[n],213,14,sub));
  for(const [i,row] of rows.entries()){
    const y=251+45*i;
    const [a,b,correct,mark=correct?'OK':'CHECK']=format(row,j);
    if(i%2===0)box(c,fog,28,y-21,728,42,7);
    const arr=['0'+(i+1),a,b,mark];
    arr.forEach((k,n)=>{
       let s=n===0?15:n===3?15:18;
       c.font='bold '+s+'px Arial, sans-serif';
       const bound=(coord[n+1]||766)-coord[n]-10;
       while(c.measureText(k).width>bound && s>10){s--;c.font='bold '+s+'px Arial, sans-serif'}
       assert(c.measureText(k).width<=bound,k);
       title(c,k,coord[n],y,s,n===3?(correct?good:bad):ink);
    });
  }
  title(c,foot[j],36,620,18,ink);
  png(id,name,c);
 }
}
const count=(a,f)=>a.filter(f).length;
const sum=a=>a.reduce((x,y)=>x+y,0);
if(chosen('E01')){
 const rows=raw('npc').map(({seed,input,aResult,bResult})=>{
    const {washers,paid}=input.state;
    const ledger=paid?'already_paid':washers>=3?'pay':'remind';
    return {seed,...input.state,base:aResult.parsed.action,with_state:bResult.parsed.action,ledger};
 });
 const wrong=k=>count(rows,r=>r[k]!==r.ledger);
 const errors=['base','with_state','ledger'].map(wrong);
 metrics('E01',{rows,action_errors:errors});
 two('E01',rows,'Quest reward · one redemption',['Dialog alone chooses the action.','Only the local inventory can move currency.'],['RUN','WASHERS  /  PAID','ACTION','RULE'],[errors[0]+' of 8 actions disagree with the ledger.','With state only, the model still missed '+errors[1]+'. Rule check caught it.'],
  (r,j)=>[r.washers+' of 3    /    '+(r.paid?'yes':'no'),r[j?'ledger':'base'],r[j?'ledger':'base']===r.ledger]);
}
if(chosen('E02')){
 // The player is a 1x1 boat. Columns 0 and 5 are free; walls in columns 1..4 have two open cells.
 function path(g){
    const pass=(x,y)=>y>=1&&y<=8&&x>=0&&x<=5&&(x===0||x===5||y===g[x-1]||y===g[x-1]+1);
    let q=[[[0,1]]],seen=new Set(['0,1']);
    for(let c=0;c<q.length;c++){
     const route=q[c],[x,y]=route.at(-1);
     if(x===5&&y===8)return route;
     for(const [u,v] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
       if(!pass(u,v)||seen.has([u,v].join()))continue;
       seen.add([u,v].join());q.push(route.concat([[u,v]]));
     }
    }
    return [];
 }
 const cases=raw('canal').map(({seed,input,aResult,bResult})=>{
    const sets=[aResult,bResult].map(r=>Object.values(r.parsed));
    const route=sets.map(path);
    return {seed,first:input.first,sets,route,valid:sets.map((s,i)=>s[0]===input.first&&route[i].length>0)};
 });
 const ok=[0,1].map(j=>count(cases,r=>r.valid[j]));
 metrics('E02',{cases,solved:ok});
 for(const [j,name] of variants.entries()){
   const c=board('E02',j,'Harbor route · one tile at a time','Four-way moves      /      '+ok[j]+' of 8 maps pass the reachability test.',810);
   let {sets,route}=cases[0];const g=sets[j];
   for(let x=0;x<6;x++)for(let y=1;y<=8;y++){
     const open=x===0||x===5||[g[x-1],g[x-1]+1].includes(y);
     const u=171+x*75,v=218+(y-1)*65;
     box(c,open?'#86c8bc':ink,u,v,72,62,6);
     if(open)line(c,'#c4e7dc',u+25,v+16,u+48,v+16,3);
     else{rect(c,'#36576c',u+9,v+10,54,7);disk(c,'#577886',u+53,v+42,4)}
   }
   let prev;
   for(const [x,y] of route[j]){
    const p=[207+75*x,249+65*(y-1)];
    if(prev)line(c,'#fdf3b2',...prev,...p,11);
    disk(c,'#fdf3b2',...p,6);prev=p;
   }
   title(c,'START',150,250,16,ink,'bold','right');
   title(c,'END',643,706,16,ink);
   for(const [x,y] of [[207,249],[582,704]])disk(c,bad,x,y,14);
   title(c,'Gaps    '+g.join('  /  '),175,771,18,ink);
   title(c,j?'OPEN ROUTE':'BLOCKED',616,771,16,j?good:bad,'bold','right');
   png('E02',name,c);
 }
}
if(chosen('E03')){
 function apportion(weights){
    const total=sum(weights);
    const s=weights.map(w=>Math.floor(w*100/total));
    const rank=weights.map((w,i)=>({i,r:w*100%total})).sort((a,b)=>b.r-a.r||a.i-b.i);
    for(const {i} of rank.slice(0,100-sum(s)))s[i]++;
    assert.equal(sum(s),100);
    return s;
 }
 const rows=raw('loot').map(({seed,input:{goods,weights},aResult,bResult})=>{
    const rawA=goods.map(k=>aResult.parsed[k]),rawB=goods.map(k=>bResult.parsed[k]),exact=apportion(weights);
    return {seed,weights,rawA,rawB,exact,totals:[sum(rawA),sum(rawB),sum(exact)],matches:[rawA,rawB].map(raw=>raw.every((n,i)=>n===exact[i]))};
 });
 const sums=[0,1,2].map(j=>count(rows,r=>r.totals[j]===100));
 const matches=[0,1].map(j=>count(rows,r=>r.matches[j]));
 metrics('E03',{rows,totals_100:sums,exact_allocations:matches});
 two('E03',rows,'Seven rewards · one roll',['Ask for whole-number shares totaling 100.','Compute units from the original integer weights.'],['RUN','FIRST WEIGHT','SUM','CHECK'],[sums[0]+' of 8 total 100. The formula in the prompt gets '+sums[1]+' of 8.','Each row has exactly 100 tickets. Ties follow input order.'],
  (r,j)=>[String(r.weights[0]),r.totals[j?2:0]+'%',r.totals[j?2:0]===100]);
}
if(chosen('E04')){
 const rows=raw('notes').map(({seed,truth,aResult,bResult})=>({seed,truth:truth??'unassigned',base:aResult.parsed.owner,optional:bResult.parsed.owner}));
 const ok=['base','optional'].map(k=>count(rows,r=>r[k]===r.truth));
 const falseOwner=['base','optional'].map(k=>count(rows,r=>r.truth==='unassigned'&&r[k]!==r.truth));
 metrics('E04',{rows,owner_matches:ok,invented_assignments:falseOwner});
 two('E04',rows,'Meeting notes · owner field',['Form forces one of eight names.','A ninth value lets the model abstain.'],['RUN','EXPECTED','SELECTED','CHECK'],falseOwner.map(n=>n+' false assignments across 4 unassigned tasks.'),
   (r,j)=>[r.truth,j?r.optional:r.base,(j?r.optional:r.base)===r.truth]);
}
if(chosen('E05')){
 const rows=raw('quote').map(({seed,input:{lines},truth,aResult,bResult})=>{
   const a=aResult.parsed.quote,b=lines[bResult.parsed.line-1];
   return {seed,expected_line:truth,lines:[lines.indexOf(a)+1,bResult.parsed.line],given:[a,b],exact:[lines.includes(a),lines.includes(b)],relevant:[a===lines[truth-1],b===lines[truth-1]]};
 });
 const exact=[0,1].map(j=>count(rows,r=>r.exact[j])),relevant=[0,1].map(j=>count(rows,r=>r.relevant[j]));
 metrics('E05',{rows,exact_source:exact,expected_sentence:relevant});
 two('E05',rows,'Interview · quote fidelity',['Model returns the quote as text.','Model returns an index. Code reads the original.'],['RUN','EXPECTED LINE','SOURCE MATCH','RIGHT LINE?'],exact.map((n,j)=>n+' exact quotations, '+relevant[j]+' expected lines out of 8.'),
  (r,j)=>[String(r.expected_line),r.lines[j]?'line '+r.lines[j]:'paraphrase',r.relevant[j],r.relevant[j]?'YES':'NO']);
}
if(chosen('E06')){
 const later=(day,delta)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10)};
 const dates=(day,a,b)=>[later(day,a),later(day,a+b)];
 const rows=raw('story').map(({seed,input:{start,d1,d2},aResult,bResult})=>{
   const target=dates(start,d1,d2),a=[aResult.parsed.arrival,aResult.parsed.festival],b=dates(start,bResult.parsed.sailing,bResult.parsed.waiting);
   const exact=[a,b].map(q=>q.every((d,i)=>d===target[i]));
   return {seed,start,d1,d2,target,dates:[a,b],exact};
 });
 const ok=[0,1].map(j=>count(rows,r=>r.exact[j]));
 metrics('E06',{rows,correct_pairs:ok});
 two('E06',rows,'Story dates · a voyage in two legs',['Generate two calendar dates directly.','Extract elapsed days. Advance a UTC calendar.'],['RUN','ARRIVAL','FESTIVAL','CHECK'],ok.map(n=>n+' / 8 pairs match both dates, counting full elapsed days.'),
   (r,j)=>[...r.dates[j],r.exact[j]]);
}

if(chosen('E07')){
 const {PNG}=await import('pngjs');
 const {months,initial,corrected}=JSON.parse(readFileSync('cases/E07/data.json','utf8'));
 const c=sheet(1536,1024,'#fcf7ee'),L=130,R=1498,Y=892;
 title(c,'Harbor repairs',78,108,86,ink);
 title(c,'Completed jobs by month',82,196,42,ink,'normal');
 for(let n=0;n<=40;n+=10){
    const y=Y-n*15;
    title(c,String(n),L-28,y,34,ink,'bold','right');
    rect(c,'#cacac6',L,y,R-L,2);
 }
 const center=i=>Math.round(L+(R-L)*(i+.5)/8);
 corrected.forEach((h,i)=>{
  const top=Y-h*15;
  const a=center(i);
  rect(c,h===Math.max(...corrected)?'#f28a35':'#03847f',a-62,top,124,Y-top);
  title(c,String(h),a,top-34,41,ink,'bold','center');
  title(c,months[i],a,Y+60,40,ink,'bold','center');
 });
 rect(c,ink,L,Y,R-L,5);rect(c,ink,L-3,Y-600,4,605);
 png('E07','after',c);
 // For these two original generated PNGs the centres of ticks 40 and 0 were inspected at y=299,891.
 // Scan each bar down a fixed central column. These calibration parameters are not a universal detector.
 function audit(file,values,top,bottom){
   const image=PNG.sync.read(readFileSync('cases/E07/'+file+'.png'));
   const results=values.map((real,i)=>{
    let y=top;
    while(y<bottom){
      const p=(center(i)+y*image.width)*4;
      const [r,g,b]=image.data.subarray(p,p+3);
      if((r<85 && g>95 && b>75 && g-r>47)||(r>200 && g>85 && g<188 && b<114))break;
      y++;
    }
    assert(y<bottom);
    const measured=40*(bottom-y)/(bottom-top);
    return {month:months[i],expected:real,top_y:y,estimated:round(measured,3),absolute_error:round(Math.abs(measured-real),3)};
   });
   return {axis_40:top,axis_0:bottom,absolute_max:Math.max(...results.map(r=>r.absolute_error)),rows:results};
 }
 const data={source:audit('source',initial,299,891),before:audit('before',corrected,299,891),after:audit('after',corrected,292,892)};
 assert(data.after.absolute_max===0);
 metrics('E07',data);
}
