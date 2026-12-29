import {sheet,rect,title,box,prng,metrics,png,chosen,variants,round,gray,pairmovie,brief,scale,poly,disk,line} from './studio.mjs';
import {brush,bird,coastal,pier,C} from './pier.mjs';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
const cream='#f9f1df',ink='#132e40',sea='#196d73',teal='#65e5c3',orange='#f27a4d';
const clamp=(x,low=0,high=1)=>Math.max(low,Math.min(high,x));
function animation(id,frames,fps,preview,step,drawer) {
 const dir='runs/motion/'+id;mkdirSync(dir,{recursive:true});
 for(let i=0;i<frames;i++){
    const a=drawer(0,i),b=drawer(1,i);
    const w=a.canvas.width,h=a.canvas.height;
    const c=sheet(w*2+8,h+48,ink);
    assert.equal(w,b.canvas.width);assert.equal(h,b.canvas.height);
    title(c,'A   /   BEFORE',20,25,15,'#ffcb94');
    title(c,'B   /   AFTER',w+28,25,15,teal);
    for(const [j,f] of [a,b].entries()){
     c.drawImage(f.canvas,j*(w+8),48);
     if(i===preview)png(id,variants[j],f);
    }
    title(c,id+'    '+String(i+1).padStart(2,'0')+' / '+frames,w*2-14,25,13,cream,'normal','right');
    writeFileSync(dir+'/'+String(i).padStart(3,'0')+'.png',c.canvas.toBuffer('image/png'));
 }
 writeFileSync(dir+'/movie.json',JSON.stringify({id,frames,fps})+'\n');
 pairmovie(id,Math.ceil(frames/step),1000*step/fps,(j,i)=>drawer(j,i*step));
}
if(chosen('D02')){
 const L=.232;
 // Use three intentionally similar-luminance signals. Find nearest green channel.
 const opts=[[226,0,59],[31,0,92],[87,0,232]];
 const levels=opts.map(([r,_,b])=>{
   const gs=Array.from({length:17},(_,v)=>Array.from({length:256},(_,g)=>[r+v-8,g,b])).flat();
   return gs.sort((a,b)=>Math.abs(gray(a)-L)-Math.abs(gray(b)-L))[0];
 });
 const Y=levels.map(a=>Math.round(255*(1.055*(gray(a)**(1/2.4))-.055)));
 const data={rgb:levels,neutral_byte:Y};
 function badge(c,x,y,k,col,j){
   disk(c,ink,x,y,62);disk(c,cream,x,y,54);disk(c,col,x,y,48);
   if(!j)return;
   c.lineCap='round';c.lineJoin='round';
   if(k===0){line(c,ink,x-17,y-17,x+17,y+17,11);line(c,ink,x-17,y+17,x+17,y-17,11)}
   if(k===1){line(c,ink,x-20,y,x-6,y+14,11);line(c,ink,x-6,y+14,x+22,y-16,11)}
   if(k===2){rect(c,ink,x-17,y-21,12,42);rect(c,ink,x+5,y-21,12,42)}
 }
 for(const [j,name] of variants.entries()){
  const c=sheet(720,532,cream);
  title(c,'Pier signals',36,42,30);title(c,'COLOR',36,90,15,sea);
  title(c,'LUMINANCE ONLY',36,310,15,sea);
  const signatures=[];
  for(let i=0;i<3;i++){
   const x=136+i*222;
   badge(c,x,175,i,'rgb('+levels[i].join(',')+')',j);
   title(c,['Closed','Open','Wait'][i],x,260,20,ink,'bold','center');
   badge(c,x,406,i,'rgb('+[Y[i],Y[i],Y[i]].join(',')+')',j);
   const p=c.getImageData(x-28,378,56,56).data;
   signatures.push(Buffer.from(p).toString('hex'));
  }
  data[name]={distinct_gray_centers:new Set(signatures).size};
  png('D02',name,c);
 }
 assert.deepEqual([data.before.distinct_gray_centers,data.after.distinct_gray_centers],[1,3]);
 metrics('D02',data);
}
if(chosen('D03')){
 const random=prng(419);
 const jitter=Array.from({length:54},(_,i)=>[0,1].map(()=>i<6||i>=35?0:(2*random()-1)*3.9*Math.exp(-(i-6)/13)));
 const data={};
 const tracks=variants.map((key,j)=>{
    let accumulated=[0,0];
    const offsets=jitter.map(p=>p.map((v,k)=>j?v:(accumulated[k]+=v)));
    const ends=offsets.at(-1);
    data[key]={rendered_end_offset_px:ends.map(Math.round),final_distance_px:round(Math.hypot(...ends)),position_error:round(j?0:Math.hypot(...ends))};
    return offsets;
 });
 function shot(j,i){
    const [dx,dy]=tracks[j][i].map(Math.round);
    const c=sheet(112,77,C.k);c.save();c.translate(dx-20,dy-20);
    const bg=sheet(152,117);coastal(bg);pier(bg,85,0);c.drawImage(bg.canvas,0,0);
    c.drawImage(bird().canvas,54,45);c.restore();
    const {f}=brush(c);
    for(const a of [-1,1]){f('k',59+a*6,40,4);f('k',61,38+a*7,1,4)}
    f('r',61,40);
    return scale(c,4);
 }
 assert(data.after.position_error===0&&data.before.position_error>1);
 metrics('D03',data);
 animation('D03',54,30,43,2,shot);
}
if(chosen('D04')){
 const N=48;
 const d=[0,1,-.3,-.65,.42,.26,-.9,.76,-.48,-.05,.4,-.35];
 const gains=Array.from({length:N},(_,i)=>1+.095*d[i%d.length]);
 const track={base:[],measured:[],before:[],after:[],cut:24};
 const shutters=[];
 for(let i=0;i<N;i++){
   const level=i<24?160:81;
   track.base.push(level);
   track.measured.push(Math.round(level*gains[i]));
 }
 const median=xs=>xs.sort((x,y)=>x-y)[Math.floor(xs.length/2)];
 // Meter a stable patch independent of moving water. A declared edit point is an absolute boundary.
 for(let i=0;i<N;i++){
   const floor=i<24?0:24;
   const win=track.measured.slice(Math.max(floor,i-3),Math.min(i+4,floor+24));
   const center=median(win);
   const factor=center/track.measured[i];
   shutters.push([gains[i],gains[i]*factor]);
 }
 function boat(c,x,y){
    c.save();c.translate(x,y);
    poly(c,'#132d44',[[-53,0],[53,0],[29,25],[-32,25]]);
    rect(c,'#db7741',-49,1,98,5);rect(c,'#efd69a',-28,-30,46,30);
    rect(c,ink,-20,-22,27,15);rect(c,'#b4d9c5',-17,-20,12,11);
    rect(c,'#bb482e',-34,-37,60,9);rect(c,ink,-18,-51,6,14);
    rect(c,cream,-16,-52,18,6);disk(c,cream,28,3,9);disk(c,ink,28,3,5);c.restore()
 }
 function shot(j,i){
   const night=i>=24,t=i%24;
   const c=sheet(432,252,night?'#243851':'#92bec6');
   disk(c,night?'#a6bbc2':'#ffda99',332,68,39);
   const far=night?'#1f3147':'#6a97a8';
   for(let n=0;n<16;n++){
     const h=24+(17*n)%38;
     rect(c,far,n*29-6,149-h,26,h+5);
     rect(c,night?'#daae6f':'#e5d4ae',n*29,157-h,7,8);
   }
   rect(c,night?'#233950':'#387e88',0,150,432,120);
   for(let n=0;n<36;n++)rect(c,night?'#395271':'#6ea6a8',(n*37+t)%432,156+n*17%96,11+(n%6)*4,2);
   boat(c,128+t*6,183+Math.sin(t*.24)*3);
   const value=track.measured[i];
   const L=track.base[i];rect(c,'rgb('+[L,L,L].join(',')+')',22,25,26,26);
   const buf=c.getImageData(0,0,432,252);
   for(let k=0;k<buf.data.length;k+=4)for(let z=0;z<3;z++)buf.data[k+z]=Math.round(buf.data[k+z]*shutters[i][j]);
   c.putImageData(buf,0,0);
   const actual=c.getImageData(28,35,1,1).data[0];
   track[variants[j]][i]=actual;
   title(c,'REF '+actual,58,39,13,'#ffffff');
   return c;
 }
 animation('D04',N,24,6,2,shot);
 for(const key of variants){
    const a=track[key];
    track[key+'_mean_step']=round(a.reduce((sum,n,i)=>sum+(i&&i!==24?Math.abs(n-a[i-1]):0),0)/46);
    track[key+'_cut']=a[23]-a[24];
 }
 assert(track.after_mean_step<track.before_mean_step&&track.after_cut>50);
 metrics('D04',track);
}

if(chosen('D05')){
 const data=brief('impact').map(x=>{
  const raw=x.data;
  const sum=a=>a.warning+a.swing+a.briefHold+a.recovery;
  const projected={...raw,recovery:40-raw.warning-raw.swing-raw.briefHold};
  const pass=a=>a.warning>=18&&a.swing>=3&&a.swing<=6&&a.briefHold>=2&&a.briefHold<=4&&a.recovery>0&&sum(a)===40;
  return {seed:x.seed,variant:x.variant,raw,frames:sum(raw),passes:pass(raw),projected,corrected_pass:pass(projected)};
 });
 const schedules=[data[0].raw,data[1].projected];
 assert(data.filter(x=>x.variant==='brief').every(x=>x.corrected_pass));
 function shot(j,i){
  const {warning,swing,briefHold,recovery}=schedules[j];
  const f=i-6,t=f-warning-swing,loop=warning+swing+briefHold+recovery;
  const c=sheet(440,282,ink);
  for(let p=0;p<12;p++){rect(c,'#204154',p*40-18,0,36,232);rect(c,'#25475a',p*40-18,94,36,120)}
  for(let p=0;p<14;p++)rect(c,'#d68a55',p*35,217,32,16);
  const x=133,y=135,r=160;
  const warn=f>=0&&f<warning;
  const phase=f<0||f>=loop?'IDLE':warn?'WIND-UP':t<0?'SWING':t<briefHold?'HIT':'RETURN';
  let a=-.68;
  if(warn)a-=.36*Math.sin(f/warning*Math.PI*.5);
  else if(t<0&&f>=0)a=-1.04+1.04*Math.pow(1+t/swing,2);
  else if(t>=0&&t<briefHold)a=0;
  else if(t>=briefHold&&f<loop)a=-.68*(1-(1-(t-briefHold)/recovery)**3);
  box(c,'#0f2334',68,y-16,93,98);
  box(c,'#ba6343',112,123,42,96);
  box(c,'#e1a756',262,183,63,35,6);
  if(warn||phase==='SWING'){
    box(c,orange,232,210,120,7,3);
    poly(c,orange,[[281,117],[305,117],[293,133]]);
    title(c,'!',293,99,40,'#ffce74','bold','center');
  }
  c.save();c.translate(x,y);c.rotate(a);
  box(c,'#925534',-10,-10,180,20,8);box(c,'#e3a360',-10,-10,180,9,4);
  box(c,'#e0be75',r-25,-44,50,92,6);
  box(c,'#20686b',r-27,-33,54,66,4);
  rect(c,'#7ecfc0',r-16,-33,6,65);
  disk(c,ink,r,0,12);disk(c,'#c3975b',r,0,6);
  disk(c,ink,0,0,23);disk(c,'#f3c56d',0,0,13);
  c.restore();
  if(t>=0&&t<6){
   for(let e=0;e<6;e++){
    let ang=Math.PI+.22+e*.53;
    let rad=30+t*9;
    line(c,cream,293+Math.cos(ang)*rad,182+Math.sin(ang)*rad,293+Math.cos(ang)*(rad+12),182+Math.sin(ang)*(rad+12),4);
   }
  }
  title(c,phase,18,25,14,phase==='WIND-UP'?'#ffcb8c':cream);
  title(c,String(warning)+' f  /  '+loop+' f',422,25,15,cream,'bold','right');
  const tracks=[warning,swing,briefHold,recovery];
  let p=20;
  for(let k=0;k<4;k++){
    rect(c,[orange,'#eac372',cream,'#54979e'][k],p,251,tracks[k]*10,10);p+=tracks[k]*10;
  }
  if(f>=0&&f<=40)rect(c,'#ffffff',20+f*10,245,3,23);
  return c;
 }
 metrics('D05',{trials:data,preview:schedules});
 animation('D05',60,60,16,2,shot);
}
if(chosen('D06')){
 const rng=prng(904);
 const seeds=Array.from({length:84},()=>[rng(),rng(),rng(),rng(),rng()]);
 const per=[[],[]];
 function shot(j,i){
  const c=sheet(420,270,ink),x=210,y=130;
  for(let r=0;r<12;r++)line(c,'#22465a',0,24*r,420,24*r);
  for(let r=0;r<18;r++)line(c,'#22465a',24*r,0,24*r,270);
  disk(c,'#27475c',x,y,70);
  const m=sheet(420,270);
  for(const [a,b,d,e,g] of seeds){
   const t=(i-e*5)/28;
   if(t<0||t>=1)continue;
   const angle=a*2*Math.PI;
   const radius=(j?66:5)+(36+68*b)*(1-(1-t)**2);
   const px=x+radius*Math.cos(angle);
   const py=y+radius*Math.sin(angle)+44*t*t;
   m.save();m.translate(px,py);m.rotate(angle+5*t+g*.3);
   const len=19*(1-t)+6;
   const height=11*(1-t)+3;
   rect(m,d>.55?'#ffb855':d>.27?'#ff7d4d':'#ffe9a7',-len/2,-height/2,len,height);
   m.restore();
  }
  const target=sheet(420,270);
  target.drawImage(bird(i%8).canvas,x-55,y-55,110,110);
  const actor=target.getImageData(0,0,420,270).data;
  const particle=m.getImageData(0,0,420,270).data;
  let cover=0,total=0;
  for(let p=3;p<actor.length;p+=4)if(actor[p]>=128){total++;cover+=Number(particle[p]>=128)}
  const rate=100*cover/total;
  per[j][i]=round(rate,3);
  c.drawImage(target.canvas,0,0);c.drawImage(m.canvas,0,0);
  rect(c,ink,0,240,420,30);
  title(c,'84 SPARKS',14,256,14,cream);
  title(c,rate.toFixed(1)+'% covered',406,256,14,teal,'bold','right');
  return c;
 }
 animation('D06',36,30,5,2,shot);
 const audit=a=>({peak_pct:Math.max(...a),mean_pct:round(a.reduce((x,y)=>x+y)/a.length),coverage:a});
 const result={before:audit(per[0]),after:audit(per[1]),particle_budget:84};
 assert(result.before.peak_pct>result.after.peak_pct);metrics('D06',result);
}
if(chosen('D07')){
 const trials=brief('dialogue').map(({data:{label},variant,seed})=>{
   const width=Array.from(label).reduce((n,c)=>n+(/[A-Z]/.test(c)?8:/[a-z]/.test(c)?7:/\d/.test(c)?6:4),0);
   const pass=width<=106&&/\brepair\b/i.test(label)&&/\b8\b/.test(label)&&/^[\x20-\x7e]+$/.test(label);
   return {seed,variant,label,width,pass}
 });
 for(const [j,name] of variants.entries()){
   const c=sheet(640,350,cream);
   title(c,'Pier workshop',34,44,25);
   title(c,'SHELLS   12',597,44,18,sea,'bold','right');
   box(c,'#dae8db',30,85,580,175);
   c.drawImage(bird().canvas,56,92,158,158);
   title(c,'Ferry repair',245,130,25,ink);
   box(c,sea,244,167,242,68);
   title(c,trials[j].label,365,201,23,'#fff7e7','bold','center');
   title(c,'Label budget    '+trials[j].width+' / 106 units',36,303,18,ink,'normal');
   title(c,trials[j].pass?'PASS':'CHECK PRICE',596,303,15,trials[j].pass?sea:'#8d452d','bold','right');
   png('D07',name,c);
 }
 metrics('D07',{trials});
}
