"""python3 audio.py fr|en|de sortie.wav : musique + bruitages synthétiques calés sur timing.js, mixés sous la voix."""
import sys,json,re,pathlib,subprocess as sp,numpy as np,wave
H=pathlib.Path(__file__).parent;L,out=sys.argv[1:3];SR=44100;rng=np.random.default_rng(3)
D=json.loads(re.match(r'const TIMING=(.*);$',(H/'timing.js').read_text(),re.S)[1])[L];B=D['b'];dur=D['dur'];N=int(dur*SR)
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
# musique : pizzicato espiègle, plus grave au tribunal, presque muette dans le coffre vide ; 192 pas pile = boucle
step=dur/192;prog=[(45,52,57,60),(45,52,57,60),(41,48,53,57),(40,47,52,56)]
for i in range(192):
    t=i*step;ch=prog[(i//8)%4];k=i%8;deep=B['d30']<=t<B['boss'];void=B['empty']<=t<B['boss'];tr=-3 if deep else 0
    if void:
        if k%2==0:put(mus,bell(hz(ch[1+(i//2)%3]+21),1.6),t,.2)
        continue
    if k in(0,4):put(mus,pizz(hz(ch[0]+tr-(5 if k==4 else 0)),.6),t,.9);put(mus,thud(),t,.4)
    if k in(2,6):[put(mus,pizz(hz(n+tr+12),.25),t,.28) for n in ch[1:]]
    m=([None,72,71,None,69,None,68,71] if (i//32)%2 else [76,None,75,76,None,72,None,69])[k]
    if m and not deep:put(mus,pizz(hz(m),.4),t,.34)
    if deep and k in(0,3):put(mus,bell(hz(ch[2]+tr+24+(k==3)),1.4),t,.14)
    if k%2:put(mus,hp(nz(.04),6000)*np.exp(-T(.04)*110),t,.07)
    if k==4:put(mus,hp(nz(.09),1500)*np.exp(-T(.09)*40),t,.11)
P=lambda s,k,g,o=0:put(fx,s,(B[k] if isinstance(k,str) else k)+o,g)
def kaching(at,g=.3):put(fx,hp(nz(.05),3000)*np.exp(-T(.05)*60),at,g);put(fx,bell(2093,.5),at+.05,g*.6);put(fx,bell(2637,.8),at+.13,g*.6)
paper_=lambda:hp(lp(nz(.16),6000),1200)*np.exp(-T(.16)*22)
days=('d1','d5','d10','d20','d30','d37')
P(pop(),'l1',.45);P(paper_(),'l1',.6);P(gliss(300,1100,.3,3),'l2',.35);P(thud(),'l2',1.6,.15)
for k in days+('empty','cta','client'):P(whoosh(),k,.5,-.17)
for j,k in enumerate(days):
    P(thud(),k,1);P(bell(880,.7),k,.16,.03)
    if j:[P(tick(1500+n*90),k,.22,.78+n*.08) for n in range(10)];kaching(B[k]+1.6,.28)
P(whoosh(),'borrow',.4,.3);kaching(B['borrow']+.8);P(pop(),'say1',.6)
for j in range(14):P(paper_(),'sum5',.4,.5+j*.11)
P(bell(311,1)+bell(330,1),'letters',.25,-.1);P(thud(),'say2',2);P(np.tanh(2*sum(np.sin(2*np.pi*165*h*T(.7))/h for h in range(1,6)))*np.exp(-T(.7)*4),'say2',.22)
P(whoosh(),'coffee',.45,-.2);P(bell(1760,1),'coffee',.2,.25);P(pop(),'say3',.35,.65)
w=T(1.6);P(lp(hp(nz(1.6),300),1400)*np.sin(np.pi*w/1.6),'d20',.45);P(gliss(700,220,.9,1.5),'fall',.3);P(lp(nz(.8),300)*np.sin(np.pi*T(.8)/.8),'fall',1,.3)
P(gliss(1500,500,.35,2),'say4',.25,-.05);P(thud(),'say4',1.5,1);P(bell(1200,.4),'say4',.25,1)
for j in range(3):P(thud(),'judge',1.9,.29+j*.571);P(tick(700),'judge',.8,.29+j*.571)
P(whoosh(),'say5',.6,-.05)
for j in range(5):P(gliss(620-40*j,380-30*j,.2,5),'say5',.17,.25+j*.4)
P(gliss(260,130,1,.8),'world',.25,.2);P(thud(),'world',2.4,1.1);P(bell(110,2),'world',.4,1.1)
for j in range(4):P(bell(980,.6),'empty',.12*(.7**j),.1+j*.3)
P(tick(1800),'except',.9);P(gliss(250,1200,.5,2),'boss',.25,.2)
for j,f in enumerate((523,659,784,1046)):P(np.tanh(1.5*sum(np.sin(2*np.pi*f*h*T(.5))/h for h in(1,2,3)))*np.exp(-T(.5)*5),'boss',.2,.65+j*.09)
P(pop(),'cta',.6,.05);P(gliss(300,900,.3,3),'sub',.3,.3);P(tick(1800),'sub',.9,.6);P(pop(),'sub',.6,.68)
for j,f in enumerate((784,988,1318)):P(bell(f,.8),'sub',.28,.7+j*.08)
kaching(B['sub']+1,.3);P(bell(1318,.5),'client',.35);P(bell(1046,.9),'client',.35,.22)
for j in range(4):P(tick(500),'client',.5,.1+j*.24)
P(thud(),'reveal',2.2);P(bell(311,1.4)+bell(370,1.4)+bell(440,1.4),'reveal',.25);P(pop(),'loop',.4)
G={'fr':-.3,'en':6.5,'de':.9}[L]
V={'fr':(-1.5,-2,-4.5,-4),'en':(0,-5,-6,-7),'de':(-1.5,-3.5,-2.5,-1)}[L] # banquier say1+3, say4, say5 ; femme say2
nx={'say1':'d5','say2':'d10','say3':'d20','say4':'d30','say5':'d37'};gv={'say1':V[0],'say2':V[3],'say3':V[0],'say4':V[1],'say5':V[2]}
EQ=','.join(f"volume={g}dB:enable='between(t,{B[k]-.06:.2f},{B[nx[k]]-.08:.2f})'" for k,g in gv.items())
def save(p,x,pk):
    x=x[:N]/np.abs(x[:N]).max()*pk;w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
save(out+'.m.wav',np.tanh(mus*.6),.8);save(out+'.f.wav',np.tanh(fx*.8),.85)
sp.run(['ffmpeg','-v','error','-y','-i',str(H.parent/f'audio/{L}.mp3'),'-i',out+'.m.wav','-i',out+'.f.wav','-filter_complex',
f"[0:a]aresample=44100,aformat=channel_layouts=mono,{EQ},volume={G}dB,highpass=f=75,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,apad,atrim=0:{dur},asplit=3[v][s1][s2];[1:a]volume=-14dB[m];[m][s1]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=250[md];[2:a]volume=-9dB[f];[f][s2]sidechaincompress=threshold=0.08:ratio=2:attack=5:release=120[fd];[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo[a]",'-map','[a]','-t',str(dur),out],check=True)
for q in('.m.wav','.f.wav'):pathlib.Path(out+q).unlink()
