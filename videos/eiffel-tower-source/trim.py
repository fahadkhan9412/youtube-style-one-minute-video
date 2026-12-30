import re,subprocess,soundfile as sf,numpy as np
o=subprocess.run('ffmpeg -hide_banner -i user.wav -af silencedetect=n=-38dB:d=0.2 -f null -',shell=True,capture_output=True,text=True).stderr
S=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',o)];E=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
a,sr=sf.read('user.wav');out=[];p=0
for s,e in zip(S,E):
    d=e-s;s=max(0,s)
    if e>len(a)/sr-.05: out.append(a[int(p*sr):int((s+.12)*sr)]);p=None;break
    k=min(d,.14+.2*d); cut=(d-k); m=s+k*.55
    seg=a[int(p*sr):int(m*sr)].copy();f=int(.008*sr);seg[-f:]*=np.linspace(1,0,f);out.append(seg);p=m+cut
if p is not None: out.append(a[int(p*sr):])
x=np.concatenate(out);L=len(x)/sr;r=max(1,L/58.7);print('orig',len(a)/sr,'trimmed',L,'tempo',r)
sf.write('tr.wav',x,sr);subprocess.run(f'ffmpeg -v error -y -i tr.wav -af atempo={r:.5f},adelay=150 -ar 48000 uvo.wav',shell=True)
