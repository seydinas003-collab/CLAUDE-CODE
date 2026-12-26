# Bande-son : voix + bruitages cales sur l'action, sans musique (comme les references)
import numpy as np,subprocess,re,wave
S=48000;B='sons/'
def L(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
DUR=float(re.search(r'DUR=([\d.]+)',open('src/story.js',encoding='utf8').read()).group(1));n=int(DUR*S);v=L('audio/voix.wav');V=np.zeros((n,2),np.float32);V[:min(n,len(v))]=v[:n];X=np.zeros((n,2),np.float32);C={}
def s(x,t,db,a=0,d=None,ton=1,pan=0,fi=.003,fo=.06):
    y=C.setdefault(x,L(B+x+'.mp3'));y=y[int(a*S):int((a+d*ton)*S) if d else None]
    if ton!=1:p=np.arange(0,len(y)-1,ton);y=np.stack([np.interp(p,np.arange(len(y)),y[:,c]) for c in(0,1)],1)
    y=y.astype(np.float32).copy()
    k=min(int(fi*S),len(y)//2);y[:k]*=np.linspace(0,1,k)[:,None];k=min(int(fo*S),len(y)//2);y[-k:]*=np.linspace(1,0,k)[:,None]
    m=(y**2).mean(1);w=2400;c=np.cumsum(np.r_[0,m]);q=np.sqrt((c[w:]-c[:-w]).max()/w) if len(m)>w else np.sqrt(m.mean()+1e-12)
    y*=min(10**(db/20)/max(1e-6,abs(y).max()),10**((db-7)/20)/max(1e-6,q))
    i=int(t*S);k=min(len(y),n-i);X[i:i+k]+=y[:k]*np.array([1-max(0,pan)*.6,1+min(0,pan)*.6])
from sons import M;C.update(M)
# 1 — au telephone, dans sa voiture
s('fs_truck',0,-25,a=3,d=3.3,ton=1.05,fi=.02,fo=.2);s('pop',.02,-15);s('swish',.84,-20);s('swish',1.24,-20);s('etire',1.5,-20);s('grand',2.05,-10);s('fs_truck',2.2,-18,a=6,d=1.3,ton=1.1,fi=.1,fo=.25);s('popg',2.78,-15)
# 2 — il cherche
s('whoosh',3.2,-12);s('fs_bird',3.28,-25,d=4.8,fo=.4);s('swish',3.5,-19);s('swish',3.92,-17,pan=.2);s('whoosh',3.95,-18);s('swish',4.3,-19);s('swish',4.66,-17,pan=-.2);s('popg',4.96,-16);s('whoosh',4.95,-19);s('pop',5.28,-17)
s('whoosh',5.45,-13);s('swish',5.66,-18);s('etire',5.94,-18);s('whoosh',6.0,-18);s('triste',6.26,-15);s('whoosh',6.58,-13)
s('pop',6.76,-11,pan=.3);s('swish',7.1,-19);s('whoosh',7.28,-16);s('pop',7.4,-12,ton=1.15,pan=-.3);s('popg',7.72,-17);s('etire',7.98,-14)
s('grand',8.0,-13);s('fs_run',8.12,-12,a=.9,d=.42,ton=1.2);s('swish',8.5,-11);s('fs_clunk',8.78,-9,d=.5,ton=.85);s('coup',8.8,-14);s('fs_truck',9.0,-12,a=3,d=2.4,ton=1.4,fi=.04,fo=.2);s('grand',9.45,-13)
# 3 — il appelle
s('whoosh',10.2,-15);s('verrou',10.24,-17);s('touche',10.52,-15);s('touche',10.66,-15,ton=1.12);s('touche',10.8,-16,ton=.9);s('sonnerie',10.98,-20);s('popg',11.14,-18)
# 4 — le sherif
s('whoosh',11.36,-13);s('air',11.45,-33,d=2.7,fi=.2,fo=.2);s('fs_clunk',11.5,-15,d=.35,ton=1.5);s('croc',11.8,-13);s('whoosh',12.02,-16);s('swish',12.6,-21);s('whoosh',13.1,-17);s('popg',13.54,-18);s('croc',13.97,-18)
# 5 — le retro
s('fs_truck',14.15,-24,a=6,d=3.3,fi=.1,fo=.1);s('whoosh',14.08,-14);s('swish',14.36,-19);s('swish',14.64,-17);s('grand',14.95,-13);s('pop',15.6,-14);s('whoosh',15.88,-17);s('drame',16.05,-13);s('swish',16.62,-20);s('whoosh',16.85,-14);s('etire',16.96,-13)
# 6 — la fuite
s('whoosh',17.36,-13);s('verrou',17.6,-14);s('fs_truck',17.72,-11,a=3,d=3.9,ton=1.5,fi=.05,fo=.1);s('grand',17.74,-12);s('whoosh',18.4,-14);s('pop',18.64,-15);s('whoosh',18.92,-16);s('drame',18.95,-17);s('grand',19.5,-13)
s('bip',20.0,-15);s('bip',20.18,-14);s('bip',20.36,-13);s('grand',20.3,-7,pan=-.2);s('flash',20.7,-5);s('coup',20.72,-13)
# 7 — l'affiche
s('whoosh',21.34,-14);s('air',21.4,-33,d=4.6,fi=.2,fo=.2);s('papier',21.64,-13);s('whoosh',22.0,-17);s('pop',22.24,-15);s('popg',22.56,-18);s('claque',23.04,-15);s('imprime',23.0,-15);s('imprime',23.3,-17,d=.3)
s('papier2',23.4,-13);s('whoosh',23.88,-16);s('coup',24.02,-11);s('whoosh',24.62,-16);s('caisse',25.0,-13);s('whoosh',25.36,-18)
# 8 — le matin
s('grand',25.95,-14);s('fs_bird',26.03,-22,d=3.6,fo=.3);s('fs_run',26.1,-20,a=.9,d=.75);s('fs_clunk',26.95,-12,d=.4,ton=1.2,pan=.3);s('papier',27.32,-12);s('whoosh',27.28,-17);s('swish',27.76,-20);s('pop',28.1,-15);s('whoosh',28.3,-14);s('papier2',28.42,-14);s('drame',28.72,-15);s('whoosh',28.94,-14);s('popg',29.18,-14);s('swish',29.44,-15)
# 9 — le poste
s('whoosh',29.64,-13);s('fs_truck',29.72,-14,a=3,d=1.3,ton=1.4,fi=.1,fo=.2);s('frein',30.02,-13,d=.78);s('coup',30.74,-14);s('fs_clunk',30.84,-13,d=.4,ton=.9)
# 10 — sur le bureau
s('swish',30.98,-13);s('claque',31.1,-5);s('coup',31.12,-8);s('whoosh',31.4,-16);s('papier',31.62,-19);s('whoosh',32.26,-16);s('swish',32.74,-20);s('popg',33.5,-18);s('whoosh',33.62,-16);s('papier',33.8,-13);s('popg',34.42,-20,ton=.8);s('whoosh',34.88,-15);s('swish',35.0,-18);s('metal',35.6,-13);s('whoosh',35.82,-15);s('cran',36.12,-8);s('metal',36.2,-9);s('drame',36.2,-12)
# 11 — 900 dollars
s('whoosh',36.82,-15);s('billets',37.06,-13);s('whoosh',37.3,-17);s('billets',37.6,-11);s('caisse',37.66,-10);s('etire',37.95,-19);s('whoosh',38.34,-16);s('popg',38.42,-16);s('swish',38.78,-17);s('billets',39.04,-10);s('whoosh',39.08,-16);s('triste',39.36,-12)
# 12 — dehors
s('whoosh',39.74,-13);s('fs_bird',39.85,-24,d=3.6,fo=.4);s('fs_clunk',39.88,-14,d=.4,ton=.8);s('fs_run',39.95,-20,a=.9,d=.95,ton=.8);s('whoosh',40.62,-15);s('pop',40.94,-14);s('swish',41.2,-19);s('swish',41.5,-19);s('etire',41.7,-13);s('whoosh',41.8,-15);s('touche',42.1,-16);s('touche',42.22,-16,ton=1.12);s('swish',42.5,-20);s('sonnerie',42.95,-18)
s('whoosh',43.08,-15);s('fs_truck',43.2,-14,a=6,d=2.6,ton=.95,pan=.1,fi=.4,fo=.7);s('croc',44.02,-9);s('fs_horn',44.42,-14,d=.4);s('whoosh',45.12,-13);s('triste',45.3,-10);s('fs_bird',45.1,-24,d=.9,fo=.3)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=1.13*(V+X*g[:,None])
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open('audio/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print('rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
