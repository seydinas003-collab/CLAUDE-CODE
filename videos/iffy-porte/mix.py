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
    while t<b:s('sable',t,db,ton=ton*(1.08 if int((t-a)/pas)%2 else .95));t+=pas
s('air',0,-33,d=2.4,fi=.05,fo=.4)
# accroche : il marche, la porte grince sur son dos
pas(.05,2.05);s('claque',.0,-15);s('fs_gond',.25,-21,a=1.0,d=.7);s('whoosh',.95,-13);s('pop',.92,-14);s('fs_gond',1.35,-23,a=2.2,d=.6)
# les rires
s('whoosh',2.0,-12);s('fs_rires',2.1,-12,a=3.0,d=1.4,fi=.03,fo=.12);pas(2.12,2.8,.2,-15);s('whoosh',2.75,-15)
# le lion
s('whoosh',3.36,-13);s('sable',3.5,-8,ton=.7);s('passe' if False else 'swish',3.55,-12);s('whoosh',3.9,-10);s('rugi',4.04,-4);s('drame',4.06,-9)
# sauve qui peut
s('whoosh',4.7,-12);pas(4.82,5.75,.085,-11);s('fs_run',4.85,-15,d=.95);s('rugi',5.25,-15,ton=1.15,d=.5)
# il plante sa porte et la ferme
s('whoosh',5.72,-14);s('coup',5.92,-4);s('sable',5.93,-7,ton=.75);s('fs_gond',6.16,-16,a=1.0,d=.45);s('fs_slam',6.62,-3);s('verrou',6.86,-9)
# toc toc toc
s('whoosh',7.1,-13);s('bois',7.7,-2);s('whoosh',7.62,-17)
# qui est la ?
s('whoosh',8.2,-13);s('swish',8.45,-15);s('pop',9.08,-14)
s('whoosh',9.66,-12);s('popg',9.9,-11);s('rugi',10.36,-20,ton=1.3,d=.3)
# personne
s('whoosh',10.54,-13);s('swish',10.74,-15);s('whoosh',11.15,-13);s('air',11.3,-20,d=.65,fi=.1,fo=.2);s('triste',11.5,-17)
# pardon
s('whoosh',11.84,-14);s('swish',12.1,-15);s('etire',12.42,-15);s('whoosh',12.9,-14);pas(13.15,13.9,.235,-14,.85);s('popg',13.5,-13)
# la boutique
s('whoosh',13.84,-12);s('caisse',14.12,-8);s('fs_hourra',14.0,-15,a=1.0,d=1.5,fi=.05,fo=.2);s('whoosh',14.55,-14)
# le prix
s('whoosh',15.36,-13);s('swish',15.46,-12);s('ting',15.56,-11);s('whoosh',16.02,-14);s('billets',16.44,-7);s('caisse',16.52,-5)
# riche
s('whoosh',16.9,-12);s('billets',17.0,-10);s('grand',17.04,-10);s('ting',17.3,-10);s('whoosh',17.4,-14);s('billets',17.6,-13)
# le lendemain
s('whoosh',17.95,-13);s('air',18.0,-19,d=1.0,fi=.1,fo=.2);s('grave',18.2,-14)
# il revient
s('whoosh',18.84,-13);pas(18.95,20.0,.235,-10,.7);s('drame',18.98,-11);s('whoosh',19.4,-14);s('rugi',19.66,-15,ton=.9,d=.4)
# le serrurier
s('whoosh',19.96,-12);s('swish',20.08,-11);s('coup',20.3,-10);s('metal',20.32,-10);s('perce',20.44,-9)
# abonne-toi
s('whoosh',21.04,-12);s('bouge',21.2,-9);s('pop',21.66,-9);s('perce',21.85,-20,ton=1.1);s('bouge',22.2,-14);s('inter',22.62,-5);s('ting',22.7,-8,ton=1.25);s('perce',22.95,-19,ton=.95);s('bouge',23.3,-12)
# clic... la porte s'ouvre, et il la reclaque
s('verrou',23.66,-4);s('fs_gond',23.84,-10,a=1.0,d=.55);s('popg',24.18,-10);s('ting',24.2,-15);s('fs_slam',24.7,-1);s('coup',24.72,-7)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
