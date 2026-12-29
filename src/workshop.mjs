import {sheet,scale,title,rect,line,poly,box,disk,metrics,png,chosen,variants,round,pairmovie,prng,path} from './studio.mjs';
import {brush,bird,coastal,pier,C} from './pier.mjs';
import {PNG} from 'pngjs';
import {readFileSync,statSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const bg='#f8eddd',ink='#172f44',sea='#1c7e79',tangerine='#e25f34';
function base(w,h,caption,tag){
 const c=sheet(w,h,bg);title(c,caption,32,45,26,ink);title(c,tag,w-28,45,16,sea,'bold','right');
 return c;
}
if(chosen('F01')){
 // Construct coverage analytically instead of removing a background from an external picture.
 const side=80;
 const pigment=[30,126,120],white=[255,255,255];
 const mixed=(a,b,t)=>a.map((v,i)=>Math.round(v*t+b[i]*(1-t)));
 const dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
 function make(correct){
  const c=sheet(side,side);
  const pic=c.createImageData(side,side);
  let edgeErrors=[],partial=0;
  const dark=[17,35,57];
  for(let y=0;y<side;y++)for(let x=0;x<side;x++){
   const d=dist(x,y,39,39),t=Math.atan2(y-39,x-39);
   const shape=25+6*Math.cos(t*5-.5);
   const coverage=Math.min(shape-d,d-8,32-d);
   const a=round(Math.min(1,Math.max(0,.5+coverage/2.9))*255,0);
   const solid=d<14?[249,167,62]:pigment;
   const rgb=correct?solid:mixed(solid,white,a/255);
   const off=4*(x+side*y);
   pic.data.set([...rgb,a],off);
   if(a>0&&a<255){
     partial++;
     const expected=mixed(solid,dark,a/255),result=mixed(rgb,dark,a/255);
     edgeErrors.push(...expected.map((v,i)=>Math.abs(v-result[i])));
   }
  }
  c.putImageData(pic,0,0);
  return {c,partial,rgba:Buffer.from(pic.data),mean:round(edgeErrors.reduce((x,y)=>x+y)/edgeErrors.length)};
 }
 const data={};
 for(const [j,k] of variants.entries()){
   const m=make(j);
   data[k]={partial_pixels:m.partial,mean_edge_rgb_abs_error:m.mean};
   const c=base(930,416,'The same badge on three surfaces',j?'STRAIGHT RGB':'WHITE MATTE');
   ['#fffdf7','#112339','#bc6043'].forEach((col,i)=>{
     rect(c,col,24+296*i,82,290,290);
     c.drawImage(m.c.canvas,49+296*i,107,240,240);
   });
   png('F01',k,c);// Keep straight colour bytes in the PNG even at very low coverage.
   const raw=PNG.sync.write({width:side,height:side,data:m.rgba});
   assert.deepEqual(PNG.sync.read(raw).data,m.rgba);
   writeFileSync(path('F01',k+'-alpha.png'),raw);
 }
 assert(data.before.partial_pixels===data.after.partial_pixels&&data.after.mean_edge_rgb_abs_error===0);
 metrics('F01',data);
}
if(chosen('F02')){
 const data={};
 for(const [j,k] of variants.entries()){
   const side=j?512:2048;
   const texture=sheet(side,side);
   texture.drawImage(bird().canvas,side/16,side/16,side*7/8,side*7/8);
   const file=k+'-texture';
   png('F02',file,texture);
   const bytes=statSync(path('F02',file+'.png')).size;
   const raw=texture.getImageData(0,0,side,side).data.byteLength;
   const mip=Array.from({length:Math.log2(side)+1},(_,i)=>4*(side>>i)**2).reduce((a,b)=>a+b);
   const p=base(768,420,'One sprite in a 128 px slot',String(side)+' x '+side);
   box(p,ink,30,92,242,247);
   p.drawImage(texture.canvas,87,151,128,128);
   const sample=p.getImageData(87,151,128,128).data;
   data[k]={side,png_bytes:bytes,rgba8_bytes:raw,full_chain_bytes:mip,preview:Array.from(sample)};
   title(p,'PNG FILE',310,132,15,sea);
   title(p,(bytes/1024).toFixed(1)+' KiB',310,174,35);
   title(p,'RGBA8   /   NO MIPMAPS',310,237,15,sea);
   title(p,(raw/1048576).toFixed(0)+' MiB',310,279,35);
   rect(p,'#dbdcd0',310,310,409,24);rect(p,tangerine,310,310,409*raw/16777216,24);
   title(p,'RGBA8 + full mip chain   '+(mip/1048576).toFixed(2)+' MiB',30,386,16,ink);
   png('F02',k,p);
 }
 const comparison=data.before.preview.filter((n,i)=>n!==data.after.preview[i]).length;
 const dif=sheet(128,128,ink);let changedPixels=0;
 for(let i=0;i<128*128;i++)if(data.before.preview.slice(i*4,i*4+4).some((v,ch)=>data.after.preview[i*4+ch]!==v)){
    rect(dif,'#f6b478',i%128,Math.floor(i/128),1,1);changedPixels++;
 }
 png('F02','difference',scale(dif,5));data.changed_pixels_128px=changedPixels;
 for(const key of variants)delete data[key].preview;
 data.changed_channels_128px=comparison;
 assert(data.before.rgba8_bytes/data.after.rgba8_bytes===16);
 metrics('F02',data);
}
if(chosen('F03')){
 const W=104,H=40,r=14;
 const src=sheet(W,H),{f,oval,sl}=brush(src);
 f('k',0,6,W,H-12);f('k',6,0,W-12,H);
 f('y',2,6,W-4,H-12);f('y',6,2,W-12,H-4);
 f('r',4,7,W-8,H-13);f('a',6,7,W-12,H-15);f('t',8,8,W-16,2);
 for(const x of [7,W-8])for(const y of [7,H-8]){
   oval('k',x,y,6);oval('o',x,y,5);oval('y',x,y-1,4);f('w',x-2,y-3,3,2);f('k',x-1,y,3);
 }
 png('F03','skin',src);
 function draw(n,fixed){
    const c=sheet(n,H,ink);
    if(!fixed)c.drawImage(src.canvas,0,0,n,H);
    else{
      const sx=[0,r,W-r,W],dx=[0,r,n-r,n],sy=[0,r,H-r,H];
      for(let y=0;y<3;y++)for(let x=0;x<3;x++){
       c.drawImage(src.canvas,sx[x],sy[y],sx[x+1]-sx[x],sy[y+1]-sy[y],dx[x],sy[y],dx[x+1]-dx[x],sy[y+1]-sy[y]);
      }
    }
    return c;
 }
 const data={};
 const corners=(c,w)=>{
    const sets=[];
    for(const x of [0,w-r])for(const y of [0,H-r])sets.push(...c.getImageData(x,y,r,r).data);
    return sets;
 };
 const ref=corners(draw(W,true),W);
 for(const [j,key] of variants.entries()){
    const p=base(870,440,'Button width and corner detail',j?'9-SLICE':'FULL STRETCH');
    const a=draw(W,j),b=draw(272,j);
    p.drawImage(a.canvas,27,96,W*3,H*3);p.drawImage(b.canvas,27,251,816,120);
    title(p,'OK',27+W*1.5,156,30,'#fff5d6','bold','center');title(p,'Return to the workshop',435,311,30,'#fff5d6','bold','center');
    const samples=corners(b,272);
    let changed=0;
    for(let i=0;i<samples.length;i+=4)changed+=Number(samples.slice(i,i+4).some((v,z)=>v!==ref[i+z]));
    data[key]={changed_corner_pixels:changed,compared_pixels:ref.length/4};
    png('F03',key,p);
 }
 assert.equal(data.after.changed_corner_pixels,0);
 metrics('F03',data);
}
if(chosen('F04')){
 // A one-dimensional bilinear edge test on a two-colour strip, repeated down the whole tile.
 const water=[36,143,153],brick=[235,94,63];
 const hex=q=>'rgb('+q.join(',')+')';
 const data={};
 for(const [j,key] of variants.entries()){

   const p=base(804,420,'Sampling the last half texel',j?'1 PX GUTTER':'ADJACENT ART');
   const atlas=sheet(64+j,32);rect(atlas,hex(water),0,0,32+j,32);rect(atlas,hex(brick),32+j,0,32,32);
   png('F04',key+'-atlas',atlas);
   const result=sheet(128,64,hex(water));
   let faulty=0;
   let last;
   for(let x=0;x<128;x++){
      const texel=(x+.5)/4-.5,fade=Math.max(0,texel-(31+j));
      last=water.map((v,k)=>Math.round(v*(1-fade)+brick[k]*fade));
      rect(result,hex(last),x,0,1,64);
      if(last.some((v,k)=>v!==water[k]))faulty+=64;
   }
   data[key]={contaminated_samples:faulty,total_samples:8192,last_column:last};
   p.drawImage(atlas.canvas,30,105,312+j*5,156);
   title(p,'SOURCE STRIP',32,302,15,sea);
   p.drawImage(result.canvas,386,105,384,192);
   title(p,'WATER AT 4x',387,332,15,sea);
   p.drawImage(result.canvas,120,0,8,2,568,310,200,50);
   title(p,'LAST EIGHT COLUMNS',568,382,13,ink);
   title(p,faulty+' / 8192 affected samples',30,377,21);
   png('F04',key,p);
 }
 assert.deepEqual([data.before.contaminated_samples,data.after.contaminated_samples],[128,0]);
 metrics('F04',data);
}

if(chosen('F05')){
 function trial(recycle){
    let active=[],free=[],created=0,render=[];
    const counts=[];
    for(let step=0;step<181;step++){
      const held=[];
      for(const a of active){
        if(step-a.born>=10){if(recycle)free.push(a)}
        else held.push(a);
      }
      active=held;
      if(step<160){
        for(let n=0;n<12;n++){
          let fx=free.pop();
          if(!fx){fx={};created++}
          // Assign every changing property on spawn including opacity, clock, colour and speed.
          const id=step*12+n;
          Object.assign(fx,{id,born:step,x:(id*17)%240,y:0,vy:2+id%4,tint:id%3,alpha:1});
          active.push(fx);
        }
      }
      for(const a of active){a.y+=a.vy;a.alpha=(10-(step-a.born))/10}
      counts.push({active:active.length,created});
      render.push(active.map(({id,x,y,tint,alpha})=>[id,x,y,tint,alpha]));
    }
    return {counts,render,peak:Math.max(...counts.map(c=>c.active)),created,reuse:1920-created};
 }
 const tried=[trial(false),trial(true)];
 assert.deepEqual(tried[0].render,tried[1].render);
 const data={same_states:true,spawns:1920};
 for(const [j,key] of variants.entries()){
   const t=tried[j];
   const c=base(810,493,'Effect records allocated',j?'REUSE':'NEW PER SPAWN');
   title(c,String(t.created),33,116,48,ink);
   title(c,'peak active   '+t.peak,778,128,21,sea,'bold','right');
   for(const y of [0,480,960,1440,1920]){
      const h=410-y/8;
      line(c,'#d3d6c6',90,h,768,h);title(c,String(y),76,h,14,ink,'normal','right');
   }
   for(let i=1;i<t.counts.length;i++){
     const at=(a)=>[90+a*3.75,410-t.counts[a].created/8];
     line(c,j?sea:tangerine,...at(i-1),...at(i),4);
   }
   title(c,'0',90,437,14);title(c,'180 ticks',765,437,14,ink,'normal','right');
   title(c,'12 per tick   /   lifetime 10 ticks   /   stop after 160 ticks',33,468,15,sea);
   png('F05',key,c);
   const {render,...rest}=t;data[key]=rest;
 }
 assert.equal(tried[1].created,120);metrics('F05',data);
}
if(chosen('F06')){
 const W=360,H=640;
 const masks=[[294,259,66,273],[0,522,360,118]];
 const overlap=([x,y,w,h],[a,b,c,d])=>Math.max(0,Math.min(x+w,a+c)-Math.max(x,a))*Math.max(0,Math.min(y+h,b+d)-Math.max(y,b));
 const data={width:W,height:H,masks};
 for(const [j,k] of variants.entries()){
   const c=sheet(360,640),stage=sheet(108,192);
   coastal(stage,false);pier(stage,136,0);
   const puffin=bird();
   stage.drawImage(puffin.canvas,17,79,63,63);
   c.drawImage(stage.canvas,0,0,W,H);
   const caption=j?[24,454,255,60]:[72,513,272,60];
   const [x,y,w,h]=caption;
   box(c,ink,x,y,w,h,6);
   title(c,'The last ferry departs',x+w/2,y+19,18,bg,'bold','center');
   title(c,'at six tonight.',x+w/2,y+42,18,bg,'bold','center');
   // These are sample interface rectangles, not specifications for a particular platform.
   rect(c,'rgba(8,23,35,0.76)',0,522,360,118);
   rect(c,'rgba(8,23,35,0.34)',294,259,66,263);
   for(let i=0;i<4;i++){
     disk(c,bg,327,298+59*i,16);disk(c,ink,327,298+59*i,6+i);
   }
   title(c,'Harbor diary',20,553,18,bg);
   title(c,'Final delivery of the day',20,583,14,bg,'normal');
   rect(c,bg,20,610,317,3);disk(c,'#f79059',223,611,5);
   const area=masks.reduce((s,a)=>s+overlap(caption,a),0)-overlap(caption,[294,522,66,10]);
   data[k]={caption,overlap_px:area,overlap_pct:round(100*area/(w*h))};
   png('F06',k,c);
 }
 assert(data.before.overlap_pct>0&&data.after.overlap_pct===0);metrics('F06',data);
}
if(chosen('F07')){
 const records=JSON.parse(readFileSync('inputs/writing/opening.json','utf8')).run;
 const edited=['부두 도서함 문이 덜컹거려 철제 경첩 3개를 바꿨다.','7시에 가게 문을 열기 전 식빵을 꺼냈다.','비 때문에 선착장 트럼펫 합주를 2번 미뤘다.','밤에 배를 띄우기 전 고장 난 전구 4개를 갈았다.','파란 외투에서 떨어진 단추 6개를 다시 달았다.','젖어 미끄러운 등대 계단에 나무판 5장을 덧댔다.','부두 창고에서 빈 상자 9개를 접어 묶었다.','썰물 때 돌 아래에서 게 12마리를 관찰했다.'];
 const rows=records.map(({input,aResult,bResult},i)=>{
   const lines=[aResult.parsed.sentence,bResult.parsed.sentence,edited[i]];
   return {input,lines,lengths:lines.map(s=>Array.from(s).length),literal_pair:lines.map(s=>s.includes(input.number)&&s.includes(input.thing))};
 });
 const means=[0,1,2].map(j=>round(rows.reduce((v,x)=>v+x.lengths[j],0)/8));
 const hits=[0,1,2].map(j=>rows.filter(r=>r.literal_pair[j]).length);
 const data={rows,mean_length:means,contains_required_text:hits};
 metrics('F07',data);
 for(const [j,k] of [...variants,'corrected'].entries()){
  const c=base(1040,735,'Workshop log   /   first lines',['OPEN BRIEF','CONSTRAINTS','EDITOR REVISION'][j]);
  for(const [n,e] of rows.entries()){
    let y=106+n*73;
    title(c,'0'+(n+1),36,y,15,sea);
    c.font='normal 21px "Malgun Gothic","Noto Sans CJK KR",sans-serif';
    c.fillStyle=ink;c.textBaseline='middle';c.textAlign='left';c.fillText(e.lines[j],86,y,913);
    line(c,'#d4d1c8',35,y+34,998,y+34);
  }
  title(c,'Mean length    '+means[j]+' characters',36,698,17,sea);
  title(c,'Word + number    '+hits[j]+' / 8',1000,698,17,sea,'bold','right');
  png('F07',k,c);
 }
}
if(chosen('F08')){
 const frames=[30,60,120];
 const data={};
 function scene(j,i){
   const c=sheet(432,306,bg);
   for(const [n,rate] of frames.entries()){
     const y=n*96;
     const count=Math.floor(rate*i/24);
     const dist=count*(j?120/rate:2);
     rect(c,sea,12,y+18,408,84);
     title(c,rate+' fps',26,y+58,14,bg);
     for(let k=0;k<5;k++)rect(c,'#4c9e97',109+k*61,y+21,1,78);
     rect(c,'#ffc661',229,y+23,3,74);
     const x=109+dist;
     poly(c,ink,[[x-24,y+60],[x+24,y+60],[x+14,y+72],[x-16,y+72]]);
     rect(c,tangerine,x-9,y+44,23,16);rect(c,bg,x-12,y+42,29,5);rect(c,ink,x+3,y+50,8,6);
   }
   return c;
 }
 for(const [j,k] of variants.entries()){
   const results=frames.map(rate=>{
     let x=0;
     for(let i=0;i<rate;i++)x+=j?120/rate:2;
     return {rate,x};
   });
   data[k]=results;
   png('F08',k,scene(j,24));
 }
 assert(data.after.every(r=>r.x===120));
 pairmovie('F08',25,i=>i===24?800:40,scene);
 metrics('F08',data);
}
