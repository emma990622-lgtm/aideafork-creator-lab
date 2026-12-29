// Shared renderer for original drawings. Run from the repository root.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import enc from 'gifenc';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const {GIFEncoder,applyPalette,quantize}=enc;
export {createCanvas,loadImage};
export const chosen=id=>!process.argv[2]||process.argv.slice(2).includes(id);
export function sheet(w,h,color) {
 const cv=createCanvas(w,h), c=cv.getContext('2d');
 c.imageSmoothingEnabled=false;
 if(color){c.fillStyle=color;c.fillRect(0,0,w,h)}
 return c;
}
export const brief=key=>JSON.parse(readFileSync('inputs/briefs/'+key+'.json','utf-8')).attempts;
export const title=(c,msg,x,y,size,color='#122b38',weight='bold',align='left')=>{
 c.font=weight+' '+size+'px Arial, sans-serif';c.textBaseline='middle';c.fillStyle=color;c.textAlign=align;c.fillText(msg,x,y)
};
export const rect=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
export function disk(c,col,x,y,r){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
export function line(c,col,x0,y0,x1,y1,w=1){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()
}
export function poly(c,col,p){c.fillStyle=col;c.beginPath();for (const [i,[x,y]] of p.entries())(i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
export function box(c,col,x,y,w,h,r=10){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
export function path(id,name) { const d=join('cases',id);mkdirSync(d,{recursive:true});return join(d,name) }
export const metrics=(id,m)=>writeFileSync(path(id,'metrics.json'),JSON.stringify(m,null,2)+'\n');
export function png(id,name,c){writeFileSync(path(id,name+'.png'),c.canvas.toBuffer('image/png'))}
export const colors=arr=>new Set(Array.from(arr).map(String)).size;
export function scale(c,f){
 const w=c.canvas.width,h=c.canvas.height;
 const t=sheet(w*f,h*f);
 t.drawImage(c.canvas,0,0,w*f,h*f);return t;
}
export function prng(seed){
 let x=seed>>>0;
 return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}
}
export function movie(id,name,count,ms,draw){
 const gif=GIFEncoder();
 for(let i=0;i<count;i++){
  const c=draw(i);
  const {width:w,height:h}=c.canvas;
  const rgba=c.getImageData(0,0,w,h).data;
  const palette=quantize(rgba,256);
  const index=applyPalette(rgba,palette);
  assert(index.length===w*h);
  const delay=typeof ms==='function'?ms(i):ms;
  gif.writeFrame(index,w,h,{palette,delay,repeat:0});
 }
 gif.finish();writeFileSync(path(id,name+'.gif'),gif.bytes());
}
export function pairmovie(id,count,ms,draw){
 const t=draw(0,0),{width:w,height:h}=t.canvas;
 movie(id,'compare',count,ms,i=>{
  const c=sheet(2*w+6,h+34,'#122b38');
  for(let j=0;j<2;j++){
   const x=j*(w+6);const frame=draw(j,i);
   c.drawImage(frame.canvas,x,34);
   title(c,j?'B    AFTER':'A    BEFORE',x+16,18,14,j?'#90edc3':'#ffcf8c');
  }
  return c;
 });
}
export const variants=['before','after'];
export const round=(x,n=2)=>Number(x.toFixed(n));
export function gray(srgb){const l=srgb.slice(0,3).map(q=>q/255).map(q=>q<=.04045?q/12.92:((q+.055)/1.055)**2.4);return l[0]*.2126+l[1]*.7152+l[2]*.0722}
export function strips(id,c){const {width,height}=c.canvas;return Array.from(c.getImageData(0,0,width,height).data)}
