"""Audio post-production and checks. Inputs are our own synthetic recordings, never fetched."""
from pathlib import Path
import json, subprocess, math, random, sys, shutil
import numpy as np
import soundfile as sf
import pyloudnorm as pyln
from scipy import signal
import imageio_ffmpeg
BASE=Path(__file__).resolve().parents[1]
FF=imageio_ffmpeg.get_ffmpeg_exe()
SR=48000
meter=pyln.Meter(SR)
def selected(k):return len(sys.argv)==1 or k in sys.argv
def sec(t):return int(round(t*SR))
def rnd(x,k=2):return round(float(x),k)
def db(x):return 20*math.log10(max(float(x),1e-12))
def amp(d):return 10**(d/20)
def rms(x):return db(np.sqrt(np.mean(x*x)))
def peak(x):return float(np.max(abs(x)))
def corr(x):return float(np.corrcoef(x.T)[0,1])
def volume(x):return float(meter.integrated_loudness(x))
def source(name):
    x,sr=sf.read(BASE/'inputs'/'audio'/(name+'.wav'),always_2d=True)
    assert sr==SR and x.shape[1]==2 and np.isfinite(x).all()
    return x
def envelope(x,ms):
    x=x.copy()
    n=sec(.001*ms)
    fade=np.sin(np.linspace(0,np.pi/2,n))[:,None]**2
    x[:n]*=fade
    x[-n:]*=fade[::-1]
    return x
def out(key):
    p=BASE/'cases'/key
    p.mkdir(exist_ok=True,parents=True)
    return p
def dump(k,d):
    (out(k)/'metrics.json').write_text(json.dumps(d,indent=2,allow_nan=False)+'\n',encoding='utf-8')
    print(k,str(d)[:220])
def save(k,name,x,mp=True):
    assert x.shape[1]==2 and .0001<peak(x)<.99 and np.isfinite(x).all(),(name,peak(x))
    path=out(k)/(name+'.wav')
    # Exact copies for unedited takes. Preserve the original WAV format and provenance.
    original={('C01','before'):'harbor-a',('C01','after'):'harbor-b',
              ('C09','before'):'beat',('C10','before'):'signature'}.get((k,name))
    if original:
        shutil.copyfile(BASE/'inputs'/'audio'/(original+'.wav'),path)
    else:
        sf.write(path,x,SR,subtype='PCM_24')
    ref,s=sf.read(path)
    assert s==SR and len(ref)==len(x) and peak(ref-x)<2e-7
    if mp:
        mp3=path.with_suffix('.mp3')
        # Encode into a fresh temporary destination so a partial export never replaces a valid clip.
        from tempfile import TemporaryDirectory
        with TemporaryDirectory(dir=path.parent) as temp:
            tmp=Path(temp)/'play.mp3'
            subprocess.run([FF,'-v','error','-n','-i',str(path),'-map_metadata','-1','-codec:a','libmp3lame','-q:a','2',str(tmp)],check=True)
            raw=subprocess.check_output([FF,'-v','error','-i',str(tmp),'-f','f32le','-ar',str(SR),'-ac','2','-'])
            back=np.frombuffer(raw,dtype='<f4').reshape(-1,2)
            assert abs(len(back)-len(x))<=1152 and np.isfinite(back).all() and peak(back)<1
            tmp.replace(mp3)
    return dict(seconds=rnd(len(x)/SR,5),peak_dBFS=rnd(db(peak(ref))),lufs=rnd(volume(ref)))
def pair(k,x,y,extra):
    stats=dict(before=save(k,'before',x),after=save(k,'after',y))
    for m in stats:
        extra.setdefault(m,{}).update(stats[m])
    dump(k,extra)
def matched_pair(k,x,y,extra,target=.68):
    g=target/max(peak(x),peak(y))
    pair(k,x*g,y*g,dict(extra,common_gain_dB=rnd(db(g))))
tracks=[t+'-'+s for t in ['harbor','bay','dock'] for s in 'ab']
if selected('C01'):
    row={}
    for key in tracks:
        x=source(key)
        levels=[rms(a) for a in np.array_split(x,3)]
        row[key]=dict(thirds_dBFS=list(map(rnd,levels)),lift_over_louder_end_dB=rnd(levels[1]-max(levels[0],levels[2])))
    pair('C01',source('harbor-a'),source('harbor-b'),dict(trials=row))
if selected('C02'):
    a,b=[],[]
    trials=[]
    for key in tracks:
        x=source(key)
        l=volume(x)
        g=min(-23-l,-2-db(peak(x)))
        y=x*amp(g)
        trials.append(dict(track=key,integrated=rnd(l),gain_dB=rnd(g),corrected=rnd(volume(y)),sample_peak_dBFS=rnd(db(peak(y)))))
        # Same 1.75 seconds from each full track. No loudness matching between excerpts.
        a.append(envelope(x[sec(4.25):sec(6)],18))
        b.append(envelope(y[sec(4.25):sec(6)],18))
    def spread(k):return rnd(np.ptp([i[k] for i in trials]))
    pair('C02',np.vstack(a),np.vstack(b),dict(full_tracks=trials,spread_LU=spread('integrated'),corrected_spread_LU=spread('corrected')))
if selected('C03'):
    x=source('shore')
    n=sec(.75)
    theta=np.linspace(0,np.pi/2,n)[:,None]
    join=x[-n:]*np.cos(theta)+x[:n]*np.sin(theta)
    y=np.vstack([x[n:-n],join])
    # One complete wrap starts after the crossfade; both joins are checked.
    def audit(a):
        jump=peak(a[-1]-a[0])
        p=peak(np.diff(a,axis=0))
        return dict(wrap_jump=rnd(jump,8),max_internal_jump=rnd(p,8),loop_sec=rnd(len(a)/SR))
    def around(a):
        return envelope(np.vstack((a[-sec(1.7):],a[:sec(1.7)])),25)
    save('C03','loop',y*.66/peak(y),False)
    assert peak(y[-1]-y[0]) < peak(x[-1]-x[0])
    matched_pair('C03',around(x),around(y),dict(before=audit(x),after=audit(y),fade_in_jump=rnd(peak(join[0]-x[-n-1]),8)))
if selected('C04'):
    raw=source('step')
    offsets=[.245,1.44,2.69,4.035]
    feet=[]
    for pos in offsets:
        piece=envelope(raw[sec(pos):sec(pos+.45)],8)
        feet.append(piece/peak(piece))
    rng=random.Random(33)
    seq=[]
    for _ in range(3):
        bag=list(range(4))
        rng.shuffle(bag)
        if seq and seq[-1]==bag[0]:bag[0],bag[1]=bag[1],bag[0]
        seq+=bag
    def repeated(bag):return sum(a==b for a,b in zip(bag,bag[1:]))
    def steps(bag):
        x=np.zeros((sec(6),2))
        for i,p in enumerate(bag):
            x[sec(i*.5):sec(i*.5+.45)]=feet[p]*.58
        return x
    same=[0]*len(seq)
    assert not repeated(seq)
    pair('C04',steps(same),steps(seq),dict(before=dict(ids=same,adjacent_repeats=repeated(same)),after=dict(ids=seq,adjacent_repeats=repeated(seq)),offsets_s=offsets))
if selected('C05'):
    x=source('dock-b')[sec(3.5):sec(8.5)].copy()
    cue=source('bell')*.088
    k=sec(1.75)
    w=sec(.26)
    tone=np.zeros_like(x)
    tone[k:k+len(cue)]=cue
    f=np.interp(np.arange(len(x)),[0,k-sec(.075),k,k+w,k+w+sec(.36),len(x)-1],[0,0,-9,-9,0,0])
    y=x*(10**(f/20))[:,None]
    sn=lambda music:rnd(rms(tone[k:k+w])-rms(music[k:k+w]))
    assert np.array_equal(x[:k-sec(.075)],y[:k-sec(.075)]) and sn(y)-sn(x)>8.98
    matched_pair('C05',envelope(x+tone,20),envelope(y+tone,20),dict(before=dict(cue_minus_music_dB=sn(x)),after=dict(cue_minus_music_dB=sn(y)),cue_s=1.75))
if selected('C06'):
    clean=source('bell')
    flipped=clean.copy()
    flipped[:,1]*=-1
    def mono(x):return np.repeat(np.mean(x,axis=1,keepdims=True),2,axis=1)
    def audit(x):return dict(stereo_correlation=rnd(corr(x),4),mono_minus_stereo_RMS_dB=rnd(rms(mono(x))-rms(x)))
    assert corr(flipped)<-.75 and corr(clean)>.75
    matched_pair('C06',mono(flipped),mono(clean),dict(before=audit(flipped),after=audit(clean),controlled_polarity_error=True))
if selected('C07'):
    x=source('dock-b')[sec(4.0):sec(6.125)].copy()
    x[:sec(.015)]*=np.linspace(0,1,sec(.015))[:,None]
    y=envelope(x,12)
    y[:sec(.012)]=x[:sec(.012)]
    tail=np.zeros((sec(.3),2))
    def audit(a):return dict(raw_jump_to_silence=rnd(peak(a[-1]),7),transition_dBFS=rnd(db(peak(a[-1]))) if peak(a[-1]) else None)
    pair('C07',np.vstack((x,tail)),np.vstack((y,tail)),dict(before=audit(x),after=audit(y),fade_ms=12))
if selected('C08'):
    x=source('shore')
    sos=signal.butter(4,65,fs=SR,btype='highpass',output='sos')
    y=signal.sosfiltfilt(sos,x,axis=0)
    def audit(a):
        f=np.fft.rfftfreq(len(a),1/SR)
        p=abs(np.fft.rfft(a,axis=0))**2
        def energy(lo,hi):return float(p[(f>=lo)&(f<hi)].sum())
        return dict(below_60_pct=rnd(100*energy(0,60)/p.sum(),3),lo=energy(0,60),mid=energy(300,5000))
    a,b=audit(x),audit(y)
    d=dict(before=dict(below_60_pct=a['below_60_pct']),after=dict(below_60_pct=b['below_60_pct']))
    for band in ['lo','mid']:d[band+'_energy_change_dB']=rnd(10*np.log10(b[band]/a[band]),4)
    assert d['lo_energy_change_dB']<-10 and abs(d['mid_energy_change_dB'])<.1
    matched_pair('C08',envelope(x,20),envelope(y,20),d,target=.56)

if selected('C09'):
    # Leave all generated timings intact. Accentuate the first pulse of each bar.
    a=source('beat')
    def attacks(x):
        rms5=np.sqrt(np.mean(x.reshape(-1,240,2)**2,axis=(1,2)))
        hits=signal.find_peaks(np.r_[0,rms5,0],distance=70,prominence=rms5.max()*.24)[0]-1
        return hits*.005
    onset=attacks(a)
    assert len(onset)==16
    b=a.copy()
    for n in range(16):
        block=b[n*sec(.5):(n+1)*sec(.5)]
        factor=(.61 if n%4==0 else .29)/peak(block)
        ramps=np.ones(len(block))
        edge=sec(.02)
        ramps[-edge:]=np.linspace(1,0,edge)
        block*=1+(factor-1)*ramps[:,None]
    def audit(x):
        env=attacks(x)
        assert len(env)==16
        hit_level=[rms(block[:sec(.10)]) for block in np.split(x,16)]
        lift=[rnd(hit_level[i]-max(hit_level[i+1:i+4])) for i in range(0,16,4)]
        return dict(peak_ms=[round(t*1000) for t in env],max_error_to_120_ms=rnd(1000*np.max(np.abs(env-np.arange(16)*.5))),downbeat_minus_loudest_other_dB=lift)
    pair('C09',a,b,dict(before=audit(a),after=audit(b)))
if selected('C10'):
    x=source('signature')
    pitches=[440,523.251,659.255,880]
    targets=[0,.6,1.2,1.8]
    def note_starts(x):
        # These are energy-threshold times near four known notes. This is not a polyphonic transcriber.
        freqs,t,st=signal.stft(x.mean(axis=1),fs=SR,nperseg=2400,noverlap=2160,nfft=4800)
        starts=[]
        for f in pitches:
            energy=np.max(np.abs(st[np.abs(freqs-f)<=16]),axis=0)
            starts.append(float(t[np.flatnonzero(energy>=energy.max()*.25)[0]]))
        return starts
    y=np.zeros_like(x)
    single=x[sec(.273):sec(.505)]
    for f,t in zip(pitches[:3],targets[:3]):
        # One original single note supplies the first three isolated attacks.
        out_note=signal.resample_poly(single,440,round(f),axis=0)
        out_note=envelope(out_note,12)
        y[sec(t):sec(t)+len(out_note)]=out_note*(.305/peak(out_note))
    final=envelope(x[sec(1.257):sec(2.657)],12)
    y[sec(1.8):]=final
    def audit(src):
        starts=note_starts(src)
        err_ms=[round((a-b)*1000) for a,b in zip(starts,targets)]
        return dict(attack_ms=[round(t*1000) for t in starts],error_ms=err_ms,mean_abs_ms=rnd(np.mean(np.abs(err_ms))))
    first=audit(x)
    last=audit(y)
    assert last['mean_abs_ms']<first['mean_abs_ms']
    pair('C10',x,y,dict(before=first,after=last,reference_times=targets,frequencies=pitches))
