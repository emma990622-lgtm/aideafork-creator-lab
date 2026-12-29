import {sheet,title,rect,line,png,variants,chosen} from './studio.mjs';
import {readFileSync} from 'node:fs';
const tags=[
 ['Cue direction','0 / 4 / 8 seconds','A louder middle?'],
 ['Playback level','six 1.75 s excerpts','Each full song to -23 LUFS'],
 ['Shore loop','join at 1.7 s','equal-power overlap'],
 ['Wooden pier','one step every 0.5 s','four takes in shuffled bags'],
 ['Chime over music','cue at 1.75 s','music only, -9 dB'],
 ['Mono fold-down','same two-channel chime','one polarity error removed'],
 ['Cut to silence','last 12 milliseconds','fade to zero'],
 ['Wave rumble','log frequency bands','65 Hz high-pass'],
 ['Downbeat','120 BPM · 4 bars','emphasise first pulse'],
 ['Four notes','A4 · C5 · E5 · A5','set attacks by time']
];
for(let n=1;n<=10;n++){
 const id='C'+String(n).padStart(2,'0');
 if(!chosen(id))continue;
 const m=JSON.parse(readFileSync('cases/'+id+'/metrics.json'));
 for(const [j,k] of variants.entries()){
   const d=JSON.parse(readFileSync('runs/audio/'+id+'/'+k+'.json'));
   const c=sheet(800,426,'#102b3d'),ink='#faf3dd',soft='#aac1c8',p=j?'#61dfc0':'#f5a66c';
   const [name,source,fix]=tags[n-1];
   title(c,id+'  /  '+(j?'AFTER':'BEFORE'),34,32,16,p);
   title(c,name,34,75,31,ink);
   title(c,source,766,75,18,soft,'normal','right');
   const x=95,w=664,baseline=319;
   const Y=a=>baseline-187*(1+Math.min(0,Math.max(-72,a))/72);
   for(let i=0;i<=4;i++){
     const y=Y(-i*18);
     line(c,'#345064',x,y,x+w,y);
     title(c,i?String(-i*18):'0 dB',x-12,y,15,soft,'normal','right');
   }
   const z=n===8?d.bands:d.peaks;
   z.forEach((a,i)=>{
     const pos=x+w*i/z.length;
     const col=n===8?p:'#507484';
     rect(c,col,pos,Y(a),w/z.length+.22,baseline-Y(a));
     if(n!==8)rect(c,p,pos,Y(d.rms[i]),w/z.length+.2,baseline-Y(d.rms[i]));
   });
   const mark=(v,txt,show=true,align='center')=>{
     const xx=x+v*w;
     if(show)line(c,ink,xx,124,xx,319,1.7);
     title(c,txt,xx,341,14,ink,'normal',align);
   };
   if(n===8){
     for(const v of [10,65,500,3000,12000])mark(Math.log(v/5)/Math.log(4000),v+' Hz',v===65);
   }else{
     mark(0,'0',false,'left');mark(1,d.seconds+' s',false,'right');
     if(n===1){mark(1/3,'4 s');mark(2/3,'8 s')}
     if(n===2)for(let i=1;i<=5;i++)mark(i/6,String(1.75*i));
     if(n===3)mark(.5,'loop');
     if(n===4)for(let i=1;i<12;i++)mark(i/12,(i+1).toString());
     if(n===5)mark(1.75/d.seconds,'cue');
     if(n===9)for(let i=1;i<=3;i++)mark(i/4,'bar '+(i+1));
     if(n===10)for(let i=1;i<=3;i++)mark(i*.6/d.seconds,(i*.6).toFixed(1)+' s');
     if(n===7)mark(2.125/d.seconds,'cut',true,'right');
   }
   const val=[
     Math.round(m.trials?.['harbor-'+(j?'b':'a')]?.lift_over_louder_end_dB*100)/100+' dB vs. louder end',
     (j?m.corrected_spread_LU:m.spread_LU)+' LU range',
     'Jump '+m[k].wrap_jump,
     m[k].adjacent_repeats+' adjacent repeats',
     m[k].cue_minus_music_dB+' dB cue / bed',
     m[k].mono_minus_stereo_RMS_dB+' dB mono vs. stereo',
     'Last sample '+m[k].raw_jump_to_silence,
     m[k].below_60_pct+'% below 60 Hz',
     'First beat leads in '+(m[k].downbeat_minus_loudest_other_dB||[]).filter(v=>v>0).length+' / 4 bars',
     'Mean error '+m[k].mean_abs_ms+' ms'
   ][n-1];
   title(c,val,34,389,19,p);
   title(c,n===8?'RMS per frequency band':'RMS + peak  /  dBFS',765,389,15,soft,'normal','right');
   png(id,k,c);
   if(d.trace){
      const zoom=sheet(800,402,'#102b3d'),xx=i=>75+i*675/d.trace.length;
      const max=n===3?.12:.25;
      const yy=v=>218-121*v/max;
      title(zoom,id+'   /   '+k.toUpperCase()+'   /   WAVEFORM',45,40,18,p);
      for(const l of [0,max,-max]){
        line(zoom,'#486071',75,yy(l),750,yy(l));
        title(zoom,l.toFixed(2),63,yy(l),12,ink,'normal','right');
      }
      line(zoom,'#efc987',xx(d.mark),77,xx(d.mark),340,1.5);
      for(let t=1;t<d.trace.length;t++)line(zoom,p,xx(t-1),yy(d.trace[t-1]),xx(t),yy(d.trace[t]),1.9);
      title(zoom,'-'+(d.mark/48)+' ms',74,368,15,soft);
      title(zoom,'0',xx(d.mark),368,15,ink,'normal','center');
      title(zoom,'+'+((d.trace.length-d.mark)/48)+' ms',749,368,15,soft,'normal','right');
      title(zoom,'Channel '+(d.channel+1)+'   /   48 kHz',749,40,15,soft,'normal','right');
      png(id,k+'-detail',zoom);
   }
 }
}
