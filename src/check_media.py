"""Decode every published moving image and sound, including delivery formats.
Run from the repository root. The contact sheet in runs/ is a disposable inspection aid.
"""
from pathlib import Path
import json, subprocess, math
import numpy as np
import soundfile as sf
import imageio_ffmpeg
import pyloudnorm as loud
ROOT=Path(__file__).resolve().parents[1]
C=ROOT/'cases'
R=ROOT/'runs'
R.mkdir(exist_ok=True)
FF=imageio_ffmpeg.get_ffmpeg_exe()
def raw(path,*args):
    inputs=['-ignore_loop','1'] if path.suffix=='.gif' else []
    return subprocess.check_output([FF,'-loglevel','error','-xerror',*inputs,'-i',str(path),*args,'-'])
frames={'A06':25,'B04':8,'B06':40,'D03':27,'D04':24,'D05':30,'D06':18,'F08':25}
film={'D03':54,'D04':48,'D05':60,'D06':36}
strip=[]
for fmt,counts in [('gif',frames),('mp4',film)]:
    paths=sorted(C.glob('*/compare.'+fmt))
    assert [p.parent.name for p in paths]==list(counts)
    for p in paths:
        key=p.parent.name
        b=raw(p,'-vf','scale=352:148:force_original_aspect_ratio=decrease,pad=352:148:(ow-iw)/2:(oh-ih)/2',
          '-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo')
        y=np.frombuffer(b,np.uint8).reshape(-1,148,352,3)
        assert len(y)==counts[key] and any(np.any(f!=y[0]) for f in y[1:]),(p.name,len(y))
        print(fmt,key,len(y),'decoded')
        strip.append(np.hstack([y[i] for i in [0,len(y)//3,len(y)*2//3,-1]]))
sheet=np.vstack(strip)
subprocess.run([FF,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',
 f'{sheet.shape[1]}x{sheet.shape[0]}','-i','-','-frames:v','1',str(R/'frames.png')],input=sheet.tobytes(),check=True)
# D04 is synthetic with two shots and an unoccluded meter. Score decoded frames, not the gain array.
b=raw(C/'D04'/'compare.mp4','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo')
frames=np.frombuffer(b,np.uint8).reshape(48,300,872,3)
results={}
for k,start in [('before',0),('after',440)]:
    crop=frames[:,48:,start:start+432,:]
    patch=crop[:,30:46,27:43,:].mean(axis=(1,2,3))
    jumps=np.abs(np.diff(patch))
    # The whole image includes motion and lighting. This number serves only as a control.
    alljumps=np.abs(np.diff(crop.astype(np.int16),axis=0)).mean(axis=(1,2,3))
    results[k]=dict(static_patch_mean=round(float(np.delete(jumps,23).mean()),3),
                    patch_cut=round(float(jumps[23]),3),
                    mixed_motion_mean=round(float(np.delete(alljumps,23).mean()),3))
assert results['after']['static_patch_mean']<results['before']['static_patch_mean'] and results['after']['patch_cut']>65
print('D04 H264',results)
(R/'decoded.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8')
pairs=0
meter=loud.Meter(48000)
for p in sorted(C.glob('C*/metrics.json')):
    data=json.loads(p.read_text())
    for k in ['before','after']:
        x,sr=sf.read(p.with_name(k+'.wav'),always_2d=True)
        assert sr==48000 and x.shape[1]==2 and np.isfinite(x).all() and 0.0001<np.max(np.abs(x))<1
        assert abs(data[k]['seconds']-len(x)/sr)<.00001
        assert abs(data[k]['lufs']-meter.integrated_loudness(x))<.015
        y=np.frombuffer(raw(p.with_name(k+'.mp3'),'-ac','2','-ar','48000','-f','f32le'),'<f4').reshape(-1,2)
        assert abs(len(y)-len(x))<=1152 and np.isfinite(y).all() and .0001<np.max(np.abs(y))<1
        pairs+=1
assert pairs==20
loop,sr=sf.read(C/'C03'/'loop.wav')
long,_=sf.read(C/'C03'/'after.wav')
# The 3.4 s comparison excerpt straddles the wrap of the 8.25 s file.
assert sr==48000 and len(loop)==396000 and len(long)==163200
half=len(long)//2
joined=np.concatenate((loop[-half:],loop[:half]))[1200:-1200]
excerpt=long[1200:-1200]
g=np.vdot(excerpt,joined)/np.vdot(joined,joined)
assert np.max(np.abs(joined*g-excerpt))<2e-6 and g>0
assert np.max(np.abs(loop[0]-loop[-1]))<.005
print('Audio: 20 WAV + 20 MP3, plus loop.')
