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
# 1 panneau
s('fs_bird',0,-24,d=1.7,fo=.2);s('swish',.06,-14);s('coup',.33,-7);s('fs_clunk',.34,-13,d=.4,ton=.8);s('popg',.62,-18);s('swish',1.1,-20)
# 2 prison
s('whoosh',1.5,-12);s('metal',1.72,-15);s('air',1.6,-33,d=2.4,fi=.2,fo=.2);s('whoosh',2.25,-14);s('pop',2.32,-16);s('whoosh',3.05,-16);s('etire',3.22,-19);s('popg',3.56,-17)
# 3 facture
s('whoosh',3.92,-13);s('fs_bird',4.0,-25,d=3,fo=.3);s('billets',4.2,-15);s('whoosh',4.85,-17);s('etire',5.05,-16);s('billets',5.42,-9);s('billets',5.7,-11,ton=1.1);s('billets',5.98,-13,ton=.92);s('swish',5.85,-18);s('triste',6.24,-12)
# 4 lit, petit-dejeuner
s('whoosh',6.98,-13);s('metal',7.12,-14);s('air',7.05,-33,d=2.7,fi=.2,fo=.2);s('whoosh',7.8,-14);s('pop',8.1,-14);s('caisse',8.3,-18);s('whoosh',8.7,-14);s('fs_clunk',8.92,-14,d=.3,ton=1.6);s('caisse',9.1,-17,ton=1.12)
# 5 il fonce, radar
s('whoosh',9.72,-12);s('fs_truck',9.8,-11,a=3,d=2.2,ton=1.45,fi=.05,fo=.1);s('grand',9.95,-13);s('popg',10.62,-18);s('whoosh',10.86,-14);s('bip',11.3,-15);s('bip',11.48,-14);s('bip',11.66,-13);s('grand',11.6,-8,pan=-.2);s('flash',11.98,-5);s('coup',12.0,-13);s('pop',12.24,-14);s('flash',12.94,-9);s('whoosh',12.62,-16);s('swish',13.3,-19)
# 6 amende
s('whoosh',13.72,-13);s('air',13.8,-33,d=1.4,fi=.1,fo=.1);s('croc',14.04,-16);s('whoosh',14.22,-16);s('papier',14.34,-13);s('claque',14.7,-11);s('popg',14.96,-18)
# 7 bisou
s('whoosh',15.12,-13);s('fs_bird',15.2,-25,d=1.1,fo=.2);s('fs_clunk',15.32,-16,d=.3,ton=1.2,pan=.3);s('whoosh',15.6,-17);s('etire',15.9,-18);s('papier2',16.3,-14);s('bisou',16.42,-6);s('whoosh',16.72,-17)
# 8 menottes
s('grand',17.08,-14);s('fs_bird',17.15,-23,d=2.5,fo=.3);s('swish',17.5,-17);s('metal',17.64,-14);s('cran',17.98,-8);s('metal',18.08,-9);s('whoosh',18.2,-16);s('pop',18.55,-17);s('etire',18.86,-15);s('caisse',18.98,-13);s('whoosh',18.92,-17)
# 9 il dort
s('whoosh',19.57,-14);s('ronfle',19.72,-12);s('ronfle',20.5,-13,ton=.95);s('whoosh',20.12,-17)
# 10 loue
s('whoosh',20.92,-13);s('fs_bird',21,-24,d=1.9,fo=.2);s('grand',21.55,-12);s('coup',21.95,-6);s('claque',21.95,-9);s('caisse',22.15,-14)
# 11 riche
s('whoosh',22.82,-14);s('billets',22.95,-11);s('billets',23.3,-14,ton=1.1);s('caisse',23.32,-11);s('pop',23.8,-15);s('whoosh',23.55,-17);s('billets',23.95,-15,ton=.9);s('popg',24.3,-17);s('caisse',24.56,-12,ton=1.1);s('whoosh',24.6,-17);s('billets',24.9,-16);s('swish',25.3,-18);s('billets',25.5,-15)
# 12 libre
s('whoosh',26.0,-14);s('air',26.1,-33,d=5.4,fi=.2,fo=.2);s('fs_run',26.45,-17,a=.9,d=.65,ton=.85);s('metal',27.2,-15);s('verrou',27.4,-10);s('metal',27.48,-10,ton=.8);s('coup',27.74,-11);s('pop',27.64,-17);s('whoosh',28.2,-15);s('swish',29.05,-18);s('drame',29.32,-15)
# 13 pitie
s('whoosh',29.62,-13);s('swish',30.25,-19);s('whoosh',30.5,-14);s('grand',30.72,-13);s('etire',30.8,-15);s('triste',31.28,-14)
# 14 retour
s('whoosh',31.52,-13);s('fs_bird',31.6,-24,d=2.4,fo=.3);s('fs_run',31.65,-15,a=.9,d=.95,ton=.78);s('whoosh',32.54,-15)
for q in(32.72,32.94,33.16):s('toc',q,-7)
s('whoosh',33.3,-17);s('popg',33.84,-19)
# 15 le sherif ouvre
s('verrou',34.08,-12);s('grince',34.12,-14);s('drame',34.42,-11);s('pop',34.42,-15);s('etire',34.62,-19);s('whoosh',34.92,-15);s('croc',35.6,-13);s('whoosh',36.08,-14);s('drame',36.24,-9);s('pop',36.24,-14);s('whoosh',37.1,-16)
# 16 chez moi
s('swish',37.9,-19);s('whoosh',38.35,-15);s('swish',38.85,-18);s('popg',39.77,-17);s('whoosh',39.92,-15);s('popg',40.36,-15,ton=1.2)
# 17-18 menottes, prison
s('cran',40.52,-7);s('metal',40.64,-8);s('whoosh',41.0,-16);s('caisse',41.06,-13);s('whoosh',41.42,-13);s('metal',41.5,-13);s('air',41.5,-33,d=2.2,fi=.1,fo=.2);s('pop',41.62,-16);s('whoosh',42.1,-16);s('fs_clunk',42.24,-14,d=.3,ton=1.6);s('caisse',42.4,-15,ton=1.12);s('whoosh',43.08,-17);s('popg',43.42,-15)
# 19 le sherif dort
s('whoosh',43.68,-14);s('ronfle',43.95,-9,ton=.8);s('whoosh',44.5,-17);s('pop',44.72,-17);s('ronfle',44.95,-8,ton=.76)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
