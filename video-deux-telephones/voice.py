# Voix off (Supertonic 3, local) + minutage mot à mot (Parakeet v3). Usage: voice.py fr|de <dossier modèles>
import sherpa_onnx as s, soundfile as sf, numpy as np, json, sys, re, difflib, unicodedata, os
L,MD=sys.argv[1],sys.argv[2]; H=os.path.dirname(os.path.abspath(__file__))
D=MD+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; M=MD+'/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/'
SP={'fr':.98,'de':.98}[L]; SID=3; GAP=.17
tts=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(*[D+x for x in('duration_predictor.int8.onnx','text_encoder.int8.onnx','vector_estimator.int8.onnx','vocoder.int8.onnx','tts.json','unicode_indexer.bin','voice.bin')]),num_threads=2)))
rec=s.OfflineRecognizer.from_transducer(M+'encoder.int8.onnx',M+'decoder.int8.onnx',M+'joiner.int8.onnx',M+'tokens.txt',model_type='nemo_transducer',num_threads=2)
norm=lambda w:re.sub(r'\W','',''.join(c for c in unicodedata.normalize('NFD',w.lower()) if not unicodedata.combining(c)))
def asr(y,sr):
    n=int(len(y)*16000/sr); z=np.interp(np.arange(n)*sr/16000,np.arange(len(y)),y).astype('float32')
    st=rec.create_stream(); st.accept_waveform(16000,np.concatenate([np.zeros(3200,'float32'),z,np.zeros(8000,'float32')])); rec.decode_stream(st); w=[]
    for t,x in zip(st.result.tokens,st.result.timestamps):
        if t.startswith((' ','▁')) or not w: w.append([max(0,x-.2),t.strip(' ▁')])
        else: w[-1][1]+=t
    return [q for q in w if norm(q[1])]
def score(ws,h): return difflib.SequenceMatcher(None,''.join(map(norm,ws)),''.join(norm(x[1]) for x in h)).ratio()
out=[];words=[];beats=[];t0=.08;sr=tts.sample_rate
for li,line in enumerate(json.load(open(H+'/script.json'))[L]):
    toks=line.split(); ws=[];bi=[];b=0
    for k in toks:
        if k=='|': b+=1
        elif not norm(k): 
            if ws and k in'»?:': ws[-1]+=' '+k
        else: ws.append(('« ' if len(ws)and toks[toks.index(k)-1]=='«' else '')+k); bi.append(b)
    text=re.sub(r'[«»„“] ?','',line.replace(' |','')).replace(' ,',',').replace(' :',',')
    best=None
    for tr in range(4):
        g=s.GenerationConfig(); g.sid=SID; g.speed=SP; g.num_steps=14+tr*3; g.extra={'lang':L}
        a=tts.generate(text,g); y=np.array(a.samples,'float32')
        on=np.where(np.abs(y)>.004)[0]; y=y[max(0,on[0]-int(.02*sr)):on[-1]+int(.06*sr)]
        h=asr(y,sr); sc=score(ws,h)
        if best is None or sc>best[0]: best=(sc,y,h)
        if sc>.985: break
    sc,y,h=best; y=y*np.minimum(1,np.arange(len(y))[::-1]/(sr*.03)); y*=.1/np.sqrt(np.mean(y**2)); dur=len(y)/sr
    st=[None]*len(ws)
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,[norm(w) for w in ws],[norm(x[1]) for x in h]).get_opcodes():
        if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
            for i,j in zip(range(i1,i2),range(j1,j2)): st[i]=h[j][0]
        elif tag=='replace': st[i1]=h[j1][0]
    st[0]=0.; i=0
    while i<len(st):
        if st[i] is None:
            j=next((k for k in range(i,len(st)) if st[k] is not None),len(st)); e=st[j] if j<len(st) else dur-.1; p=st[i-1]
            c=[len(w)+1 for w in ws[i-1:j]]; 
            for k in range(i,j): st[k]=p+(e-p)*sum(c[:k-i+1])/sum(c)
        i+=1
    print(li,round(sc,2),round(dur,2),' '.join(x[1] for x in h))
    last=-1
    for i,w in enumerate(ws):
        if bi[i]!=last: beats.append([f'{li+1}.{bi[i]+1}',round(t0+st[i],3)]); last=bi[i]
        words.append({'w':w,'t':round(t0+st[i],3),'b':len(beats)-1,'l':li})
    out+= [y,np.zeros(int(GAP*sr),'float32')]; t0+=dur+GAP
v=np.concatenate([np.zeros(int(.08*sr),'float32')]+out+[np.zeros(int(.6*sr),'float32')])
sf.write(f'{H}/audio/voice_{L}.wav',v,sr); json.dump({'dur':len(v)/sr,'words':words,'beats':beats},open(f'{H}/audio/timing_{L}.json','w'),ensure_ascii=False)
print(L,'TOTAL',len(v)/sr)
