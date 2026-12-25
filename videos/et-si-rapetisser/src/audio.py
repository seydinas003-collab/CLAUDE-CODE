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
# musique : pizzicato espiègle, plus grave aux échelles microscopiques ; 192 pas pile = boucle
step=dur/192;prog=[(45,52,57,60),(45,52,57,60),(41,48,53,57),(40,47,52,56)]
for i in range(192):
    t=i*step;ch=prog[(i//8)%4];k=i%8;deep=B['d21']<=t<B['cta'];void=B['nobody']<=t<B['cta'];tr=-3 if deep else 0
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
shrink=lambda n=1:gliss(1300*n,350*n,.28,3)
days=('d1','d4','d7','d10','d14','d21','d24','d34')
for j,k in enumerate(('h1','h2','h3')):P(shrink(1+j*.3),k,.5);P(pop(),k,.4,.2)
for k in days+('monster','cta','deep'):P(whoosh(),k,.5,-.17)
for j,k in enumerate(days):P(thud(),k,1);P(bell(880,.7),k,.16,.03);P(shrink(1+j*.12),k,.28,.55);P(tick(1800),k,.3,.72)
for j in range(4):P(gliss(300,620,.13,8),'kid',.3,j*.26-.1)
for j,f in enumerate((1046,1318,1568)):P(bell(f,.9),'cute',.2,.1+j*.09)
m=T(.9);P(np.tanh(2*sum(np.sin(2*np.pi*h*np.cumsum(520+230*np.sin(np.pi*m/.9))/SR)/h for h in(1,2,3)))*np.sin(np.pi*m/.9)**.6,'cat',.17,.15) # miaou
P(thud(),'cat',1.2,.1);r=T(.8);P(lp(nz(.8),260)*(1+np.sign(np.sin(2*np.pi*27*r)))*np.sin(np.pi*r/.8),'hungry',.9)
for j in range(7):P(gliss(260+60*(j%2),330+60*(j%2),.16,6),'fight',.22,.1+j*.3)
P(thud(),'lose',1.8);P(hp(nz(.2),900)*np.exp(-T(.2)*18),'lose',.6);P(gliss(1200,200,.8,1.5),'lose',.25,.05)
P(gliss(1700,350,.75,.8),'d10',.2,.25);P(lp(nz(.6),1500)*np.exp(-T(.6)*7),'drop',1.0,.35);P(thud(),'drop',1.3,.35)
for j in range(9):P(gliss(350+rng.random()*300,900+rng.random()*400,.08,14),'drop',.28,.7+j*.22)
P(bell(311,1.2)+bell(330,1.2),'trap',.25);P(pop(),'hair',.5,.4)
z=T(1.2);P(lp(nz(1.2),240)*np.linspace(0,1,len(z))*(1+.6*np.sin(2*np.pi*6*z)),'monster',1.2);P(bell(155,1.6)+bell(164,1.6),'mite',.4);P(thud(),'mite',1.8);P(pop(),'bed',.5,.35)
for j in range(6):P(gliss(500+rng.random()*300,420,.12,9),'d21',.2,.9+j*.13)
P(bell(311,1)+bell(330,1),'look',.25);[P(tick(1200+j%2*300),'shake',.35,.05+j*.157) for j in range(8)]
bz=T(.45);P(np.tanh(3*np.sin(2*np.pi*115*bz))*np.minimum(1,(.45-bz)*20),'dont',.25,.1);P(thud(),'dont',1.3,.1)
P(gliss(900,120,1.4,.8),'d34',.2,.2);P(bell(1568,1.8),'atom',.25,1.6);P(gliss(700,250,1.2,1),'nobody',.18)
P(pop(),'cta',.6,.05);P(gliss(300,900,.3,3),'sub',.3,.43);P(tick(1800),'sub',.9,.75);P(pop(),'sub',.6,.8)
for j,f in enumerate((784,988,1318)):P(bell(f,.8),'sub',.28,.83+j*.08)
z=T(dur-B['deep']);P(np.sin(2*np.pi*np.cumsum(np.geomspace(110,900,len(z)))/SR)*np.linspace(.2,1,len(z))*np.minimum(1,(z[-1]-z)*8),'deep',.16);P(hp(lp(nz(len(z)/SR),2500),300)[:len(z)]*np.linspace(0,1,len(z))[:len(z)]*np.minimum(1,(z[-1]-z)*8),'deep',.35)
G={'fr':-.3,'en':8.3,'de':.7}[L] # voix ramenées à -18 LUFS
def save(p,x,pk):
    x=x[:N]/np.abs(x[:N]).max()*pk;w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
save(out+'.m.wav',np.tanh(mus*.6),.8);save(out+'.f.wav',np.tanh(fx*.8),.85)
sp.run(['ffmpeg','-v','error','-y','-i',str(H.parent/f'audio/{L}.mp3'),'-i',out+'.m.wav','-i',out+'.f.wav','-filter_complex',
f"[0:a]aresample=44100,aformat=channel_layouts=mono,volume={G}dB,highpass=f=75,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,apad,atrim=0:{dur},asplit=3[v][s1][s2];[1:a]volume=-14dB[m];[m][s1]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=250[md];[2:a]volume=-9dB[f];[f][s2]sidechaincompress=threshold=0.08:ratio=2:attack=5:release=120[fd];[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo[a]",'-map','[a]','-t',str(dur),out],check=True)
for q in('.m.wav','.f.wav'):pathlib.Path(out+q).unlink()
