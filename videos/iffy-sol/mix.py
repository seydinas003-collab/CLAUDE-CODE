# Bande-son : voix + bruitages cales sur l'action, sans musique (comme les references)
import numpy as np,subprocess,re,wave,sys,json
S=48000;B='sons/'
def L(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
LG=sys.argv[1];TM=json.load(open('src/temps-ref.json'));TR=json.load(open(f'audio/{LG}/temps.json'));END=float(re.search(r'END=([\d.]+)',open('src/story.js',encoding='utf8').read()).group(1))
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
# 1-3 : chaque metre d'ombre est facture
pas(.04,1.9,.19,-14)
for i,q in enumerate((.12,.5,.88,1.26,1.64)):s('bip',q,-8,ton=1-.05*i)
s('whoosh',1.92,-12);s('caisse',2.06,-7)
for i in range(4):s('ting',2.3+i*.17,-14,ton=1+.08*i)
s('fs_rires',2.2,-20,a=.4,d=.8,fi=.05,fo=.2)
s('whoosh',3.05,-13);s('ressort',3.48,-10);s('toc',3.66,-9);s('bip',3.68,-7);s('popg',3.7,-12)
# 4-7 : midi, puis le coucher du soleil
s('whoosh',4.3,-14);s('ting',4.5,-15);s('pop',5.12,-13);s('whoosh',5.3,-15);s('bip',5.62,-7);s('caisse',5.66,-14)
s('whoosh',6.42,-12);s('etire',6.6,-10)
for i,q in enumerate((6.75,6.98,7.2,7.42)):s('bip',q,-9,ton=1+.07*i)
s('whoosh',7.55,-13);s('drame',7.72,-6);s('grave',7.76,-6);s('caisse',7.8,-12)
# 8-11 : les gens trichent
s('whoosh',8.25,-13);s('pop',8.5,-12);s('ressort',8.75,-14);s('ressort',9.1,-15,ton=1.1)
s('whoosh',9.58,-12);pas(9.75,11.5,.16,-11,.75);s('pop',9.95,-11);s('fs_rires',10.85,-19,a=.4,d=.6,fi=.04,fo=.15)
s('whoosh',11.48,-13);pas(11.62,12.72,.29,-12,.85);pas(11.75,12.72,.15,-18,1.4);s('ting',11.85,-13);s('frein',12.75,-14,d=.3);s('popg',12.85,-11);s('ting',13.08,-12,ton=1.2)
s('whoosh',13.25,-13);s('grillon',13.4,-19);pas(13.45,14.55,.24,-13,.9);s('metal',14.62,-3);s('coup',14.62,-5);s('papier2',14.7,-10);s('etire',14.9,-17)
# 12-14 : vingt en poche, une idee
s('whoosh',15.4,-13);s('papier',16.05,-11);s('papier',16.5,-11);s('triste',16.85,-12)
s('whoosh',17.48,-14);s('bip',17.72,-8);s('bip',18.02,-8,ton=.9)
s('whoosh',18.52,-14);s('ting',19.22,-5);s('pop',19.22,-9)
# 15-18 : le parasol
s('whoosh',19.75,-13);s('claque',19.94,-7);s('swish',19.92,-8);s('popg',20.02,-9);s('ting',20.1,-10,ton=1.2)
s('whoosh',20.72,-13);pas(20.9,22.1,.2,-13);s('whoosh',22.1,-15);s('pop',22.62,-6);s('swish',22.6,-12)
for i in range(3):s('ressort',23.12+i*.16,-15,ton=1+.06*i)
s('caisse',23.72,-7);s('ting',23.76,-9);s('cran',24.32,-13)
# 19-20 : toute la ville
s('whoosh',24.92,-11);s('fs_hourra',25.1,-16,a=1.0,d=1.7,fi=.05,fo=.4)
for i in range(6):s('claque',25.05+i*.11,-14,ton=.9+.06*i)
s('whoosh',26.92,-13);pas(27.05,28.25,.2,-14,1.2);s('swish',27.3,-14);s('swish',27.8,-14)
s('whoosh',28.26,-13);s('triste',28.6,-10);s('whoosh',29.2,-14);s('grave',29.35,-9);s('fs_grunt2',29.4,-14)
# 21-22 : le ventilateur geant
s('whoosh',29.95,-14);s('inter',30.42,-3);s('sirene',30.5,-17);s('air',30.6,-12)
s('grand',31.0,-10);s('air',31.05,-7);s('air',31.7,-6,ton=.9);s('fs_rires',31.3,-19,a=.4,d=1.0,fi=.05,fo=.2)
s('air',32.6,-8,ton=1.1);s('papier2',32.8,-12);s('etire',32.95,-10);s('whoosh',33.1,-10);s('ressort',33.5,-7);s('whoosh',33.55,-8,ton=.8);s('coup',33.98,-8)
# 23-24 : les ombres reviennent
s('air',34.0,-13,ton=1.2)
for i,q in enumerate((34.62,34.84,35.02,35.18,35.32,35.44)):s('claque',q,-9,ton=.8+.05*i);s('bip',q+.1,-8,ton=1-.03*i)
s('grave',34.66,-9);s('whoosh',36.0,-13);s('papier2',36.18,-7);s('coup',36.3,-6);s('caisse',36.4,-9)
# 25-26 : le maire sans ombre
s('whoosh',37.05,-13);pas(37.2,38.85,.33,-13,.8);s('etire',38.0,-16);s('popg',38.15,-8);s('whoosh',38.84,-13);s('swish',39.05,-11);s('popg',39.05,-10,ton=1.2);s('drame',39.5,-9)
# 27-30 : le coffre, le contrat, le bingo
s('whoosh',39.95,-14);s('grillon',40.0,-20)
for i in range(4):s('cran',40.85+i*.13,-10,ton=1+.05*i)
s('verrou',41.3,-5);s('fs_gond',41.4,-9,a=1.0,d=.55);s('ting',41.6,-10)
s('papier',42.4,-10);s('popg',42.75,-13);s('papier2',43.05,-7);s('whoosh',43.1,-14)
s('swish',44.86,-9);s('papier2',44.9,-8);s('coup',45.0,-8);s('ting',45.05,-9);s('ting',45.2,-11,ton=1.25)
s('whoosh',45.5,-14);s('drame',45.95,-7);s('grave',46.35,-10)
# 31-34 : mamie, la fete
s('whoosh',46.6,-12);s('grand',46.7,-8);s('ting',46.8,-6);s('fs_hourra',46.8,-16,a=1.0,d=.8,fi=.04,fo=.2)
s('whoosh',47.72,-13);pas(47.9,49.2,.27,-13,.75);s('tampon' if 'tampon' in C else 'coup',48.45,-5);s('triste',48.6,-11)
s('whoosh',49.22,-13);s('fs_hourra',49.35,-13,a=1.0,d=1.5,fi=.05,fo=.4)
for i in range(6):s('ressort',49.45+i*.24,-14,ton=1+.05*(i%3))
s('caisse',49.95,-12);s('whoosh',50.92,-13);s('papier2',51.12,-6);s('papier',51.3,-10);s('swish',51.15,-10)
# 35-37 : le tarif de mamie
s('whoosh',51.98,-14);s('swish',52.3,-11);s('popg',52.72,-9);s('whoosh',52.98,-13);s('papier2',53.28,-7);s('coup',53.5,-7);s('ting',53.95,-12)
s('whoosh',54.98,-13);pas(55.1,56.75,.17,-15,1.1)
for i,q in enumerate((55.3,55.62,55.94,56.26,56.58)):s('bisou',q,-6,ton=1+.05*(i%3))
# 38-39 : abonne-toi, et la chute
s('whoosh',56.78,-14);s('pop',57.2,-9);s('bisou',58.12,-5);s('inter',58.22,-6);s('ting',58.26,-8,ton=1.25);s('swish',58.75,-12);s('popg',59.0,-12)
s('whoosh',59.25,-15);s('etire',59.95,-14);s('bisou',60.8,-1,ton=.8);s('grave',60.85,-9);s('ting',61.0,-14)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open(f'audio/{LG}/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print(LG,round(DUR,2),'rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
