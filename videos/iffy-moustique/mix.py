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
def nuit(t,d):s('grillon',t,-31,d=d,fi=.1,fo=.15)
def bz(t,d,db,ton=1,pan=0):s('bzz',t,db,d=d,ton=ton,pan=pan,fi=.05,fo=.12)
# accroche
bz(0,1.15,-24);s('claque',.34,-9);s('swish',.2,-15);s('whoosh',.98,-15);s('papier',1.45,-13);bz(1.2,1.1,-22,1.03);s('popg',1.9,-16)
# trois heures
nuit(2.44,1.1);s('whoosh',2.36,-13);s('toc',2.62,-15);s('toc',2.9,-15,ton=.9);s('passe',2.98,-9)
# allume, rien, eteint, revenu
s('whoosh',3.5,-15);s('swish',3.98,-14);s('inter',4.24,-3);s('pop',4.28,-14);s('toc',4.78,-15);s('toc',5.06,-15,ton=.9);bz(5.02,.28,-23)
s('whoosh',5.24,-14);s('swish',5.68,-14);s('inter',5.92,-3,ton=.92);bz(6.2,.95,-11,1.04);s('drame',6.42,-9);s('etire',6.85,-16)
# marche conclu
s('whoosh',7.1,-13);s('swish',8.05,-14);s('popg',8.65,-14);s('whoosh',9.4,-14);bz(9.5,.8,-22);s('swish',9.42,-15);s('pop',9.95,-13)
s('whoosh',10.36,-13);s('papier',10.44,-11);s('gribou',10.72,-9);s('coup',11.36,-8);s('ronfle',10.5,-26)
# piqure
s('whoosh',11.55,-12);s('passe',11.62,-9,ton=1.15);s('pop',11.96,-3);s('coup',11.97,-9);s('etire',12.04,-11)
# il part
s('whoosh',12.2,-13);bz(12.25,1.0,-17,.96);s('popg',12.42,-14);s('passe',12.72,-13,ton=.85)
# silence… ronflement
s('whoosh',13.28,-15);nuit(13.36,1.5);s('whoosh',14.2,-15);s('ronfle',14.38,-7)
# la nuit suivante
s('whoosh',14.84,-13);nuit(14.92,2.2);s('essaim',14.95,-19,d=.9);s('whoosh',15.45,-15);s('vitre',16.18,-4);s('whoosh',16.72,-14);s('pop',16.72,-11)
# deux cents
s('whoosh',17.16,-12);s('essaim',17.2,-10,d=1.9);s('drame',17.3,-6);s('whoosh',17.9,-14)
# avis
s('whoosh',19.0,-13);bz(19.08,1.2,-24)
for i in range(4):s('toc',19.3+i*.16,-13,ton=1.1+.05*(i%2))
s('popg',20.0,-13);s('whoosh',20.36,-13)
for i in range(5):s('et%d'%i,20.64+i*.156,-9)
s('ting',21.42,-13);s('whoosh',21.45,-16)
# restaurant
s('whoosh',22.64,-13);s('neon',23.08,-8);s('ting',23.36,-9);s('foule',23.38,-13);s('essaim',22.9,-23,d=1.2)
# plat du jour
s('whoosh',24.04,-13);s('swish',24.3,-14);s('whoosh',24.65,-15);s('ting',25.1,-5);s('grand',25.1,-10);s('ronfle',25.45,-9)
# abonne-toi
s('whoosh',26.04,-13);s('pop',26.24,-9);s('essaim',26.2,-23,d=2.2);bz(26.6,.5,-20,1.1);s('inter',27.12,-6);s('ting',27.22,-9,ton=1.25);s('whoosh',27.0,-16);s('pop',27.85,-15)
# noir, il fonce
s('claque',28.6,-13);s('inter',28.78,-2,ton=.9);nuit(28.8,.5);bz(28.95,1.0,-7,1.12)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
