"""Sprecherspur mit Piper (Stimme: Thorsten, CC0). python3 stimme.py <modell.onnx> <ordner>"""
import sys,json,re,wave,numpy as np,pathlib
from piper import PiperVoice,SynthesisConfig
v=PiperVoice.load(sys.argv[1]);out=pathlib.Path(sys.argv[2]);SR=v.config.sample_rate
md=(pathlib.Path(__file__).parent.parent/'skripte.md').read_text()
for n,block in enumerate(re.split(r'^## .*$',md,flags=re.M)[1:],1):
    t=.35;parts=[np.zeros(int(t*SR),np.int16)];cues=[]
    for line in block.strip().split('\n'):
        for s in re.findall(r'[^.?!]+[.?!]',line):
            s=s.strip();a=np.concatenate([c.audio_int16_array for c in v.synthesize(s,SynthesisConfig(length_scale=1.0,noise_scale=.6,noise_w_scale=.7))])
            k=np.where(np.abs(a)>250)[0];a=a[max(0,k[0]-400):k[-1]+900]
            d=len(a)/SR;cues.append([round(t,3),round(t+d,3),s]);gap=.2
            parts+=[a,np.zeros(int(gap*SR),np.int16)];t+=d+gap
        parts.append(np.zeros(int(.28*SR),np.int16));t+=.28
    x=np.concatenate(parts);w=wave.open(str(out/f'v{n}.wav'),'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes(x.tobytes());w.close()
    (out/f'v{n}.json').write_text(json.dumps(cues,ensure_ascii=False));print(n,round(t,1));[print('  ',*c) for c in cues]
