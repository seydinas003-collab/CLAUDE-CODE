"""script.txt + words.json -> audio/voice.wav + timing.js (plans, repères, sous-titres)"""
import re,json,subprocess as sp,numpy as np,difflib,wave,pathlib
H=pathlib.Path(__file__).parent;A=H.parent/'audio';SR=44100;W=json.loads((A/'words.json').read_text())
def load(n):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(A/(n+'.mp3')),'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
ones='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();tens='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n<20:return[ones[n]]
    if n<100:return[tens[n//10]]+([ones[n%10]] if n%10 else[])
    if 1900<n<2000:return num(19)+num(n%100)
    if n<1000:return[ones[n//100],'hundred']+(num(n%100) if n%100 else[])
    return num(n//1000)+['thousand']+(num(n%1000) if n%1000 else[])
def norm(w):
    w=w.lower().replace(',','').replace('%',' percent').replace('tons','tonnes').replace('meter','metre').replace('-',' ')
    o=[]
    for q in re.findall(r"[a-z']+|\d+",w):o+=num(int(q)) if q.isdigit() else[q]
    return o
# découpe des autres voix : (fichier, début, fin, gain dB) dans l'ordre des répliques
def w(n,i):return W[n][i]
def lines(n,groups):
    r=[];i=0
    for g in groups:r.append((n,max(0,W[n][i][1]-.06),W[n][i+g-1][2]+.18));i+=g
    return r
OTHER={'G':[('nana0',0,W['nana0'][3][2]+.2)]*1,'V':lines('voss',[14,9,14,12]),'C':lines('coat0',[3,4,7]),'I':[('iffy0',0,1.25)],'B':[('brick',0,9)]}
OTHER['G']=[OTHER['G'][0],('nana0',W['nana0'][4][1]-.05,W['nana0'][6][2]+.15),OTHER['G'][0],OTHER['G'][0]]
GAIN={'V':-18,'G':-17,'C':-18,'I':-19,'B':-16,'N':-18}
def lvl(x,db):
    e=np.sqrt(np.convolve(x**2,np.ones(4410)/4410,'same'));r=np.sqrt((x[e>e.max()*.1]**2).mean());return x*10**(db/20)/r
def trim(x):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');k=np.where(e>.006)[0];return x[max(0,k[0]-1500):k[-1]+3500]
# pauses ajoutées (s) AVANT le plan
PAUSE=dict(rewind=3.4,box=.35,n1=.9,n2=.55,n3=.45,viral=.2,n4=.5,phone=.6,n5=.9,coat=.25,voss=.3,tower=.2,n7=.35,billboard=.35,mirror=.3,micro=.4,n10=.9,clocks=.5,third=.3,boom=.45,n11=.9,grab=.25,math=.35,steps=.6,lull=.4,black=1.0,nanaw=.4,mem=.5,wake=.5,safe=.35,face=.5,think=.45,bye=.55,sleep=.8,deliver=.7,tired=.6,dust=.7,fourteen=1.0,morning=.6,door2=1.0,cta=.5,hat=.35)
AFTER={'bad':.2,'yes':.5}
shots=[];caps=[];out=[];T=0.0;cur=None;oi={k:0 for k in OTHER};ch=0;src=None;wp=0;prev=None
def add(x):
    global T;out.append(x);T+=len(x)/SR
def parse(s):
    s=re.sub(r'\[[^\]]*\]\s*','',s);toks=[];mk=[]
    for p in re.findall(r'\{[^}]*\}|[^\s{]+',s):
        if p[0]=='{':mk.append((len(toks),p[1:-1]))
        else:toks.append(p)
    return toks,mk
L=[l for l in (H/'script.txt').read_text().splitlines() if l and l[0]!='#'];
chap={};c=0
for l in L:
    if l.startswith('=='):c=int(l[2:]);chap[c]=[];continue
    s,t=l.split(': ',1);chap[c].append((s,*parse(t)))
for c,ls in chap.items():
    x=lvl(load(f'n{c}'),GAIN['N']);dur=len(x)/SR
    # alignement de tout le chapitre
    toks=[(li,ti,t) for li,(s,tk,_) in enumerate(ls) if s=='N' for ti,t in enumerate(tk)]
    a=[];am=[]
    for i,(_,_,t) in enumerate(toks):
        for q in norm(t):a.append(q);am.append(i)
    b=[];bm=[]
    for q in W[f'n{c}']:
        n=norm(q[0])
        for j,z in enumerate(n):b.append(z);bm.append((q[1]+(q[2]-q[1])*j/len(n),q[1]+(q[2]-q[1])*(j+1)/len(n)))
    st=[None]*len(toks);en=[None]*len(toks);miss=0
    for i,j,k in difflib.SequenceMatcher(None,a,b,False).get_matching_blocks():
        for d in range(k):
            t=am[i+d]
            if st[t] is None:st[t]=bm[j+d][0]
            en[t]=bm[j+d][1]
    known=[i for i in range(len(toks)) if st[i] is not None]
    for i in range(len(toks)):
        if st[i] is None:
            miss+=1;p=max([k for k in known if k<i],default=None);n=min([k for k in known if k>i],default=None)
            lo=en[p] if p is not None else 0;hi=st[n] if n is not None else dur;m=(n if n is not None else len(toks))-(p if p is not None else -1)-1;k=i-(p if p is not None else -1)-1
            st[i]=lo+(hi-lo)*k/m;en[i]=lo+(hi-lo)*(k+1)/m
    print('ch',c,'mots',len(toks),'interpolés',miss,[toks[i][2] for i in range(len(toks)) if i not in known][:14])
    # points de coupe : début de chaque plan / ligne N -> creux d'énergie avant le mot
    env=np.convolve(np.abs(x),np.ones(882)/882,'same')
    def cut(i):
        if i==0:return 0.0
        lo=max(en[i-1]-.12,st[i]-.7);hi=st[i]+.06
        if hi-lo<.05:return st[i]
        s=slice(int(lo*SR),int(hi*SR));e=env[s];q=np.where(e<=e.min()*1.6+1e-4)[0];return lo+q[int(len(q)*.6)]/SR
    base={}
    for i,(li,ti,t) in enumerate(toks):base[(li,ti)]=i
    for li,(s,tk,mk) in enumerate(ls):
        if s!='N':
            f,a0,b0=OTHER[s][oi[s]];oi[s]+=1;y=lvl(trim(load(f)[int(a0*SR):int(b0*SR)]),GAIN[s])
            if s=='V':y=lvl(np.frombuffer(sp.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','asetrate=39800,aresample=44100,atempo=1.08,aecho=.8:.5:38:.18','-f','f32le','-'],input=y.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32),GAIN[s])
            for i,m in mk:
                if m[0]!='.':
                    p=PAUSE.get(m,0);add(np.zeros(int(p*SR)));shots.append({'id':m,'t':T,'c':{}})
                else:shots[-1]['c'][m[1:]]=T+.12
            add(np.zeros(int(.14*SR)));t0=T;add(y);add(np.zeros(int(.22*SR)));n=sum(len(k)+2 for k in tk);u=t0+.04
            ws=[]
            for k in tk:d=(len(y)/SR-.1)*(len(k)+2)/n;ws.append([k,u,u+d]);u+=d
            caps.append([s,ws]);continue
        i0=base[(li,0)];i1=base[(li,len(tk)-1)]
        cuts=[(ti,m) for ti,m in mk if m[0]!='.']
        b=[0]+[ti for ti,m in cuts if ti>0]+[len(tk)]
        ends=[cut(i0+k) if k<len(tk) else (cut(i1+1) if i1+1<len(toks) else min(dur,en[i1]+.35)) for k in b]
        marks=dict((ti,m) for ti,m in cuts);cue=[(ti,m[1:]) for ti,m in mk if m[0]=='.'];ws=[]
        for k in range(len(b)-1):
            if b[k] in marks:
                m=marks[b[k]];add(np.zeros(int(PAUSE.get(m,0)*SR)));shots.append({'id':m,'t':T,'c':{}})
            off=T-ends[k];seg=x[int(ends[k]*SR):int(ends[k+1]*SR)].copy();f=min(220,len(seg)//2);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
            for ti,m in cue:
                if b[k]<=ti<b[k+1] or (ti==len(tk) and k==len(b)-2):shots[-1]['c'][m]=off+(st[i0+ti] if ti<len(tk) else en[i1])
            ws+=[[tk[q],off+st[i0+q],off+en[i0+q]] for q in range(b[k],b[k+1])];add(seg)
        caps.append(['N',ws])
add(np.zeros(int(6.5*SR)))
v=np.concatenate(out);w=wave.open(str(A/'voice.wav'),'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());w.close()
# sous-titres : groupes courts coupés sur la ponctuation
G=[]
for s,ws in caps:
    g=[]
    for k in ws:
        g.append(k);t=' '.join(q[0] for q in g)
        if k[0][-1] in '.!?:' or (k[0][-1]==',' and len(t)>16) or len(t)>30:G.append([s,g[0][1],g[-1][2],t]);g=[]
    if g:G.append([s,g[0][1],g[-1][2],' '.join(q[0] for q in g)])
(H/'timing.js').write_text('const TL='+json.dumps({'dur':round(T,2),'shots':shots,'caps':G},ensure_ascii=False)+';if(typeof module!=="undefined")module.exports=TL;')
print('durée',T,len(shots),'plans');print(' '.join(f"{s['id']}@{s['t']:.1f}" for s in shots))
