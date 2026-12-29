// Original pixel illustration primitives. No sprite sheet or third-party art.
import {sheet,rect,prng} from './studio.mjs';
export const C={
 k:'#132537',h:'#2f415a',b:'#385989',B:'#508db5',l:'#93c7d3',w:'#fff2d3',s:'#dba879',
 r:'#bb4735',o:'#f57b38',y:'#ffc347',Y:'#ffe88a',e:'#f1a47a',a:'#347c78',t:'#69bcb0',n:'#a5dac2'
};
export function brush(c,colors=C) {
 function f(col,x,y,w=1,h=1){if(w>0&&h>0)rect(c,colors[col]||col,Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function oval(col,cx,cy,rx,ry=rx){
   for(let dy=-ry;dy<=ry;dy++){
    let r=Math.floor((rx+.38)*Math.sqrt(1-(dy/(ry+.42))**2)); f(col,cx-r,cy+dy,2*r+1,1);
   }
 }
 function sl(col,x0,y0,x1,y1){
    let len=Math.max(Math.abs(x0-x1),Math.abs(y1-y0));
    if(!len){f(col,x0,y0);return}
    for(let i=0;i<=len;i++)f(col,x0+(x1-x0)*i/len,y0+(y1-y0)*i/len);
 }
 function star(x,y){f('k',x-2,y-1,5,3);f('k',x-1,y-2,3,5);f('y',x-1,y,3);f('Y',x,y-1,1,3);f('w',x,y)}
 return {f,oval,sl,star};
}
export function bird(frame=0,drift=false){
 const c=sheet(44,44),{f,oval,sl,star}=brush(c);
 const q=frame%8;
 const step=[0,2,4,3,0,-2,-4,-3][q];
 const bob=[0,0,1,0,0,0,1,0][q];
 const y=1+bob;
 // Back foot, front foot, scarf tail and wing move on different phases.
 for (const sign of [-1,1]){
   const x=21+sign*(2+step),u=(sign===1&&q===7||sign===-1&&q===3)?2:0;
   f('k',x-1,33,3,7-u);f('k',x,37-u,6,3);f('r',x,35,1,3-u);f('o',x,38-u,5);
 }
 const flap=[1,0,-1,-1,-2,-1,0,1][q];
 sl('k',6,33,15,28);sl('k',6,34,15,29);sl('k',8,34,15,31);sl('h',8,33,15,29);
 c.save();c.translate(0,y);
 oval('k',20,27,10,9);oval('h',20,26,9,8);oval('k',22,27,8,8);oval('s',23,28,6,6);oval('w',24,27,5,6);
 f('k',3,19+flap,8,5);f('k',6,20+flap,9,5);f('k',10,21+flap,7,5);
 f('o',4,20+flap,6,3);f('y',6,21+flap,7,3);f('y',11,22+flap,7,3);
 sl('r',17,21,26,31);sl('o',16,21,25,31);sl('o',15,21,24,31);
 f('k',21,28,10,7);f('r',22,29,8,5);f('o',22,29,8,2);f('y',25,31,2,2);
 oval('k',15-step*.5,28,5,5);oval('h',15-step*.5,27,4,4);f('b',12-step*.5,26,4);f('b',12-step*.5,28,2);
 // Constant head template positioned relative to the neck, never the full frame.
 oval('k',22,14,10,9);oval('h',22,14,9,8);
 oval('k',23,15,8,7);oval('w',24,16,6,6);f('w',19,14,5,6);
 f('s',20,20,7);f('k',24,14,3,4);f('w',25,14);f('e',22,18,3);
 f('k',29,14,4,7);f('k',32,15,3,5);f('k',35,16,2,4);f('k',37,18,1,2);
 f('r',30,15,2,5);f('y',31,15,2,4);f('o',33,16,2,3);f('y',35,18);f('Y',31,15,2);
 f('k',14,21,13,5);f('o',15,22,11,3);f('y',15,22,11,2);f('Y',23,22,3);
 const alt=drift && [1,2,5,6,7].includes(q);
 const cap=alt?(['b','a','r','h','b','B','h','a'][q]):'b';
 const off=alt?([0,1,-1,0,0,1,-1,1][q]):0;
 c.save();c.translate(off,0);
 f('k',12,6,18,6);f('k',14,4,14,3);f('k',16,3,10);
 f(cap,13,7,16,4);f(cap,15,5,12,2);f(cap,17,4,8);
 f('B',16,5,7);f('B',14,7,3);f('k',19,10,15,3);f('h',23,11,10);
 f('k',11,9,12,3);f('h',12,10,10);
 if(!(alt&&[2,6].includes(q)))star(19,8);
 c.restore();c.restore();
 return c;
}
export function coastal(c,night=false,shift=0){
 const {width:w,height:h}=c.canvas;
 const {f,oval,sl}=brush(c);
 f(night?'#253855':'#96d5d8',0,0,w,h);
 const base=Math.floor(.64*h);
 oval(night?'#ffedbc':'#fff5d3',Math.round(w*.73),Math.round(h*.27),Math.round(h*.113));
 for(let i=0;i<8;i++){
  const offset=((i*43-shift+200*w)%w)-7;
  f(night?'#465577':'#eaf3dc',offset,10+(i*17)%Math.max(12,Math.round(h*.28)),11+i);
 }
 for(let i=0;i<w+22;i+=13){
   const x=i-(shift%13);
   const y=base-6-(i*13)%10;
   f(night?'#23324c':'#6096a3',x,y,14,base-y);
   f(night?'#30405d':'#80b7bc',x+2,y+1,3,base-y-1);
   if(i%2){f(night?'#1e2b43':'#528393',x+4,y-6,3,6);sl(night?'#1e2b43':'#528393',x+5,y-5,x+15,y);}
 }
 f(night?'#28425d':'#459ea7',0,base,w,h-base);
 const rand=prng(408);
 for(let i=0;i<w*.44;i++){
   f(night?'#47607b':'#8ad4c3',rand()*w,base+rand()*(h-base),1+rand()*5);
 }
}
export function pier(c,y,scroll=0){
 const {f}=brush(c);const w=c.canvas.width;
 f('k',0,y,w,30);f('s',0,y+1,w,5);f('w',0,y+1,w);f('r',0,y+6,w);
 for(let i=-62;i<w+62;i+=15){
  const a=i-scroll%15;
  f('r',a,y+2,1,4);f('o',a+3,y+4,6);f('k',a+2,y+2);
  f('h',a+1,y+9,13,4);f('b',a+2,y+9,11);
 }
}
export function diving(ramp){
 const c=sheet(48,44),p={...C,z:ramp[0],i:ramp[1],d:ramp[2],u:ramp[3]};
 const {f,oval,star}=brush(c,p);
 // Shoulder plate and ear cups.
 f('z',6,31,36,8);f('z',10,29,28,11);f('i',7,32,34,5);f('d',10,32,28,3);
 f('z',18,37,13,4);f('i',18,36,13,3);f('u',19,36,10);
 oval('z',23,20,17,16);oval('i',23,20,15,14);oval('d',24,18,14,12);
 oval('u',22,12,10,5);oval('d',24,16,12,6);
 f('z',18,2,12,5);f('i',19,3,10,3);f('u',20,3,6);
 for (const x of [4,38]){
   f('z',x,16,6,11);f('i',x+1,17,4,9);f('u',x+1,17,4,2);f('d',x+1,21,4,2);
 }
 oval('z',25,21,12,12);oval('u',25,20,10,10);oval('i',25,21,9,9);oval('z',25,21,8,8);
 oval('i',26,22,6,6);oval('d',26,24,4,3);f('u',21,16,4,2);f('u',20,18,2,3);f('u',29,24,2);
 for(const x of [11,34]){oval('z',x,34,2);f('u',x,33,1,2)}
 return c;
}
