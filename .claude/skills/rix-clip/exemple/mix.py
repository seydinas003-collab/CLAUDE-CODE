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
W,F,P=('cc_whoosh-court','cc_flash-photo','cc_papier')
# 1 boite aux lettres
s('cc_pop-motion',.05,-15);s(W,.42,-19);s(P,1.1,-14);s('fs_clunk',1.22,-15,d=.5,ton=1.3,pan=.3);s('cc_swish',1.55,-17);s('cc_papier1',1.86,-14);s('fs_clunk',2.05,-10,d=.5,pan=.3);s('cc_petit-verrou',2.3,-12,pan=.3);s('fs_bird',0,-27,d=2.6,fo=.3)
# 2-3 voiture
s('cc_whooshS',2.6,-16);s('fs_truck',2.65,-22,a=3,d=2.3,ton=1.1,fi=.08);s('cc_pop-grave',3.05,-15);s(W,3.6,-19);s('fs_grunt2',3.95,-21,d=.5)
s('fa_moteur',4.8,-14,d=1.9,ton=1.35,fi=.05,fo=.2);s('fs_truck',4.84,-15,a=3,d=2.8,ton=1.45,fi=.05,fo=.15);s('cc_whoosh10',4.8,-14)
s('cc_radar',7.0,-15,d=.18,ton=1.3);s('cc_radar',7.22,-14,d=.18,ton=1.3);s('cc_whooshS',7.1,-8,pan=-.2);s(F,7.6,-6);s('cc_impact',7.62,-15,d=.4)
# 5 PV
s('fs_bird',8.1,-26,d=2,fo=.3);s('fa_marche',8.12,-19,d=.4);s('fs_clunk',8.5,-12,d=.4,ton=1.2,pan=.3);s('cc_papier2',8.84,-12);s('cc_etire',9.1,-17,d=.5);s(W,9.2,-17)
s('cc_page',9.92,-13);s('cc_impact-texte',10.5,-11,d=.8);s('cc_papier1',11.12,-13);s('cc_impact-choc',11.2,-20,d=.4);s(W,12.68,-17);s('cc_pop-motion',13.36,-15)
# 7
s('cc_swish',13.8,-16);s('cc_pop-grave',14.1,-16);s(W,14.8,-15);s(P,15.22,-15);s('cc_swish',16.25,-17);s(W,16.72,-18)
# 8
s('cc_whooshS',17.2,-17)
for i,t in enumerate((17.52,17.78,18.02,18.26)):s('cc_bois-pose',t-.02,-11,d=.3,ton=1+.05*i);s('cc_billets',t-.05,-16,d=.22)
s('cc_swish',18.6,-17);s('cc_bouton',18.95,-17,d=.2);s(F,19.16,-7);s(W,19.5,-16);s('cc_papier1',19.66,-14);s('fs_clunk',19.82,-10,d=.5);s('cc_petit-verrou',19.98,-12)
# 9 sherif
s('cc_whoosh10',20.15,-15);s('cc_vent',20.2,-31,d=5.2,fi=.3,fo=.3);s(P,21.4,-11);s('cc_papier-roule',21.58,-13,d=.4);s('cc_papier2',21.86,-15);s('cc_impact-grave',22.12,-16,d=1.3,fo=.6);s('cc_pop-motion',23.3,-22,ton=.7);s('cc_metal',24.4,-15,d=.4);s('cc_swish',24.15,-16);s(W,24.75,-17);s(F,25.0,-6);s('cc_impact',25.03,-15,d=.4)
# 11
s('cc_whooshS',25.45,-15);s('fs_bird',25.5,-23,d=2.1,fo=.3);s('fa_marche',25.55,-17,d=.65);s('fs_clunk',26.32,-12,d=.4,ton=1.2,pan=.3);s('cc_papier1',26.76,-13);s('cc_pop-motion',27.08,-17)
s(W,27.46,-16);s('cc_papier-roule',27.94,-10,d=.4);s(P,28.1,-11);s('cc_rire1',28.55,-15,d=1.45,fo=.2);s('cc_papier2',29.6,-14);s('cc_whoosh10',30.45,-16);s('cc_metal',31.1,-9);s('cc_impact-drame',31.13,-9,d=1.0,fo=.5);s('cc_etire',31.72,-17,d=.4);s('cc_impact-choc',31.78,-14,d=.4)
# 13
s('fs_run',32.1,-13,a=.9,d=.65,ton=1.2);s('cc_whooshS',32.05,-14);s('cc_billets',32.92,-10,d=.4);s('fs_run',33.3,-12,a=1.6,d=1.05,ton=1.25);s('cc_whoosh-court',33.6,-14)
s('cc_swish',34.36,-12);s('fs_clunk',34.64,-9,d=.5,ton=.85);s('cc_choc-sourd',34.65,-13);s('fa_moteur',34.76,-10,d=2.0,ton=1.4,fi=.03,fo=.2);s('fs_truck',34.8,-14,a=3,d=3.8,ton=1.5,fi=.05,fo=.15);s('cc_whoosh10',34.88,-12);s('cc_billets',35.2,-17,d=1);s('fs_horn',35.85,-19,d=.5);s('cc_billets',36.85,-15,d=.4);s(W,36.22,-15)
s('cc_radar',37.85,-15,d=.18,ton=1.3);s('cc_radar',38.05,-14,d=.18,ton=1.3);s('cc_radar',38.25,-13,d=.18,ton=1.3);s('cc_whooshS',38.06,-8,pan=-.2);s(F,38.58,-5);s('cc_impact',38.6,-13,d=.5);s('cc_billets',38.75,-20,d=.6);s('cc_pop-grave',38.86,-15);s('fs_rattle',39.1,-24,d=.5)
for t,db in((.74,-20),(1.9,-21),(3.45,-20),(4.52,-17),(5.47,-18),(8.57,-19),(10.38,-19),(10.98,-17),(13.42,-19),(14.72,-19),(16.14,-19),(18.35,-18),(19.73,-20),(20.97,-19),(22.04,-20),(23.97,-18),(24.74,-19),(25.55,-17),(26.74,-20),(28.04,-19),(29.27,-19),(31.04,-18),(32.04,-17),(33.24,-18),(34.07,-19),(34.95,-17),(35.97,-18),(36.86,-19),(37.94,-18),(40.84,-20)):s(W,t,db,ton=.85+(t*7%1)*.35)
for t,db in((2.52,-13),(6.46,-15),(7.4,-12),(9.78,-14),(12.6,-15),(17.13,-13),(19.4,-15),(20.06,-14),(27.36,-13),(30.36,-13),(33.68,-13),(34.78,-14),(37.34,-14),(38.36,-12),(39.62,-13)):s('cc_whooshS',t,db,ton=.9+(t*3%1)*.25)
# 15 chute
s('cc_papier2',39.8,-14);s('cc_vent',39.75,-31,d=2.1,fi=.2,fo=.4);s('cc_impact-grave',40.45,-15,d=1.3,fo=.6);s('cc_metal',40.97,-8);s('cc_metal',41.18,-13,ton=1.2);s('cc_pop-motion',41.27,-17,ton=.7)
# voix devant : bruitages baisses de 3 dB quand elle parle
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.3*np.clip(e/.05,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
Y=V+X*g[:,None]
# limiteur doux
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.12*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open('audio/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
print('rms global',round(20*np.log10(np.sqrt((Y**2).mean())),1),'crete',round(20*np.log10(abs(Y).max()),1))
