import sherpa_onnx,soundfile as sf,json,glob
from scipy.signal import resample_poly
D='../asr/sherpa-onnx-nemo-parakeet_tdt_transducer_110m-en-36000-int8/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',joiner=D+'joiner.int8.onnx',tokens=D+'tokens.txt',num_threads=4,model_type='nemo_transducer')
a,sr=sf.read('chk.wav');a=resample_poly(a,1,3).astype('float32')
s=r.create_stream();s.accept_waveform(16000,a);r.decode_stream(s);W=[]
for k,t in zip(s.result.tokens,s.result.timestamps):
    if k[0] in' ▁' or not W:W.append([k.strip(' ▁'),round(t,2)])
    else:W[-1][0]+=k
json.dump(W,open('w2.json','w'));print(len(a)/16000);print(' '.join(f'{w}@{t}' for w,t in W))
