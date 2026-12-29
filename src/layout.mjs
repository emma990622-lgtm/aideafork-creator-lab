// Read-only measurement. Does not alter either source illustration.
import {PNG} from 'pngjs';
import {readFileSync} from 'node:fs';
import {metrics,gray,round,path,variants} from './studio.mjs';
import assert from 'node:assert/strict';
const region=[.06,.22,.34,.74];
const ink=[16,41,57],text=gray(ink);
const data={ink,region};
for(const key of variants){
 const {data:rgba,width:w,height:h}=PNG.sync.read(readFileSync(path('D01',key+'.png')));
 const [x1,y1,x2,y2]=region.map((v,i)=>Math.round(v*(i%2?h:w)));
 const ratios=[];
 let busy=0;
 for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++){
  const pos=(x+y*w)*4;
  const l=gray(Array.from(rgba.subarray(pos,pos+3)));
  const r=gray(Array.from(rgba.subarray(pos+4,pos+7)));
  const b=gray(Array.from(rgba.subarray(pos+w*4,pos+w*4+3)));
  ratios.push((Math.max(l,text)+.05)/(Math.min(l,text)+.05));
  busy+=Math.max(Math.abs(r-l),Math.abs(b-l))>.12?1:0;
 }
 ratios.sort((a,b)=>a-b);
 data[key]={width:w,height:h,rect_pixels:[x1,y1,x2,y2],samples:ratios.length,below_4_5_pct:round(100*ratios.filter(r=>r<4.5).length/ratios.length,3),min_contrast:round(ratios[0]),p05_contrast:round(ratios[Math.floor(.05*ratios.length)]),strong_edges_pct:round(busy*100/ratios.length,3)};
}
assert(data.before.below_4_5_pct>data.after.below_4_5_pct);
metrics('D01',data);
