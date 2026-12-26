# Cale une voix Fish Audio (texte complet de script.json, un seul fichier) : voice_fish.py fr|de <voix.mp3> <dossier modèles> [vitesse]
import sherpa_onnx as s, soundfile as sf, numpy as np, json, sys, re, difflib, unicodedata, os, subprocess
L,MP3,MD=sys.argv[1:4]; SP=float(sys.argv[4]) if len(sys.argv)>4 else 1; H=os.path.dirname(os.path.abspath(__file__)); W=f'{H}/audio/voice_{L}.wav'; sr=44100
M=MD+'/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/'
subprocess.run(['ffmpeg','-v','error','-y','-i',MP3,'-ac','1','-ar',str(sr),'-af',f'atempo={SP}',W],check=True)
y,_=sf.read(W,dtype='float32'); hop=441; r=np.array([np.sqrt(np.mean(y[i:i+hop]**2)) for i in range(0,len(y)-hop,hop)]); loud=r>np.percentile(r,95)*.05
on=np.where(loud)[0]
# silences longs ramenés à 0,28 s, début et fin rognés
keep=[];i=on[0]-2;end=on[-1]+8
runs=[];k=on[0]
while k<=on[-1]:
    if not loud[k]:
        j=k
        while not loud[j]: j+=1
        if j-k>28: runs.append((k,j))
        k=j
    else: k+=1
segs=[];p=max(0,i)
for a,b in runs: segs.append((p,a+14)); p=b-14
segs.append((p,end)); y=np.concatenate([np.zeros(int(.06*sr),'float32')]+[y[a*hop:b*hop] for a,b in segs]); y*=.1/np.sqrt(np.mean(y[np.abs(y)>.003]**2))
r=np.array([np.sqrt(np.mean(y[i:i+hop]**2)) for i in range(0,len(y)-hop,hop)]); loud=r>.008
rec=s.OfflineRecognizer.from_transducer(M+'encoder.int8.onnx',M+'decoder.int8.onnx',M+'joiner.int8.onnx',M+'tokens.txt',model_type='nemo_transducer',num_threads=4)
norm=lambda w:re.sub(r'\W','',''.join(c for c in unicodedata.normalize('NFD',w.lower()) if not unicodedata.combining(c)))
# fenêtres ~8 s coupées au milieu des silences
sil=[];k=0
while k<len(loud):
    if not loud[k]:
        j=k
        while j<len(loud) and not loud[j]: j+=1
        if j-k>=15: sil.append((k+j)/2*hop/sr)
        k=j
    else: k+=1
dur=len(y)/sr; cuts=[0]
for t in sil:
    if t-cuts[-1]>6: cuts.append(t)
cuts.append(dur); hyp=[]
for a,b in zip(cuts,cuts[1:]):
    z=y[int(a*sr):int(b*sr)]; n=int(len(z)*16000/sr); q=np.interp(np.arange(n)*sr/16000,np.arange(len(z)),z).astype('float32')
    st=rec.create_stream(); st.accept_waveform(16000,np.concatenate([np.zeros(3200,'float32'),q,np.zeros(8000,'float32')])); rec.decode_stream(st); w=[]
    for t,x in zip(st.result.tokens,st.result.timestamps):
        if t.startswith((' ','▁')) or not w: w.append([a+max(0,x-.2),t.strip(' ▁')])
        else: w[-1][1]+=t
    hyp+=[v for v in w if norm(v[1])]; print(f'{a:.1f}-{b:.1f}',' '.join(v[1] for v in w))
ws=[]
for li,line in enumerate(json.load(open(H+'/script.json'))[L]):
    b=0; pre=''
    for k in line.split():
        if k=='|': b+=1
        elif k=='«': pre='« '
        elif not norm(k): ws[-1]['w']+=' '+k
        else: ws.append({'w':pre+k,'l':li,'k':f'{li+1}.{b+1}'}); pre=''
st=[None]*len(ws)
for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,[norm(w['w']) for w in ws],[norm(x[1]) for x in hyp],autojunk=False).get_opcodes():
    if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
        for i,j in zip(range(i1,i2),range(j1,j2)): st[i]=hyp[j][0]
    elif tag=='replace': st[i1]=hyp[j1][0]
    if tag!='equal': print('écart',[w['w'] for w in ws[i1:i2]],[h[1] for h in hyp[j1:j2]])
st[0]=.06; i=0
while i<len(st):
    if st[i] is None:
        j=next((k for k in range(i,len(st)) if st[k] is not None),len(st)); e=st[j] if j<len(st) else dur-.2; p=st[i-1]; c=[len(w['w'])+1 for w in ws[i-1:j]]
        for k in range(i,j): st[k]=p+(e-p)*sum(c[:k-i+1])/sum(c)
    i+=1
beats=[];out=[]
for w,t in zip(ws,st):
    if not beats or beats[-1][0]!=w['k']: beats.append([w['k'],round(t,3)])
    out.append({'w':w['w'],'t':round(t,3),'b':len(beats)-1,'l':w['l']})
y=np.concatenate([y,np.zeros(int(.6*sr),'float32')]); sf.write(W,y,sr); json.dump({'dur':len(y)/sr,'words':out,'beats':beats},open(f'{H}/audio/timing_{L}.json','w'),ensure_ascii=False)
d=np.diff([b[1] for b in beats]+[len(y)/sr]); print(L,'TOTAL',round(len(y)/sr,2),'plan le plus court',beats[d.argmin()][0],round(d.min(),2),'monotone',all(np.diff(st)>0))
