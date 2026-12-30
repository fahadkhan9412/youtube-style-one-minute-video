import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt,resample_poly
sr=48000;N=60*sr;rg=np.random.default_rng(4)
T={x['id']:max(0,x['start']-.1) for x in json.load(open('t.json'))};T['hook']=0
def env(n,a,d):t=np.arange(n)/sr;return np.minimum(1,t/a)*np.exp(-t/d)
def f(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'hp',fs=sr,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'lp',fs=sr,output='sos'),x)
    return x
def add(b,x,t,g=1):
    i=int(t*sr);
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.45,br=6):
    n=int(d*2.2*sr);t=np.arange(n)/sr;return sum(np.sin(2*np.pi*hz(m)*k*t)*np.exp(-t*(2.2+k*br*.5)/d*.8)/k**1.3 for k in range(1,7))*np.minimum(1,t/.004)
def piano(ms,d=.22):
    return sum(pluck(m,d,3) for m in ms)/len(ms)
# --- swing noir bed
M=np.zeros(N);bpm=138;b=60/bpm
prog=[('Am',45,[57,60,64,67]),('Am',45,[57,60,64,66]),('Dm',38,[57,60,62,65]),('Dm',38,[57,60,62,65]),('E7',40,[56,59,62,64]),('E7',40,[56,59,62,65]),('Am',45,[57,60,64,69]),('E7',40,[56,59,62,64])]
walk={'Am':[0,3,7,10],'Dm':[0,3,7,9],'E7':[0,4,7,10]}
mel=[(0,76),(1.67,75),(2,76),(3,72),None,(0,74),(.67,72),(1,69),(2.67,68),None,(0,71),(1,74),(2.67,77),None,(0,76),(1,72),(2,69)]
lic=[[(0,76),(.67,75),(1,76),(2.67,72)],[],[(0,74),(.67,72),(1,69)],[(2,69),(2.67,72),(3,74)],[(0,76),(1,74),(1.67,71)],[(2.67,68)],[(0,69),(.67,72),(1,76)],[]]
nb=int(60/b)+1
for k in range(nb):
    bar=k//4;q=k%4;n,r,c=prog[bar%8];t=k*b
    if t>58.6:break
    add(M,pluck(r+walk[n][q]-(0 if r<45 else 12)+ (12 if r<41 else 0) ,.5,5),t,.42)
    h=f(rg.standard_normal(int(.09*sr)),6500)*env(int(.09*sr),.001,.022);add(M,h,t,.05 if q%2==0 else .11)
    if q%2:add(M,h,t+b*.67,.05)
    if q in(1,3):add(M,piano(c),t+(b*.67 if bar%2 else 0),.30)
    if q==0 and bar>=1:
        for o,m in lic[bar%8]:add(M,pluck(m,.35,2),t+o*b,.14)
add(M,piano([45,57,60,64,69],1.1),58.75,.8)
# --- fx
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
h=dict(letter=15.1-.4,train=38.32-1.0,silence=41.6,again=50.6-2.75)
for t in (.95,2.6,4.8,7.4,8.7,9.25,9.45,9.65,9.85,10.05,10.25,13.3,13.9,14.1,14.3,18.0,22.6,24.3,27.1,27.9,28.1,29.1,32.05,36.95,48.5,49.7,50.7,54.7):Pop(t)
for t in (6.38,15.95,25.45,43.55,52.4,57.55):Thud(t+.1)
for t in (5.85,12.5,16.88,17.08,17.28,44.25,49.45,54.45):Whoosh(t,.3)
import re
for t in [float(x) for x in re.findall(r'^sh\(([\d.]+)',open('shots.js').read(),re.M)][1:]:Whoosh(t-.12,.15,.28)
for t in (32.1,37.75,57.7):Ching(t,.2)
Bell(29.95);Bell(33.9);Clang(55.1);Clang(52.35,.18)
for k in range(9):
    n=int(.07*sr);add(X,f(rg.standard_normal(n),300,2500)*env(n,.002,.02),53.4+k*.13,.4)
# pen scratch
for i in range(5):
    n=int(.13*sr);add(X,f(rg.standard_normal(n),2500,7000)*np.sin(np.linspace(0,np.pi,n))*(.6+.4*np.sin(np.arange(n)/sr*2*np.pi*22)),h['letter']+.4+i*.15,.09)
# train
t0=38.32;end=41.6
for i in range(40):
    t=t0+i*.17
    if t>end-.1:break
    n=int(.13*sr);add(X,f(rg.standard_normal(n),200,1600)*env(n,.005,.04),t,.3 if i%4==0 else .15)
n=int(.85*sr);u=np.arange(n)/sr;add(X,sum(np.sin(2*np.pi*q*u+.5*np.sin(2*np.pi*6*u)) for q in(622,740,932))/3*np.minimum(1,u/.05)*np.minimum(1,(.85-u)/.2),t0+.1,.13)
# phone bell
n=int(.8*sr);u=np.arange(n)/sr;ph=(np.sin(2*np.pi*1250*u)+np.sin(2*np.pi*1560*u))*(.5+.5*np.sign(np.sin(2*np.pi*22*u)))*np.minimum(1,(.8-u)/.1);add(X,f(ph,hi=4000),45.9-.0,.05)
# police whistle
for k in(0,.55):
    n=int(.42*sr);u=np.arange(n)/sr;add(X,np.sin(2*np.pi*2350*u+3*np.sin(2*np.pi*32*u))*np.minimum(1,u/.02)*np.minimum(1,(.42-u)/.05),h['again']+2.75+k,.1)
for i in range(12):
    n=int(.06*sr);add(X,f(rg.standard_normal(n),hi=900)*env(n,.001,.015),h['again']+2.7+i*.165,.5)
vo,vs=sf.read('uvo.wav');vo=resample_poly(vo,sr,vs);V=np.zeros(N);V[:min(N,len(vo))]=vo[:N];V=f(V,75)
V*=.62/np.percentile(np.abs(V[np.abs(V)>.02]),97)
e=np.sqrt(np.maximum(0,sosfilt(butter(1,4,fs=sr,output='sos'),V**2)));duck=1-.5*np.clip(e/.12,0,1)
M=f(M,hi=5500);M*=.085/np.sqrt((M**2).mean())
dl=int(.011*sr);wet=np.zeros((N,2));
for a,gn in((1301,.25),(2503,.18),(4007,.12),(6101,.08)):
    wet[a:,0]+=M[:-a]*gn;wet[a+317:,1]+=M[:-a-317]*gn
mu=M*duck
y=np.stack([V*1+mu+X*.75]*2,1)+wet*duck[:,None]*.8
y=np.tanh(y*.5);y[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr))[:,None]
sf.write('mix.wav',y*.93,sr);print('ok',np.abs(y).max())
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
m=np.abs(V)>.03;print('VO',db(V[m]),'music under VO',db(mu[m]),'fx',db(X*.75),'raw peak',np.abs(V+mu+X*.75).max(),'frac>0.8',(np.abs(V+mu+X*.75)>.8).mean())
