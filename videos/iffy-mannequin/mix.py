# Bande-son : voix + bruitages cales sur l'action, sans musique (comme les references)
import numpy as np,subprocess,re,wave,sys,json
S=48000;B='sons/'
def L(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
LG=sys.argv[1];J=lambda l:json.load(open(f'audio/{l}/temps.json'));TM,TR=J('en'),J(LG);END=float(re.search(r'END=([\d.]+)',open('src/story.js',encoding='utf8').read()).group(1))
W=lambda t:float(np.interp(t,[0]+TM,[0]+TR)) if t<TM[-1] else TR[-1]+t-TM[-1]
DUR=W(END);n=int(DUR*S);v=L(f'audio/{LG}/voix.wav');V=np.zeros((n,2),np.float32);V[:min(n,len(v))]=v[:n];X=np.zeros((n,2),np.float32);C={}
def s(x,t,db,a=0,d=None,ton=1,pan=0,fi=.003,fo=.06):
    y=C.setdefault(x,L(B+x+'.mp3'));y=y[int(a*S):int((a+d*ton)*S) if d else None]
    if ton!=1:p=np.arange(0,len(y)-1,ton);y=np.stack([np.interp(p,np.arange(len(y)),y[:,c]) for c in(0,1)],1)
    y=y.astype(np.float32).copy()
    k=min(int(fi*S),len(y)//2);y[:k]*=np.linspace(0,1,k)[:,None];k=min(int(fo*S),len(y)//2);y[-k:]*=np.linspace(1,0,k)[:,None]
    m=(y**2).mean(1);w=2400;c=np.cumsum(np.r_[0,m]);q=np.sqrt((c[w:]-c[:-w]).max()/w) if len(m)>w else np.sqrt(m.mean()+1e-12)
    y*=min(10**(db/20)/max(1e-6,abs(y).max()),10**((db-7)/20)/max(1e-6,q))
    i=int(W(t)*S);k=min(len(y),n-i);X[i:i+k]+=y[:k]*np.array([1-max(0,pan)*.6,1+min(0,pan)*.6])
from sons import M;C.update(M)
def pas(a,b,pas=.235,db=-15,ton=1):
    t=a
    while t<b:s('talon',t,db,ton=ton*(1.08 if int((t-a)/pas)%2 else .95));t+=pas
# accroche : il arrive, saute dans le lit
pas(.04,.95,.19,-13);s('swish',.0,-13);s('ressort',1.02,-8);s('whoosh',1.05,-11);s('moelle',1.5,-5);s('ressort',1.52,-9,ton=.9);s('ressort',1.98,-12,ton=1.05);s('ressort',2.42,-15,ton=1.15);s('fs_hourra',1.55,-20,a=1.0,d=1.0,fi=.05,fo=.3)
# expres
s('whoosh',2.68,-13);s('pop',2.96,-11);s('ting',3.36,-14)
# le loyer
s('whoosh',3.72,-12);s('papier2',4.1,-7);s('coup',4.3,-7);s('drame',4.32,-9);s('whoosh',4.45,-14);s('triste',5.02,-12);s('whoosh',5.35,-15)
# au magasin
s('whoosh',5.8,-12);s('swish',6.02,-12);s('ting',6.06,-12)
# lit gratuit, canape gratuit
s('whoosh',6.84,-13);s('moelle',7.08,-4);s('ressort',7.1,-10);s('caisse',7.3,-14)
s('whoosh',7.72,-13);s('moelle',7.97,-4);s('ressort',7.99,-11,ton=.85);s('caisse',8.18,-14)
# le client : pose de mannequin
s('whoosh',8.6,-13);pas(8.75,10.05,.25,-12,.8);s('popg',9.06,-10);s('swish',9.62,-10);s('cran',9.88,-7);s('ting',9.98,-12);s('whoosh',9.72,-15);s('etire',10.3,-16);s('whoosh',10.6,-15)
# ca marche
s('whoosh',11.08,-14);s('pop',11.3,-12);pas(11.6,12.3,.2,-14,.8);s('whoosh',11.8,-15);s('pop',12.1,-11);s('fs_hourra',12.05,-18,a=1.0,d=.45,fi=.03,fo=.1)
# la mamie et sa canne
s('whoosh',12.42,-13);pas(12.55,13.15,.3,-14,1.2)
for q in(12.7,13.0):s('toc',q,-11)
s('swish',13.24,-10);s('toc',13.34,-8);s('whoosh',13.15,-15);s('popg',13.82,-14)
# je le prends ! avec le mannequin !
s('whoosh',14.16,-13);s('caisse',14.4,-7);s('whoosh',14.9,-13);s('toc',15.12,-10);s('whoosh',15.3,-14);s('coup',15.62,-3);s('claque',15.62,-6);s('caisse',15.74,-11)
# seize etages
s('whoosh',16.12,-12);pas(16.3,17.0,.2,-9,.7);pas(17.0,18.35,.085,-9,.8);s('fs_grunt2',16.45,-12);s('fs_run',17.0,-15,d=1.3);
for i,q in enumerate((17.2,17.45,17.7,17.95,18.2)):s('et%d'%i,q,-11)
# il ne bouge pas
s('whoosh',18.28,-13);s('grince',18.6,-15);s('grince',18.86,-15,ton=1.1);s('etire',19.05,-15)
# la porte
s('whoosh',19.22,-13);s('verrou',19.5,-7);s('fs_gond',19.6,-9,a=1.0,d=.55)
# son ancien appartement
s('whoosh',20.2,-13);s('popg',20.4,-9);s('whoosh',20.62,-12);s('drame',20.75,-7);s('whoosh',21.0,-13);s('swish',21.3,-12)
# mamie
s('whoosh',21.62,-13);s('toc',21.72,-10);s('ting',21.92,-11);s('whoosh',22.25,-15);s('pop',22.9,-12)
# lit gratuit, petit-dejeuner, zero loyer
s('whoosh',23.22,-13);s('moelle',23.36,-6);s('ronfle',23.5,-13)
s('whoosh',24.04,-13);s('metal',24.38,-11);s('croc',24.62,-10)
s('whoosh',24.92,-13);s('papier2',25.0,-9)
for i,q in enumerate((25.02,25.42,25.84)):s('ressort',q,-9,ton=1+.06*i)
s('grand',25.1,-13);s('ting',25.14,-9);s('fs_hourra',25.1,-15,a=1.0,d=1.0,fi=.04,fo=.2)
# chut
s('whoosh',26.12,-14);s('pop',26.98,-9);s('swish',27.5,-13);s('inter',27.96,-5);s('ting',28.02,-8,ton=1.25);s('ronfle',28.25,-17)
# la chute : le loyer
s('whoosh',28.92,-14);s('swish',29.2,-8);s('papier2',29.24,-6);s('coup',29.32,-7);s('drame',29.74,-5);s('popg',29.76,-9)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
