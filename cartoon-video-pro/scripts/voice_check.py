"""Does the narration sound alive or flat? Measures the voice itself, line by line.

  python voice_check.py PROJECT        needs PROJECT/voice.wav and words.json (made by voice.py)
Compare with the reference numbers in references/voice-reference.md. A number cannot hear acting: always listen too.
"""
import json, sys, numpy as np, soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
P = Path(sys.argv[1]); a, sr = sf.read(P / 'voice.wav'); a = a if a.ndim == 1 else a.mean(1)
W = json.load(open(P / 'words.json')); x = resample_poly(a, 1, max(1, round(sr / 16000))); sr = sr / max(1, round(sr / 16000)); hop = int(.01 * sr); n = int(.04 * sr)
F = np.lib.stride_tricks.sliding_window_view(np.pad(x, (0, n)), n)[::hop][:len(x) // hop]
rms = np.sqrt((F ** 2).mean(1)); db = 20 * np.log10(rms + 1e-9); loud = db > np.percentile(db, 95) - 28
lo, hi = int(sr / 420), int(sr / 70); G = F - F.mean(1, keepdims=True); N = 2 ** int(np.ceil(np.log2(2 * n)))
ac = np.fft.irfft(np.abs(np.fft.rfft(G * np.hanning(n), N)) ** 2)[:, :hi + 1]; w = np.fft.irfft(np.abs(np.fft.rfft(np.hanning(n), N)) ** 2)[:hi + 1]
ac = ac / (ac[:, :1] + 1e-12) / (w / w[0]); k = ac[:, lo:hi].argmax(1) + lo; v = loud & (ac[np.arange(len(k)), k] > .6)
st = np.where(v, 12 * np.log2(sr / k / 100), np.nan)
med = np.nanmedian(st); st[np.abs(st - med) > 15] = np.nan
L = []; cur = []
for i, (t, s) in enumerate(W):  # one phrase = up to a sentence end, at least 4 words
    cur.append((t, s))
    if t[-1:] in '.?!' and len(cur) >= 4 or i == len(W) - 1:
        e = W[i + 1][1] if i + 1 < len(W) else len(x) / sr; L.append((cur[0][1], e, cur)); cur = []
rows = []
for s, e, c in L:
    q = slice(int(s * 100), int(e * 100)); z = st[q][~np.isnan(st[q])]; sp = loud[q].sum() / 100
    if len(z) < 12 or sp < .4: continue
    syl = sum(max(1, len(__import__('re').findall(r'[aeiouy]+', t.lower().rstrip('.,?!e')))) for t, _ in c)
    rows.append((s, np.median(z) - med, np.percentile(z, 90) - np.percentile(z, 10), 20 * np.log10(np.sqrt((rms[q][loud[q]] ** 2).mean())), syl / sp, ' '.join(t for t, _ in c)))
R = np.array([r[1:5] for r in rows]); base = np.median(R[:, 2])
if '--lines' in sys.argv:
    for r in rows: print(f'{r[0]:6.1f}s  pitch {r[1]:+5.1f}  melody {r[2]:4.1f}  loud {r[3]-base:+5.1f} dB  {r[4]:3.1f} syl/s  {r[5][:70]}')
z = st[~np.isnan(st)]; gaps = np.diff(np.flatnonzero(np.diff(np.r_[0, loud, 0]))) [1::2] / 100; gaps = gaps[gaps > .25]
print(f'overall melody {np.percentile(z,95)-np.percentile(z,5):.1f} semitones | line to line: pitch sd {R[:,0].std():.2f}, loudness sd {R[:,2].std():.2f} dB, speed sd {R[:,3].std():.2f} syl/s | {len(gaps)/len(x)*sr*60:.0f} pauses/min, median {np.median(gaps) if len(gaps) else 0:.2f} s')
ps, ls = R[:, 0].std(), R[:, 2].std()
if ps < 1.2: print(f'FAIL flat: every line sits at the same pitch ({ps:.2f}; the reference has 4.9, a flat film had 0.6). Mark feelings in script.txt or record again')
elif ps < 2.5: print('WARN some life, but far from the reference. Give neighbouring lines opposite feelings, or record with ElevenLabs')
if ls < .6: print('WARN every line is equally loud: add a whisper and a shout')
if not len(gaps): print('WARN no pauses: add silence before each reveal')
sys.exit(int(ps < 1.2))
