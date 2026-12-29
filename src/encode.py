"""Export small silent MP4 comparisons at their measured simulation rates.
Scan short WAVs for the display renderer. No network or external binaries required.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
import imageio_ffmpeg
BASE=Path(__file__).resolve().parents[1]
ff=imageio_ffmpeg.get_ffmpeg_exe()
wanted=sys.argv[1:]
for key in ['D03','D04','D05','D06']:
    if wanted and key not in wanted:continue
    folder=BASE/'runs'/'motion'/key
    job=json.loads((folder/'movie.json').read_text(encoding='utf-8'))
    target=BASE/'cases'/key/'compare.mp4'
    subprocess.run([ff,'-loglevel','error','-y','-framerate',str(job['fps']),'-i',str(folder/'%03d.png'),
        '-frames:v',str(job['frames']),'-map_metadata','-1','-an','-pix_fmt','yuv420p','-movflags','faststart',
        '-c:v','libx264','-threads','3','-preset','medium','-crf','16',str(target)],check=True)
    n,dur=imageio_ffmpeg.count_frames_and_secs(str(target))
    assert n==job['frames'] and abs(dur-n/job['fps'])<.05,(n,dur)
    print(key,n,dur)
for key in ['C%02d'%i for i in range(1,11)]:
    if wanted and key not in wanted:continue
    for name in ('before','after'):
        path=BASE/'cases'/key/(name+'.wav')
        x,sr=sf.read(path)
        def db(x):return round(20*np.log10(np.maximum(1e-6,x)),4)
        peaks=[db(np.abs(q).max()) for q in np.array_split(x,420)]
        energy=[db(np.sqrt(np.mean(q*q))) for q in np.array_split(x,420)]
        f=np.fft.rfftfreq(len(x),1/sr)
        p=np.sum(np.abs(np.fft.rfft(x,axis=0))**2,axis=1)/len(x)**2
        marks=np.geomspace(5,20000,121)
        bands=[db(np.sqrt(p[(f>=a)&(f<b)].sum())) for a,b in zip(marks,marks[1:])]
        peak=round(float(np.max(np.abs(x))),6)
        out=BASE/'runs'/'audio'/key
        out.mkdir(exist_ok=True,parents=True)
        data=dict(max_sample=peak,seconds=len(x)/sr,peaks=peaks,rms=energy,bands=bands)
        if key in ('C03','C07'):
            midpoint=round((1.7 if key=='C03' else 2.125)*sr)
            channel=0 if key=='C03' else 1  # same channel, selected by the larger jump in the original
            left,right=(144,144) if key=='C03' else (816,240)
            data.update(trace=x[midpoint-left:midpoint+right,channel].tolist(),mark=left,channel=channel)
        (out/(name+'.json')).write_text(json.dumps(data)+'\n',encoding='utf-8')
