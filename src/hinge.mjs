import {loadImage,sheet,pairmovie} from './studio.mjs';
const frames=await Promise.all(['before','after'].map(folder=>Promise.all(
 Array.from({length:13},(_,i)=>loadImage('runs/hinge/'+folder+'/'+String(i).padStart(2,'0')+'.png'))
)));
pairmovie('A06',25,i=>i===12?650:i===24?450:80,(j,i)=>{
 const f=frames[j][i<=12?i:24-i];
 const c=sheet(f.width,f.height);c.drawImage(f,0,0);return c;
})
