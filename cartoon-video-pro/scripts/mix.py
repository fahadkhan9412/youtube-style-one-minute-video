"""Mix voice + generated music + sound effects, then join with silent.mp4.

  python mix.py PROJECT [--mood noir|bright|tense] [--music-file song.mp3] [--out final.mp4]
Reads voice.wav, meta.json, sfx.json (written by "render.js check").
"""
import argparse,json,subprocess
from pathlib import Path
import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
ap=argparse.ArgumentParser();ap.add_argument('project');ap.add_argument('--mood',default='noir',choices=['noir','bright','tense']);ap.add_argument('--music-file');ap.add_argument('--out',default='final.mp4');o=ap.parse_args()
PR=Path(o.project);DUR=json.load(open(PR/'meta.json'))['dur'];J=json.load(open(PR/'sfx.json'))
sr=48000;N=int(DUR*sr);rg=np.random.default_rng(4)
def env(n,a,d):t=np.arange(n)/sr;return np.minimum(1,t/a)*np.exp(-t/d)
def f(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'hp',fs=sr,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'lp',fs=sr,output='sos'),x)
    return x
def add(b,x,t,g=1):
    i=int(t*sr)
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.45,br=6):
    n=int(d*2.2*sr);t=np.arange(n)/sr;return sum(np.sin(2*np.pi*hz(m)*k*t)*np.exp(-t*(2.2+k*br*.5)/d*.8)/k**1.3 for k in range(1,7))*np.minimum(1,t/.004)
def piano(ms,d=.22):
    return sum(pluck(m,d,3) for m in ms)/len(ms)

# ---------- music: walking bass, off-beat chords, brushed hats, small melody licks
MOOD=dict(
 noir=(138,[(45,[0,3,7,10],[57,60,64,67]),(45,[0,3,7,10],[57,60,64,66]),(38,[0,3,7,9],[57,60,62,65]),(38,[0,3,7,9],[57,60,62,65]),(40,[0,4,7,10],[56,59,62,64]),(40,[0,4,7,10],[56,59,62,65]),(45,[0,3,7,10],[57,60,64,69]),(40,[0,4,7,10],[56,59,62,64])],[69,72,74,75,76]),
 bright=(132,[(48,[0,4,7,9],[60,64,67,69]),(45,[0,3,7,10],[60,64,67,69]),(41,[0,4,7,9],[60,65,67,69]),(43,[0,4,7,10],[59,62,65,67])],[72,74,76,79,81]),
 tense=(112,[(38,[0,0,7,0],[62,65,69]),(38,[0,0,7,0],[62,65,69]),(34,[0,0,7,0],[62,65,70]),(33,[0,0,7,0],[61,64,69])],[74,73,69,65,62]))
M=np.zeros(N)
if o.music_file:
    subprocess.run(['ffmpeg','-v','error','-y','-stream_loop','-1','-i',o.music_file,'-t',str(DUR),'-ac','1','-ar',str(sr),str(PR/'_m.wav')],check=True);a,_=sf.read(PR/'_m.wav');M[:len(a)]=a[:N];(PR/'_m.wav').unlink()
else:
    bpm,prog,scale=MOOD[o.mood];b=60/bpm
    for k in range(int(DUR/b)):
        bar,q=divmod(k,4);root,walk,ch=prog[bar%len(prog)];t=k*b
        if t>DUR-1.4:break
        add(M,pluck(root+walk[q]+(0 if root>40 else 12)-(12 if root>44 else 0),.5,5),t,.42)
        h=f(rg.standard_normal(int(.09*sr)),6500)*env(int(.09*sr),.001,.022);add(M,h,t,.05 if q%2==0 else .11)
        if q%2:add(M,h,t+b*.67,.05);add(M,piano(ch),t+(b*.67 if bar%2 else 0),.30)
        if q==0 and bar%2==0:
            for i in range(3):add(M,pluck(int(rg.choice(scale)),.35,2),t+b*(i+rg.choice([0,.67])),.14)
    root,_,ch=prog[0];add(M,piano([root]+ch,1.1),DUR-1.25,.8)
# ---------- sound effects
X=np.zeros(N)
def Pop(t,g=.3):
    n=int(.11*sr);u=np.arange(n)/sr;add(X,np.sin(2*np.pi*(380*u+2600*u*u))*env(n,.002,.035),t,g)
def Whoosh(t,g=.3,d=.4):
    n=int(d*sr);x=f(rg.standard_normal(n),500,3500)*np.sin(np.linspace(0,np.pi,n))**2;add(X,x,t,g)
def Thud(t,g=.7):
    n=int(.35*sr);u=np.arange(n)/sr;add(X,np.sin(2*np.pi*(55*u+9*(1-np.exp(-u*25))))*env(n,.001,.09)+.35*f(rg.standard_normal(n),hi=1800)*env(n,.001,.025),t,g)
def Ching(t,g=.2):
    for dt,fr in((0,2093),(.08,2794)):
        n=int(.7*sr);u=np.arange(n)/sr;add(X,sum(np.sin(2*np.pi*fr*k*u)/k for k in(1,2.76,5.4))*env(n,.001,.16),t+dt,g)
def Clang(t,g=.5):
    n=int(1.1*sr);u=np.arange(n)/sr;add(X,sum(np.sin(2*np.pi*q*u) for q in(182,411,713,1130,1810))/5*env(n,.001,.25),t,g);Thud(t,.6)
def Bell(t,g=.2):
    n=int(.8*sr);u=np.arange(n)/sr;add(X,np.sin(2*np.pi*1568*u)*env(n,.001,.2)+.4*np.sin(2*np.pi*3136*u)*env(n,.001,.1),t,g)

def Noise(t,n,d,lo,hi,dec,g):
    m=int(d*sr);add(X,f(rg.standard_normal(m),lo,hi)*env(m,.003,dec),t,g)
def Scribble(t,g=.1):
    for i in range(5):
        n=int(.13*sr);add(X,f(rg.standard_normal(n),2500,7000)*np.sin(np.linspace(0,np.pi,n)),t+i*.15,g)
def Train(t,g=.3):
    for i in range(18):Noise(t+i*.17,0,.13,200,1600,.04,g if i%4==0 else g/2)
    n=int(.85*sr);u=np.arange(n)/sr;add(X,sum(np.sin(2*np.pi*q*u+.5*np.sin(2*np.pi*6*u)) for q in(622,740,932))/3*np.minimum(1,u/.05)*np.minimum(1,(.85-u)/.2),t+.1,g*.45)
def Phone(t,g=.05):
    n=int(.8*sr);u=np.arange(n)/sr;add(X,f((np.sin(2*np.pi*1250*u)+np.sin(2*np.pi*1560*u))*(.5+.5*np.sign(np.sin(2*np.pi*22*u)))*np.minimum(1,(.8-u)/.1),hi=4000),t,g)
def Whistle(t,g=.1):
    for k in(0,.55):
        n=int(.42*sr);u=np.arange(n)/sr;add(X,np.sin(2*np.pi*2350*u+3*np.sin(2*np.pi*32*u))*np.minimum(1,u/.02)*np.minimum(1,(.42-u)/.05),t+k,g)
def Run(t,g=.5):
    for i in range(7):Noise(t+i*.165,0,.06,None,900,.015,g)
def Press(t,g=.4):
    for i in range(8):Noise(t+i*.13,0,.07,300,2500,.02,g)
KIT=dict(pop=(Pop,.3),thud=(Thud,.7),whoosh=(Whoosh,.3),ching=(Ching,.2),ding=(Bell,.2),clang=(Clang,.5),scribble=(Scribble,.1),train=(Train,.3),phone=(Phone,.05),whistle=(Whistle,.1),run=(Run,.5),press=(Press,.4))
for t in J['cuts']:Whoosh(t-.12,.15,.28)          # every cut gets a quiet swish
for e in J['fx']:
    if e['type'] not in KIT:raise SystemExit(f"unknown fx {e['type']}; choose from {', '.join(KIT)}")
    fn,g=KIT[e['type']];fn(e['t'],g*e.get('gain',1))
# ---------- balance: voice first, music ducks about 15 dB under it
vo,vs=sf.read(PR/'voice.wav');assert vs==sr;V=np.zeros(N);V[:min(N,len(vo))]=vo[:N];V=f(V,75);V*=.62/np.percentile(np.abs(V[np.abs(V)>.02]),97)
e=np.sqrt(np.maximum(0,sosfilt(butter(1,4,fs=sr,output='sos'),V**2)));duck=1-.5*np.clip(e/.12,0,1)
M=f(M,hi=None if o.music_file else 5500);M*=.085/(np.sqrt((M**2).mean())+1e-9);mu=M*duck;wet=np.zeros((N,2))
for a,gn in((1301,.25),(2503,.18),(4007,.12),(6101,.08)):wet[a:,0]+=M[:-a]*gn;wet[a+317:,1]+=M[:-a-317]*gn
y=np.tanh((np.stack([V+mu+X*.75]*2,1)+wet*duck[:,None]*.8)*.5);y[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr))[:,None]
sf.write(PR/'mix.wav',y,sr);on=np.abs(V)>.03;db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print(f'voice is {db(V[on])-db(mu[on]):.0f} dB above the music')
if (PR/'silent.mp4').exists():
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(PR/'silent.mp4'),'-i',str(PR/'mix.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-2:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-t',str(DUR),'-movflags','+faststart',str(PR/o.out)],check=True);print('wrote',PR/o.out)
else:print('mix.wav ready; run "render.js video" and then this again to get the final mp4')
