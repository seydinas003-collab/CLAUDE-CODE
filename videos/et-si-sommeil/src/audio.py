"""python3 audio.py en|de sortie.wav : musique + bruitages synthétiques calés sur timing.js, mixés sous la voix."""
import sys,json,re,pathlib,subprocess as sp,numpy as np,wave
H=pathlib.Path(__file__).parent;l,out=sys.argv[1:3];SR=44100;rng=np.random.default_rng(3)
D=json.loads(re.match(r'const TIMING=(.*?);if\(',(H/'timing.js').read_text(),re.S)[1])[l];B=D['b'];dur=D['dur'];N=int(dur*SR)
T=lambda d:np.arange(int(d*SR))/SR
def fft(x,f):X=np.fft.rfft(x);return np.fft.irfft(X*f(np.fft.rfftfreq(len(x),1/SR)),len(x))
lp=lambda x,c:fft(x,lambda f:1/(1+(f/c)**4));hp=lambda x,c:fft(x,lambda f:1-1/(1+(f/c)**4))
nz=lambda d:rng.normal(size=int(d*SR))
mus=np.zeros(N+SR*4);fx=np.zeros(N+SR*4)
def put(b,s,at,g=1):i=max(0,int(at*SR));s=s[:max(0,len(b)-i)];b[i:i+len(s)]+=s*g
def pizz(f,d=.45):t=T(d);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+h*5))/h for h in range(1,7))*np.minimum(1,t*400)
def bell(f,d=1):t=T(d);return sum(np.sin(2*np.pi*f*r*t)*a*np.exp(-t*k) for r,a,k in((1,1,4),(2.76,.5,7),(5.4,.25,11)))
def gliss(a,b,d,sh=5):t=T(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR)*np.exp(-t*sh)*np.minimum(1,t*200)
def whoosh(d=.35):t=T(d);return lp(hp(nz(d),500),4500)*np.exp(-((t-d/2)/(d/5))**2)
def thud():t=T(.4);return np.sin(2*np.pi*(55*t+6*(1-np.exp(-t*30))))*np.exp(-t*10)
pop=lambda:gliss(380,1100,.09,18);tick=lambda f=2600:bell(f,.05)*np.exp(-T(.05)*90)
hz=lambda m:440*2**((m-69)/12)
# musique : pizzicato espiègle, plus grave et lent quand la fatigue monte
t=0;i=0
prog=[(45,52,57,60),(45,52,57,60),(41,48,53,57),(40,47,52,56)]
while t<dur:
    night=B['d5']<=t<B['crazy'];lull=B['bed']<=t<B['guin'];step=.25 if not night else .25+.05*min(1,(t-B['d5'])/10)
    ch=prog[(i//8)%4];tr=-3 if night else 0;k=i%8
    if k in(0,4):put(mus,pizz(hz(ch[0]+tr-(0 if k==0 else 5)),.6),t,.9)
    if lull:
        if k%2==0:put(mus,bell(hz(ch[1+(i//2)%3]+24),1.4),t,.16)
    else:
        if k in(2,6):[put(mus,pizz(hz(n+tr+12),.25),t,.28) for n in ch[1:]]
        mel=[None,72,71,None,69,None,68,71] if (i//32)%2 else [76,None,75,76,None,72,None,69]
        if mel[k] and not night:put(mus,pizz(hz(mel[k]),.4),t,.34)
        if night and k in(0,3):put(mus,bell(hz(ch[2]+tr+24+(k==3)),1.6),t,.13)
        if not night and k%2:put(mus,hp(nz(.04),6000)*np.exp(-T(.04)*110),t,.07)
        if not night and k==4:put(mus,hp(nz(.09),1500)*np.exp(-T(.09)*40),t,.1)
    t+=step;i+=1
if True: # nappe inquiétante
    a,b=B['d5'],B['crazy'];tt=T(b-a);e=np.minimum(1,tt/2)*np.minimum(1,(b-a-tt)/.3);put(mus,sum(np.sin(2*np.pi*f*tt+.6*np.sin(tt*3)) for f in(82.4,87.3,123.5))*e,a,.10)
P=lambda s,k,g,o=0:put(fx,s,(B[k] if isinstance(k,str) else k)+o,g)
for k in B:
    if k in('d1','drunk','nodrop','d2','d3','memory','fridge','d4','alarm','d5','d8','d11','crazy','randy','school','bed','decades','guin','cta','phone','gobed','because'):P(whoosh(),k,.5,-.17)
for k in('d1','d2','d3','d4','d5','d8','d11'):P(thud(),k,1.0);P(bell(880,.7),k,.16,.03)
for j in range(11):put(fx,tick(1500+j*130),.25+j/11*(B['d1']*.62-.25),.5)
P(bell(1318,1),B['d1']*.62,.4);P(thud(),B['d1']*.62,1)
for j in range(5):P(pop(),'snacks',.45,.25+j*.2);put(fx,hp(nz(.07),2500)*np.exp(-T(.07)*35),B['snacks']+.35+j*.2,.35)
P(pop(),'drunk',.6,1.2);P(gliss(500,280,.7,2),'drunk',.18,1.5);P(bell(1760,.5),'nodrop',.35);P(bell(2200,.6),'nodrop',.35,.15)
P(gliss(900,180,.9,2),'blurry',.3)
bur=T(.6);P(np.tanh(3*np.sin(2*np.pi*(75+25*np.sin(bur*20))*bur))*np.exp(-bur*3)*np.minimum(1,bur*20),'nausea',.22)
for j in range(3):P(pop(),'memory',.4,.6+j*.38);P(pop(),'fridge',.45,.4+j*.3)
P(thud(),'toaster',.8,.2);P(bell(2093,.9),'toaster',.4,.55);P(gliss(700,1000,.2,6),'toaster',.3,.55)
for j in range(6):P(gliss(700 if j%2 else 950,700 if j%2 else 950,.2,3),'alarm',.14,.1+j*.25)
P(bell(311,1.6)+bell(330,1.6),'coat',.35,.25);P(gliss(300,1500,.5,3),'wave',.3)
z=T(.7);P(np.sin(2*np.pi*np.cumsum(np.geomspace(700,45,len(z)))/SR)*np.exp(-z*2),'off',.5)
sn=T(1.1);P(lp(nz(1.1),420)*np.sin(np.pi*sn/1.1)**2*(1+.8*np.sign(np.sin(2*np.pi*32*sn))),'off',.8,1)
cr=T(.7);P(np.tanh(4*np.sin(2*np.pi*(60+90*cr)*cr))*np.sin(np.pi*cr/.7)*lp(nz(.7),900)*2,'nobody',.5)
P(pop(),'nobody',.6,.35);P(bell(784,1),'crazy',.3,.5);P(thud(),'crazy',.9,.5)
for j in range(16):P(tick(),'hours',.35,.3+j*.105)
P(bell(1568,1),'hours',.35,2.0)
for j,f in enumerate((523,659,784,1046)):P(bell(f,.7),'school',.25,.1+j*.09)
P(thud(),'bed',1.1,1.0);P(bell(1318,.9),'slept',.3,1.25)
bl=T(.55);P(np.tanh(2*sum(np.sin(2*np.pi*330*h*bl+2*np.sin(2*np.pi*11*bl))/h for h in(1,2,3)))*np.sin(np.pi*bl/.55),'decades',.14,.75)
for j in range(8):P(whoosh(.12),'years',.35,j*.08)
P(thud(),'danger',1.6,.13);P(hp(nz(.12),900)*np.exp(-T(.12)*30),'danger',.5,.13);P(pop(),'phone',.5);P(thud(),'phone',.6,.85);P(bell(1046,1.2),'gobed',.2,.1)
P(pop(),'comment',.6,.1);P(bell(1318,.8),'comment',.25,.15);P(tick(1800),'follow',.8,.45);P(pop(),'follow',.6,.47)
for j,f in enumerate((784,988,1318)):P(bell(f,.8),'follow',.25,.5+j*.08)
G={'en':(7.5,7.2),'de':(1.4,-.7)}[l] # voix ramenées à -18 LUFS
def save(p,x,pk):
    x=x[:N]/np.abs(x[:N]).max()*pk;w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
save(out+'.m.wav',np.tanh(mus*.6),.8);save(out+'.f.wav',np.tanh(fx*.8),.85)
sp.run(['ffmpeg','-v','error','-y','-i',str(H.parent/'audio'/f'{l}.mp3'),'-i',out+'.m.wav','-i',out+'.f.wav','-i',str(H.parent/'audio'/f'cta-{l}.mp3'),'-filter_complex',
f"[0:a]aresample=44100,aformat=channel_layouts=mono,volume={G[0]}dB,asplit[a0][a1];[a0]atrim=0:{D['cut']}[h];[a1]atrim=start={D['cut']},asetpts=PTS-STARTPTS[q];[3:a]aresample=44100,aformat=channel_layouts=mono,volume={G[1]}dB,apad,atrim=0:{D['ins']}[ct];[h][ct][q]concat=n=3:v=0:a=1,aformat=channel_layouts=mono,highpass=f=75,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,apad,atrim=0:{dur},asplit=3[v][s1][s2];[1:a]volume=-15dB[m];[m][s1]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=250[md];[2:a]volume=-9dB[f];[f][s2]sidechaincompress=threshold=0.08:ratio=2:attack=5:release=120[fd];[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo,afade=t=out:st={dur-.12}:d=0.12[a]",'-map','[a]','-t',str(dur),out],check=True)
for q in('.m.wav','.f.wav'):pathlib.Path(out+q).unlink()
