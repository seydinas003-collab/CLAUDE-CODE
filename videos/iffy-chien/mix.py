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
def salle(t,d):s('air',t,-32,d=d,fi=.15,fo=.15)
salle(0,5.9);salle(5.9,5.9);salle(11.8,5.9);salle(24.3,5)
# accroche
s('marteau',.3,-3);s('swish',.16,-14);s('whoosh',.98,-14);s('popg',1.3,-17);s('aboi',1.42,-14)
# sandwich
s('whoosh',1.6,-13);s('pop',2.1,-13);s('pop',2.36,-8);s('whoosh',2.32,-16);s('drame',2.4,-14);s('etire',2.75,-17)
# juge
s('whoosh',3.1,-14);s('whoosh',3.95,-15);s('swish',4.2,-14);s('popg',4.62,-18)
# silence du chien
s('whoosh',5.2,-13);s('toc',5.62,-15);s('toc',6.0,-15,ton=.9);s('whoosh',5.85,-17);s('popg',6.3,-15)
# avocat
s('whoosh',6.56,-13);s('etire',6.9,-12);s('swish',6.98,-12);s('coup',7.28,-8);s('whoosh',7.15,-15);s('papier',7.7,-15);s('whoosh',8.55,-16);s('swish',8.5,-16);s('grand',9.0,-17);s('whoosh',9.3,-15);s('popg',9.72,-15)
# preuves
s('whoosh',9.92,-13);s('marteau',10.86,-6);s('whoosh',10.5,-16);s('etire',11.2,-18)
s('whoosh',11.6,-14);s('papier',11.85,-12);s('swish',12.08,-13);s('popg',12.2,-14);s('whoosh',12.2,-17)
s('whoosh',12.85,-12);s('papier2',12.92,-11);s('flash',12.98,-9);s('coup',13.0,-13);s('whoosh',13.7,-15);s('drame',13.76,-7)
# un autre chien
s('triste',15.0,-17);s('whoosh',14.96,-14);s('whoosh',15.55,-16);s('whoosh',16.04,-14);s('pop',16.14,-9);s('etire',16.2,-14);s('toc',16.4,-15);s('popg',16.64,-13)
# non coupable
s('whoosh',16.9,-14);s('marteau',17.3,-4);s('marteau',17.5,-4,ton=1.04)
s('foule',17.98,-7);s('whoosh',17.92,-14);s('pop',18.05,-11);s('pop',18.12,-13,ton=1.2)
for i in range(4):s('coup',18.2+i*.32,-15)
# dejeuner
s('whoosh',19.04,-13);s('fs_bird',19.2,-25,d=2.4,fo=.3);s('billets',19.68,-15);s('billets',19.84,-16,ton=1.1);s('whoosh',20.0,-16);s('verrou',20.86,-10);s('grince',20.93,-15);s('etire',21.42,-15)
s('whoosh',21.84,-13);s('triste',22.0,-10);s('toc',22.32,-17)
# rot
s('whoosh',22.5,-14);s('toc',22.95,-16);s('etire',23.18,-16);s('rot',23.42,-3);s('popg',24.02,-15)
# le lendemain
s('whoosh',24.24,-12);s('coup',24.34,-10);s('claque',24.88,-12);s('whoosh',25.2,-15);s('swish',25.28,-14);s('swish',25.95,-17);s('swish',26.45,-17)
# caniche
s('whoosh',26.87,-13);s('whoosh',27.35,-15);s('marteau',27.62,-3);s('aboi',27.86,-6);s('aboi',28.04,-7,ton=.94)
s('whoosh',28.12,-14);s('drame',28.24,-9);s('etire',28.6,-15);s('popg',28.55,-13);s('whoosh',28.75,-15)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
