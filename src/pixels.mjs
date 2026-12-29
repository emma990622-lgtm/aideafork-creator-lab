import assert from 'node:assert/strict';
import {sheet,scale,rect,title,box,prng,metrics,png,chosen,variants,round,gray,pairmovie,brief} from './studio.mjs';
import {brush,bird,coastal,pier,diving,C} from './pier.mjs';
const prototype=brief('courier')[0].data;
assert.deepEqual(prototype,{cap:'navy',scarf:'mustard',bird:'puffin',badge:'star'});
const base='#f6edd9',dark='#143143';
function pixels(c){
 const {width:w,height:h}=c.canvas;
 const data=c.getImageData(0,0,w,h).data;
 const at=(x,y)=>Array.from(data.slice(4*(y*w+x),4*(y*w+x)+4));
 return {w,h,data,at,hex:(x,y)=>'#'+at(x,y).slice(0,3).map(a=>a.toString(16).padStart(2,'0')).join('')};
}
function count(c){
 let {data}=pixels(c);
 return new Set(new Uint32Array(data.buffer,data.byteOffset,data.byteLength/4)).size;
}
function mat(c,n,bg=base,pad=3){
 const t=sheet(c.canvas.width+2*pad,c.canvas.height+2*pad,bg);
 t.drawImage(c.canvas,pad,pad);return scale(t,n);
}
function diff(a,b){
 const l=pixels(a),r=pixels(b);
 assert.equal(l.data.length,r.data.length);let mismatch=0;
 for(let i=0;i<l.data.length;i+=4)if(!l.data.subarray(i,i+4).every((v,k)=>v===r.data[i+k]))mismatch++;
 return mismatch;
}
// B01. Four levels measured as CIE L* at D65, with a fixed teal chromaticity axis in Lab.
function swatch(L){
 const fy=(L+16)/116,fx=fy-10/500,fz=fy+7/200;
 const inv=q=>q>6/29?q*q*q:3*(6/29)**2*(q-4/29);
 const [x,y,z]=[.95047*inv(fx),inv(fy),1.08883*inv(fz)];
 const rgb=[3.2404542*x-1.5371385*y-.4985314*z,-.969266*x+1.8760108*y+.041556*z,.0556434*x-.2040259*y+1.0572252*z];
 const encode=t=>Math.max(0,Math.min(255,Math.round(255*(t<=.0031308?12.92*t:1.055*(t**(1/2.4))-.055))));
 return '#'+rgb.map(a=>encode(a).toString(16).padStart(2,'0')).join('');
}
if(chosen('B01')){
 const {border}=JSON.parse((await import('node:fs')).readFileSync('inputs/briefs/ramp.json','utf8')).fields;
 const valid=([a,b,c,d])=>a===18&&d>=82&&[b-a,c-b,d-c].every(n=>n>=15&&n<=30);
 function solve(row){
  const raw=Object.values(row.data);let best=[],bestCost=Infinity;
  for(const b of border)for(const c of border)for(const d of border){
    const proposal=[18,b,c,d];
    if(!valid(proposal))continue;
    const e=proposal.reduce((s,k,i)=>s+Math.abs(k-raw[i]),0);
    if(e<bestCost){best=proposal;bestCost=e}
  }
  assert(valid(best));return {seed:row.seed,variant:row.variant,raw,passed:valid(raw),nearest:best,change:bestCost};
 }
 const trials=brief('ramp').map(solve);
 const data={trials};
 for(const [j,name] of variants.entries()){
  const levels=j?trials[1].nearest:trials[0].raw;
  const ink=levels.map(swatch);
  const tile=diving(ink);
  const p=sheet(648,624,base);
  p.drawImage(tile.canvas,36,12,576,528);
  for(let k=0;k<4;k++){
    rect(p,ink[k],36+k*144,547,144,48);
    title(p,String(levels[k]),36+k*144+72,572,22,levels[k]>54?dark:base,'bold','center');
  }
  data[name]={levels,ink,passes:valid(levels)};
  png('B01',name,p);png('B01',name+'-native',tile);
 }
 metrics('B01',data);
}
if(chosen('B02')){
 const clean=sheet(48,48,'#86ccd0');clean.drawImage(bird().canvas,2,2);
 const noisy=sheet(48,48);noisy.drawImage(clean.canvas,0,0);
 const P=pixels(clean),rand=prng(774);
 const nbs=(x,y)=>[[x,y-1],[x+1,y],[x,y+1],[x-1,y]];
 const bad=[];
 for(let i=0;bad.length<26&&i<5000;i++){
  const x=1+Math.floor(rand()*46),y=1+Math.floor(rand()*46);
  if(P.hex(x,y)!=='#86ccd0'||nbs(x,y).some(([a,b])=>P.hex(a,b)!==P.hex(x,y)))continue;
  if(bad.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)<3))continue;
  bad.push([x,y]);rect(noisy,rand()>.5?C.b:C.w,x,y,1,1);
 }
 // Two deliberate sparkles, each a single isolated pixel.
 const preserve=[[36,11],[7,40]];
 for(const [x,y] of preserve){
   assert(P.hex(x,y)==='#86ccd0'&&nbs(x,y).every(([a,b])=>P.hex(a,b)==='#86ccd0'));
   rect(clean,C.Y,x,y,1,1);rect(noisy,C.Y,x,y,1,1);
 }
 function filter(protectedCoords){
  const result=sheet(48,48);result.drawImage(noisy.canvas,0,0);
  const p=pixels(noisy);
  for(let y=1;y<47;y++)for(let x=1;x<47;x++){
   if(protectedCoords.some(([a,b])=>x===a&&y===b))continue;
   const colors=nbs(x,y).map(([a,b])=>p.hex(a,b));
   if(colors.every(a=>a==='#86ccd0')&&p.hex(x,y)!==colors[0])rect(result,colors[0],x,y,1,1);
  }
  return result;
 }
 const fixed=filter(preserve);
 const data={before:{different_from_clean:diff(noisy,clean)},after:{different_from_clean:diff(fixed,clean)},no_protection_errors:diff(filter([]),clean),preserve,bad};
 assert(data.before.different_from_clean===26&&data.after.different_from_clean===0);
 for(const [j,k] of variants.entries()){const a=j?fixed:noisy;png('B02',k,scale(a,13));png('B02',k+'-native',a)}
 png('B02','target',clean);metrics('B02',data);
}
if(chosen('B03')){
 const avatar=bird(),data={};const original=pixels(avatar);
 function stage(night,stroke){
  const c=sheet(118,60);coastal(c,night);pier(c,51);
  const x0=38,y0=11;
  const back=pixels(c);
  const tests=[];
  for(let y=1;y<43;y++)for(let x=1;x<43;x++){
   let rgba=original.at(x,y);
   if(!rgba[3])continue;
   for(let [xx,yy] of [[x+1,y],[x-1,y],[x,y-1],[x,y+1]]){
    if(original.at(xx,yy)[3])continue;
    const a=gray(rgba),b=gray(back.at(xx+x0,yy+y0));
    const ratio=(a,b)=>(.05+Math.max(a,b))/(.05+Math.min(a,b));
    const col=ratio(1,b)>ratio(0,b)?'#ffffff':'#000000';
    const draw=stroke&&ratio(a,b)<3;
    if(draw)rect(c,col,x0+xx,y0+yy,1,1);
    tests.push({x:xx+x0,y:yy+y0,b,a});
   }
  }
  c.drawImage(avatar.canvas,x0,y0);
  const out=pixels(c);
  // Test the strongest separating edge at the same original silhouette location.
  const low=tests.filter(({x,y,a,b})=>{
    const adj=gray(out.at(x,y));
    const ratio=(m,n)=>(.05+Math.max(m,n))/(.05+Math.min(m,n));
    return Math.max(ratio(a,adj),ratio(adj,b))<3;
  }).length;
  return {c,low,total:tests.length};
 }
 for(const [j,key] of variants.entries()){
  const scenes=[stage(false,j),stage(true,j)];
  const c=sheet(118,122,dark);
  for(let k=0;k<2;k++)c.drawImage(scenes[k].c.canvas,0,k*62);
  png('B03',key,scale(c,6));data[key]=scenes.map(({low,total})=>({weakEdges:low,total}));
 }
 assert(data.after[1].weakEdges<data.before[1].weakEdges);
 metrics('B03',data);
}
function character(j,i){
 const player=bird(i,!j);
 const stage=sheet(82,60);coastal(stage,false,i);pier(stage,50,i*2);
 stage.drawImage(player.canvas,21,10);return scale(stage,5);
}
if(chosen('B04')){
 const data={};
 for(const [j,key] of variants.entries()){
  const strip=sheet(44*4,44*2,'#9acecf');
  let changes=[];
  for(let i=0;i<8;i++){
   const player=bird(i,!j);strip.drawImage(player.canvas,(i%4)*44,Math.floor(i/4)*44);
   const crop=c=>{const out=sheet(30,11);const bob=[0,0,1,0,0,0,1,0][i];out.drawImage(c.canvas,9,3+bob,30,11,0,0,30,11);return out};
   const current=crop(player),ref=sheet(30,11);ref.drawImage(bird(0,false).canvas,9,3,30,11,0,0,30,11);
   changes.push(diff(current,ref));
  }
  data[key]={head_different_pixels:changes,frames_with_change:changes.filter(Boolean).length};
  png('B04',key,scale(strip,5));png('B04',key+'-atlas',strip);
 }
 assert.equal(data.after.frames_with_change,0);
 pairmovie('B04',8,125,character);metrics('B04',data);
}

if(chosen('B05')){
 // Eight wave motifs in one 32x32 tile. Compare against infinite repetition, not row equality.
 const motifs=[[-4,6,13],[11,3,8],[17,17,9],[2,22,9],[23,30,12],[-3,13,9],[5,-1,9],[23,9,13]];
 const paint=(c,ox,oy)=>{
  const {f}=brush(c);
  for(const [x,y,w] of motifs){
    const i=x+ox,k=y+oy;
    f('#1b7087',i,k+2,w,2);f('#1b7087',i+3,k+4,w-5);
    f('#76d6ca',i,k+1,w);f('#b7ead4',i+2,k,w-5);f('#ebf2c7',i+3,k,2);f('#76d6ca',i+w-2,k+2,2);
  }
 };
 const ocean=(s)=>sheet(32*s,32*s,'#318da2');
 const target=ocean(3);
 for(let x=-1;x<=3;x++)for(let y=-1;y<=3;y++)paint(target,x*32,y*32);
 const data={motifs};
 for(const [j,k] of variants.entries()){
  const tile=ocean(1);
  for(let x=-j;x<=j;x++)for(let y=-j;y<=j;y++)paint(tile,x*32,y*32);
  let wall=ocean(3);
  for(let x=0;x<3;x++)for(let y=0;y<3;y++)wall.drawImage(tile.canvas,x*32,y*32);
  data[k]={different_pixels_in_3x3:diff(target,wall)};
  png('B05',k,scale(wall,7));png('B05',k+'-tile',tile);
 }
 assert(data.before.different_pixels_in_3x3>0&&data.after.different_pixels_in_3x3===0);
 metrics('B05',data);
}
if(chosen('B06')){
 const data={};
 const count=40;
 function position(j,i){
   const camera=i*.425,world=camera+21.36;
   return j ? Math.round(world-camera):Math.round(world)-Math.round(camera);
 }
 function shot(j,i){
   const x=position(j,i),c=sheet(86,65);
   coastal(c,false,Math.round(i*.425));pier(c,52,Math.round(i*.425));
   c.drawImage(bird().canvas,x,12);
   const {f}=brush(c);
   f('r',46,4,1,5);f('w',45,9,3);f('r',46,10);
   f('k',2,2,12,8);
   for(let a=0;a<5;a++)f(a===x-20?'Y':'h',3+2*a,4,1,4);
   return scale(c,5);
 }
 for(const [j,key] of variants.entries()){
  const xs=Array.from({length:count},(_,i)=>position(j,i));
  const changes=xs.slice(1).filter((v,i)=>v!==xs[i]).length;
  data[key]={xs,changes};
  const c=sheet(860,400,base);
  c.drawImage(shot(j,0).canvas,0,0);c.drawImage(shot(j,1).canvas,430,0);
  title(c,'Frame 0    /    x = '+xs[0],18,362,22);
  title(c,'Frame 1    /    x = '+xs[1],448,362,22);
  png('B06',key,c);
 }
 assert.equal(data.after.changes,0);
 pairmovie('B06',count,65,shot);
 metrics('B06',data);
}
if(chosen('B07')){
 const asset=sheet(48,48,'#b9dfd8');asset.drawImage(bird().canvas,2,2);
 const data={original_colors:count(asset)};
 png('B07','source',asset);
 for(const [j,k] of variants.entries()){
   const c=sheet(576,576);
   c.imageSmoothingEnabled=!j;
   c.imageSmoothingQuality='low';
   c.drawImage(asset.canvas,0,0,576,576);
   png('B07',k,c);
   data[k]={colors:count(c)};
 }
 assert(data.before.colors>data.original_colors&&data.after.colors===data.original_colors);
 metrics('B07',data);
}

if(chosen('B08')){
 const {PNG}=await import('pngjs');
 const {readFileSync}=await import('node:fs');
 const audit=({width:w,height:h,data})=>{
   const colors=new Set();let split=0;
   for(let cy=0;cy<32;cy++)for(let cx=0;cx<32;cx++){
      let lo=255,hi=0;
      for(let y=Math.round(cy*h/32);y<Math.round((cy+1)*h/32);y++)for(let x=Math.round(cx*w/32);x<Math.round((cx+1)*w/32);x++){
        const p=4*(y*w+x);
        colors.add(data[p]*65536+data[p+1]*256+data[p+2]);
        const l=(.2126*data[p]+.7152*data[p+1]+.0722*data[p+2]);
        lo=Math.min(lo,l);hi=Math.max(hi,l);
      }
      if(hi-lo>48)split++;
   }
   return {size:[w,h],rgb_colors:colors.size,mixed_cells_32:split};
 };
 const report={};
 for(const variant of variants)report[variant]=audit(PNG.sync.read(readFileSync('cases/B08/'+variant+'.png')));
 // A new, hand-coded eight-swatch asset, not a transformation of either image.
 const p={k:'#101a31',r:'#723a2b',o:'#c86a2b',y:'#ffb53d',w:'#fff3ac',b:'#105261',a:'#15978c',t:'#60e4bf'};
 const lamp=sheet(32,32,p.k),{f,oval,sl}=brush(lamp,p);
 oval('o',15,6,5,5);oval('y',15,5,5,4);oval('k',15,6,3,3);
 f('w',12,2,4);f('w',11,3,2);f('r',11,9,9,4);f('o',11,8,9,3);f('y',12,8,5);
 for(const x of [12,15,18])f('k',x,10,1,2);
 f('r',9,12,13,3);f('o',9,12,13,2);f('r',6,14,19,3);f('y',7,13,17,2);f('w',9,13,6);
 f('b',8,17,15,9);f('a',10,17,11,7);f('t',10,18,3,4);f('t',13,18,5);
 for(const x of [6,22]){f('r',x,16,3,10);f('y',x+1,16,1,9);f('o',x,19,3,2)}
 f('r',13,23,5,2);f('o',14,22,3,2);f('y',15,19,2,4);f('w',15,21,1,2);f('y',14,20,1,2);
 f('r',7,25,17,3);f('y',8,25,14);f('o',9,26,9);f('r',5,28,21,2);f('o',6,28,19);f('y',8,28,8);
 png('B08','native',lamp);png('B08','native-zoom',scale(lamp,20));
 report.native=audit(PNG.sync.read(lamp.canvas.toBuffer('image/png')));
 assert(report.native.rgb_colors===8 && !report.native.mixed_cells_32);
 metrics('B08',report);
}
