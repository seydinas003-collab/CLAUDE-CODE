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
# musique : course en pizzicato ; 200 pas pile = la musique boucle avec l'image
step=dur/200;prog=[(45,52,57,60),(41,48,53,57),(43,50,55,59),(40,47,52,56)]
for i in range(200):
    t=i*step;ch=prog[(i//8)%4];k=i%8;lull=B['zero']<=t<B['sauf'];slow=B['s42']<=t<B['rate'];hot=B['s5']<=t<B['zero'] or B['sauf']<=t<B['monte'] or B['retombe']<=t<B['cta']
    if lull:
        if k%2==0:put(mus,bell(hz(ch[1+(i//2)%3]+24),1.6),t,.26)
        continue
    if k in(0,3,4,6) if not slow else k in(0,4):put(mus,pizz(hz(ch[0]-(5 if k in(4,6) else 0)),.5),t,.9)
    if k in(2,6):[put(mus,pizz(hz(n+12),.25),t,.28) for n in ch[1:]]
    if k in(0,4) and not slow:put(mus,thud(),t,.55)
    if k%2 or hot:put(mus,hp(nz(.04),6000)*np.exp(-T(.04)*110),t,.09)
    if k==4 and not slow:put(mus,hp(nz(.09),1500)*np.exp(-T(.09)*40),t,.14)
    m=[69,72,76,None,74,72,None,71][k] if (i//8)%2==0 else [69,None,72,71,None,69,67,None][k]
    if m and not slow:put(mus,pizz(hz(m+(12 if hot else 0)),.35),t,.3)
P=lambda s,k,g,o=0:put(fx,s,(B[k] if isinstance(k,str) else k)+o,g)
# vent : monte avec la vitesse, coupé au point zéro
def wind(a,b,g0,g1,c0):
    t=T(b-a);e=np.linspace(g0,g1,len(t))*np.minimum(1,t/.15)*np.minimum(1,(b-a-t)/.08);put(fx,hp(lp(nz(b-a),c0),200)*(1+.3*np.sin(2*np.pi*3*t))*e,a)
wind(.5,B['s10'],.02,.2,1200);wind(B['s10'],B['s60'],.12,.3,1300);wind(B['s60'],B['s5'],.3,.4,1700);wind(B['s5'],B['centre'],.35,.5,2100);wind(B['centre'],B['zero'],.5,.6,2600);wind(B['sauf'],B['monte'],.7,.9,3400);wind(B['monte'],B['s42'],.55,.05,1800)
for k in('s10','s60','s5','centre','sauf','monte','s42','retombe','enc1','enc2','touj','cta'):P(whoosh(),k,.5,-.17)
for k in('s10','s60','s5','centre','s42'):P(thud(),k,1);P(bell(880,.7),k,.16,.03)
P(gliss(1500,300,2.2,.6),.45,.17);P(pop(),'air',.5,.1);P(bell(1318,.8),B['v350']+.6,.25)
P(whoosh(.8),'kola',.8,.5);P(pop(),'kola',.5,.4);P(bell(988,.8),'kola',.2,.45)
z=T(1.6);P(lp(nz(1.6),300)*(1+.6*np.sin(2*np.pi*7*z))*np.sin(np.pi*z/1.6),'roche',1);P(thud(),'temp',1);P(hp(nz(.8),3000)*np.exp(-T(.8)*4),B['temp']+.02,.18)
P(thud(),'core',1.2);P(thud(),'deg5',1);P(hp(nz(.8),3000)*np.exp(-T(.8)*4),B['deg5']+.03,.18)
z=T(.5);P(np.sin(2*np.pi*np.cumsum(np.geomspace(900,60,len(z)))/SR)*np.exp(-z*3),'zero',.45);P(bell(1568,1.8),'nul',.35)
P(thud(),'sauf',1.6);P(gliss(200,1600,2.3,.4),'sauf',.13);P(thud(),'v28',1.6);P(hp(nz(.3),900)*np.exp(-T(.3)*14),'v28',.5)
P(gliss(1100,220,3,.5),'monte',.13)
bl=T(.55);P(np.tanh(2*sum(np.sin(2*np.pi*330*h*bl+2*np.sin(2*np.pi*11*bl))/h for h in(1,2,3)))*np.sin(np.pi*bl/.55),'tete',.16,2.0) # mouton
P(pop(),'tete',.6,.2);P(gliss(300,900,.9,.8),'main',.14,.1);P(bell(311,1)+bell(330,1),'rate',.3);P(thud(),'rate',1.4);P(gliss(1400,150,.8,1.5),'rate',.3,.1)
for j,k in enumerate(('retombe','enc1','enc2','touj')):P(gliss(500+j*150,1100+j*200,.35,4),k,.25)
P(pop(),'cta',.6,.2);P(tick(1800),B['sub']+.66,.9);P(pop(),B['sub']+.73,.6)
for j,f in enumerate((784,988,1318)):P(bell(f,.8),B['sub']+.76+j*.08,.28)
G={'fr':-1.5,'en':7.3,'de':0}[L] # voix ramenées à -18 LUFS
def save(p,x,pk):
    x=x[:N]/np.abs(x[:N]).max()*pk;w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
save(out+'.m.wav',np.tanh(mus*.6),.8);save(out+'.f.wav',np.tanh(fx*.8),.85)
sp.run(['ffmpeg','-v','error','-y','-i',str(H.parent/f'audio/{L}.mp3'),'-i',out+'.m.wav','-i',out+'.f.wav','-filter_complex',
f"[0:a]aresample=44100,aformat=channel_layouts=mono,volume={G}dB,highpass=f=75,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,apad,atrim=0:{dur},asplit=3[v][s1][s2];[1:a]volume=-14dB[m];[m][s1]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=250[md];[2:a]volume=-9dB[f];[f][s2]sidechaincompress=threshold=0.08:ratio=2:attack=5:release=120[fd];[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo[a]",'-map','[a]','-t',str(dur),out],check=True)
for q in('.m.wav','.f.wav'):pathlib.Path(out+q).unlink()
