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
def passe(t,db=-9):s('fs_truck',t-.75,db,a=3,d=1.5,ton=1.5,fi=.5,fo=.55);s('grand',t-.18,db-1,pan=-.2)
def eclair(t):s('flash',t,-5);s('coup',t+.02,-13);s('pop',t+.24,-16);s('whoosh',t+.2,-17)
def tir(t,k=0):s('whoosh',t,-14);s('papier2',t+.08,-13);s('popg',t+.35,-18)
# 1 accroche
s('fs_bird',0,-24,d=2.4,fo=.3);s('swish',.06,-14);s('coup',.33,-7);s('fs_clunk',.34,-12,d=.4,ton=.8);s('popg',.62,-18);s('whoosh',1.42,-15);s('toc',1.8,-10,ton=.7);s('toc',2.12,-11,ton=.72)
# 2 riche
s('whoosh',2.42,-13);s('caisse',2.6,-11);s('billets',2.7,-12);s('billets',3.05,-14,ton=1.1);s('caisse',3.3,-14,ton=1.12);s('billets',3.4,-15,ton=.9)
# 3 la nuit
s('air',3.7,-30,d=3.7,fi=.2,fo=.2);passe(4.25,-8);passe(5.0,-9);passe(5.72,-8);passe(6.4,-11)
for q in(4.28,5.03,5.75):s('swish',q,-15)
s('fs_horn',5.15,-19,d=.5,fo=.2);s('whoosh',6.45,-14);s('etire',6.62,-17);s('drame',7.0,-13)
# 4 scotch et balai
s('whoosh',7.36,-13);s('swish',7.9,-15);s('coup',8.14,-9);s('toc',8.15,-9,ton=.7);s('papier',8.42,-11);s('etire',8.5,-14);s('claque',8.94,-9);s('popg',9.08,-17)
# 5 au bord de la route
s('whoosh',9.32,-13);s('fs_bird',9.4,-25,d=1.4,fo=.2);s('swish',9.62,-14);s('coup',9.85,-7);s('fs_clunk',9.86,-13,d=.4,ton=.8);s('popg',10.36,-17);s('whoosh',10.66,-15);s('fs_truck',10.9,-11,a=3,d=1.3,ton=1.45,fi=.6,fo=.15);s('grand',11.62,-8,pan=-.2);s('bip',11.8,-15)
eclair(12.0);s('drame',12.45,-15)
# 6 courrier
s('whoosh',12.77,-13);s('fs_bird',12.85,-25,d=1.6,fo=.2);s('fs_clunk',13.05,-16,d=.3,ton=1.2,pan=.3);s('papier',13.3,-14);s('swish',13.75,-15);s('fs_clunk',14.1,-12,d=.3,ton=1.1,pan=.3);s('popg',14.22,-16);tir(14.42)
# 7 il paie
s('whoosh',15.37,-14);s('fs_clunk',15.56,-12,d=.3,ton=1.3,pan=.3);s('pop',15.62,-9);s('billets',15.66,-8);s('billets',15.95,-10,ton=1.1);s('caisse',16.12,-9);s('billets',16.3,-13,ton=.92)
# 8 les suivants
s('grand',16.55,-11);eclair(16.75);s('triste',17.2,-16);s('grand',17.65,-10);eclair(17.85);s('fs_horn',18.05,-15,d=.5,fo=.15);s('popg',18.42,-16);s('swish',18.76,-18)
# 9 neuf mille
s('whoosh',18.95,-13)
for i in range(9):s('papier2',19.45+i*.17,-17+i*.4,ton=1+i*.03)
s('whoosh',19.9,-15);s('caisse',20.35,-13);s('billets',20.6,-13);s('caisse',20.85,-11,ton=1.12);s('whoosh',21.2,-16);s('billets',21.3,-14,ton=1.1);s('caisse',21.45,-10,ton=1.25)
# 10 le sherif
s('whoosh',22.05,-12);s('sirene',22.15,-17);s('fs_truck',22.15,-11,a=3,d=1.5,ton=1.4,fi=.05,fo=.1);s('croc',22.74,-13);s('whoosh',22.9,-15);s('grand',23.4,-8,pan=-.2);eclair(23.78);s('drame',23.95,-12)
# 11 il hesite
s('whoosh',24.37,-13);s('etire',24.55,-17);s('swish',24.95,-14);s('fs_clunk',25.12,-12,d=.3,ton=1.1,pan=.3);tir(25.22);s('drame',25.45,-14)
# 12 il paie
s('whoosh',25.85,-14);s('air',25.93,-33,d=1.4,fi=.1,fo=.1);s('croc',26.2,-19);s('billets',26.5,-11);s('caisse',26.62,-9);s('whoosh',26.5,-17);s('popg',26.92,-17)
# 13 banque
s('whoosh',27.2,-12);s('fs_truck',27.3,-11,a=3,d=2.2,ton=1.45,fi=.05,fo=.15);s('grand',27.42,-13);s('whoosh',27.75,-16);s('billets',28.0,-13);s('popg',28.4,-18);s('whoosh',28.7,-15);s('fs_truck',29.0,-13,a=3,d=1.5,ton=1.45,fi=.8,fo=.15);s('grand',29.9,-8,pan=-.2);s('bip',30.08,-15)
eclair(30.28);s('drame',30.62,-9);s('pop',30.62,-13)
# 14 le lendemain
s('whoosh',31.02,-14);s('fs_bird',31.1,-22,d=3,fo=.4);s('whoosh',31.5,-17);s('fs_clunk',31.78,-13,d=.3,ton=1.2,pan=.3);s('papier',32.18,-12);s('etire',32.6,-17);tir(33.22);s('drame',33.5,-9)
# 15 arnaque
s('whoosh',34.34,-14);s('triste',34.5,-15);s('popg',34.96,-16);s('whoosh',35.35,-16);s('grand',35.5,-15);s('swish',36.02,-15);s('swish',36.28,-17);s('whoosh',36.5,-15);s('claque',36.68,-11);s('papier',36.75,-12);s('papier',37.1,-15)
# 16 telephone
s('whoosh',37.62,-13);s('touche',37.75,-14);s('touche',37.88,-14,ton=1.1);s('touche',38.0,-14,ton=.92);s('sonnerie',38.15,-17);s('swish',38.45,-17);s('whoosh',38.5,-16);s('swish',38.95,-16);s('swish',39.4,-17);s('coup',39.82,-14)
# 17 le sherif demande
s('whoosh',40.12,-13);s('air',40.2,-33,d=1.9,fi=.1,fo=.1);s('pop',40.35,-15);s('whoosh',40.9,-15);s('papier',41.0,-17);s('popg',41.76,-16)
# 18 sa propre adresse
s('whoosh',42.04,-14);s('popg',42.5,-16);s('swish',42.85,-17);s('whoosh',42.95,-16);s('drame',43.42,-7);s('pop',43.42,-13)
# 19 menottes
s('cran',43.84,-6);s('metal',43.9,-8);s('whoosh',44.2,-16);s('triste',44.3,-13)
# 20 prison
s('whoosh',44.7,-13);s('metal',44.82,-11);s('verrou',44.95,-12);s('air',44.78,-33,d=3.2,fi=.2,fo=.2);s('whoosh',45.3,-16);s('popg',45.96,-17)
# 21 il dort
s('whoosh',46.32,-15);s('ronfle',46.5,-14);s('ronfle',47.3,-10)
# 22 chute muette
s('fs_bird',48.0,-22,d=2.2,fo=.4);s('whoosh',47.92,-15);passe(48.6,-8);s('flash',48.66,-6);s('caisse',48.95,-8);s('billets',49.1,-11);s('whoosh',49.05,-15);s('popg',49.62,-13)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
