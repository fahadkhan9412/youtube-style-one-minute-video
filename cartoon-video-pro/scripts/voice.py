"""Make or import the voice track, tighten pauses, fit the length, and time every word.

  python voice.py PROJECT                          narrate PROJECT/script.txt
  python voice.py PROJECT --input voice.mp3        use a supplied recording
  options: --target 60   final video length in seconds (speeds up, never slows down)
           --voice am_fenrir  --speed 1.12   (am_fenrir and am_puck are the liveliest; am_michael, am_adam, am_onyx sound flat)
Writes voice.wav, words.json ([[word, second], ...]) and meta.json ({"dur": seconds}).
"""
import argparse, json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
ROOT = Path(__file__).resolve().parent.parent; M = ROOT / 'models'; SR = 48000
ap = argparse.ArgumentParser(); ap.add_argument('project'); ap.add_argument('--input'); ap.add_argument('--target', type=float)
ap.add_argument('--voice', default='am_fenrir'); ap.add_argument('--speed', type=float, default=1.12); o = ap.parse_args()
P = Path(o.project); raw = P / 'raw.wav'
ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)

if o.input:
    ff('-i', o.input, '-ac', 1, '-ar', SR, raw)
else:
    # a line may start with stage directions: [slow] [fast] [soft] [loud] [voice=af_heart] [pause=0.6] (pause AFTER the line), combined: [slow pause=0.7]
    from kokoro_onnx import Kokoro
    k = Kokoro(str(M / 'kokoro-v1.0.onnx'), str(M / 'voices-v1.0.bin')); out = []; eleven = []
    for line in filter(None, map(str.strip, (P / 'script.txt').read_text(encoding='utf8').splitlines())):
        m = re.match(r'\[([^\]]+)\]\s*(.*)', line); tags = m[1].split() if m else []; text = m[2] if m else line
        kv = dict(t.split('=', 1) for t in tags if '=' in t); bad = [t for t in tags if '=' not in t and t not in ('slow', 'fast', 'soft', 'loud')] + [t for t in kv if t not in ('voice', 'pause')]
        if bad: sys.exit(f'unknown direction {bad} in: {line}')
        gap = float(kv.get('pause', .16)); v = kv.get('voice', o.voice)
        if text:
            a, sr = k.create(text, voice=v, speed=o.speed * (.84 if 'slow' in tags else 1.13 if 'fast' in tags else 1), lang='en-gb' if v[0] == 'b' else 'en-us')
            a = np.asarray(a).squeeze(); on = np.flatnonzero(np.abs(a) > .012); a = a[max(0, on[0] - 600):on[-1] + 1400]
            a = a * (.13 / max(1e-4, np.sqrt((a[np.abs(a) > .012] ** 2).mean()))) * (.68 if 'soft' in tags else 1.18 if 'loud' in tags else 1)  # equal loudness for every speaker, then the direction
            a = np.where(np.abs(a) > .9, np.sign(a) * .9, a)
            out.append(a)
        out.append(np.zeros(int(gap * sr)) if out else np.zeros(1))
        say = {'slow': '[slowly]', 'fast': '[excited]', 'soft': '[whispers]', 'loud': '[shouting]'}
        if text: eleven.append(('NEW SPEAKER: ' if 'voice' in kv else '') + ' '.join([say[t] for t in tags if t in say] + [text]) + (' [pause]' if gap >= .4 else ''))
    (P / 'elevenlabs.txt').write_text('\n\n'.join(eleven), encoding='utf8')  # same directions as audio tags, for people who record with ElevenLabs v3
    sf.write(raw, resample_poly(np.concatenate(out), SR, sr), SR)

# 1. recordings only (the built-in narrator keeps the pauses you directed): shorten pauses: a long gap keeps 0.14 s + 20 % of itself, so rhythm survives but dead air goes
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(raw), '-af', 'silencedetect=n=-38dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
S = [] if not o.input else [max(0, float(x)) for x in re.findall(r'silence_start: (-?[\d.]+)', log)]; E = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
a, _ = sf.read(raw); total = len(a) / SR; E += [total] * (len(S) - len(E)); out = []; p = 0.0; fade = int(.008 * SR)
for s, e in zip(S, E):
    if e > total - .05: total = min(total, s + .12); break
    keep = min(e - s, .14 + .2 * (e - s)) if s > .05 else .05
    m = s + keep * .55; seg = a[int(p * SR):int(m * SR)].copy()
    if len(seg) > fade: seg[-fade:] *= np.linspace(1, 0, fade)
    out.append(seg); p = m + (e - s) - keep
out.append(a[int(p * SR):int(total * SR)]); x = np.concatenate(out); L = len(x) / SR

# 2. fit the target length (1.3 s stays free for the closing shot)
tempo = max(1.0, L / (o.target - 1.3)) if o.target else 1.0
if tempo > 1.18: print(f'WARN needs {tempo:.2f}x speed; above 1.18x sounds rushed. Cut words from the script or raise --target.')
tight = P / 'tight.wav'; sf.write(tight, x, SR); ff('-i', tight, '-af', f'atempo={tempo:.5f},adelay=150', '-ar', SR, P / 'voice.wav'); tight.unlink(); raw.unlink()
a, _ = sf.read(P / 'voice.wav'); dur = o.target or round(len(a) / SR + 1.4, 1); json.dump({'dur': dur}, open(P / 'meta.json', 'w'))

# 3. time every word
import sherpa_onnx
D = next(M.glob('sherpa-onnx-nemo-parakeet*'))
r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=str(D / 'encoder.int8.onnx'), decoder=str(D / 'decoder.int8.onnx'), joiner=str(D / 'joiner.int8.onnx'), tokens=str(D / 'tokens.txt'), num_threads=4, model_type='nemo_transducer')
x = resample_poly(a, 1, 3).astype('float32'); words = []; pos = 0
while pos < len(x):  # the recogniser takes about 30 s at a time: cut long recordings at the quietest moment
    end = len(x)
    if end - pos > 28 * 16000:
        lo = pos + 18 * 16000; win = 3200
        e = np.convolve(x[lo:pos + 28 * 16000] ** 2, np.ones(win), 'valid'); end = lo + int(e.argmin()) + win // 2
    s = r.create_stream(); s.accept_waveform(16000, x[pos:end]); r.decode_stream(s); new = True
    for tok, t in zip(s.result.tokens, s.result.timestamps):
        if tok[0] in ' \u2581' or new: words.append([tok.strip(' \u2581'), round(t + pos / 16000, 2)]); new = False
        else: words[-1][0] += tok
    pos = end
json.dump(words, open(P / 'words.json', 'w'), ensure_ascii=False)
print(f'voice {len(a)/SR:.1f}s  tempo {tempo:.2f}x  video {dur}s'); print(' '.join(f'{w}@{t}' for w, t in words))
