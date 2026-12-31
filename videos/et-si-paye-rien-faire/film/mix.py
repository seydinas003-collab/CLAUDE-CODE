# Bande-son du film : voix + bruitages cales sur l'action + chants entendus dans l'histoire. Aucune musique de fond.
# (lancer d'abord : node evenements.mjs)
import numpy as np,subprocess,json,wave,sys
import sons_film as F
from sons import M,S,ton as tn
D=553.3;N=int(D*S);X=np.zeros((N,2),np.float32);C=dict(M);nb=0
def L(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
def reg(n,x):x=np.asarray(x,float);C[n]=np.repeat((x/abs(x).max()*.8)[:,None],2,1).astype(np.float32)
def s(x,t,db,a=0,d=None,ton=1,pan=0,fi=.003,fo=.06):
    global nb;nb+=1
    if x not in C:C[x]=L(f'sons/{x}.mp3')
    y=C[x][int(a*S):int((a+d*ton)*S) if d else None]
    if ton!=1:p=np.arange(0,len(y)-1,ton);y=np.stack([np.interp(p,np.arange(len(y)),y[:,c]) for c in(0,1)],1)
    y=y.astype(np.float32).copy()
    k=min(int(fi*S),len(y)//2);y[:k]*=np.linspace(0,1,k)[:,None];k=min(int(fo*S),len(y)//2);y[-k:]*=np.linspace(1,0,k)[:,None]
    m=(y**2).mean(1);w=2400;c=np.cumsum(np.r_[0,m]);q=np.sqrt((c[w:]-c[:-w]).max()/w) if len(m)>w else np.sqrt(m.mean()+1e-12)
    y*=min(10**(db/20)/max(1e-6,abs(y).max()),10**((db-7)/20)/max(1e-6,q))
    i=int(t*S);k=min(len(y),N-i)
    if k>0:X[i:i+k]+=y[:k]*np.array([1-max(0,pan)*.6,1+min(0,pan)*.6])
def fond(n,a,b,db):
    # ambiance continue de a a b (boucle fondue), db = niveau moyen
    y=C[n][:,0];y=y/np.sqrt((y**2).mean());n2=int((b-a)*S);z=np.zeros(n2,np.float32);f=S//2;p=0
    while p<n2:
        g=y.copy();g[:f]*=np.sqrt(np.linspace(0,1,f));g[-f:]*=np.sqrt(np.linspace(1,0,f));k=min(len(g),n2-p);z[p:p+k]+=g[:k];p+=len(g)-f
    f=min(int(.25*S),n2//3);z[:f]*=np.linspace(0,1,f);z[-f:]*=np.linspace(1,0,f);i=int(a*S);k=min(n2,N-i);X[i:i+k]+=(z[:k]*10**(db/20))[:,None]
mots=json.load(open('audio/mots.json'))['mots'];net=lambda w:w.lower().strip(' .,:;!?«»"…')
def m(mot,pres,dec=0):
    c=[w for w in mots if net(w[0])==mot and abs(w[1]-pres)<3.5];assert c,(mot,pres);return min(c,key=lambda w:abs(w[1]-pres))[1]+dec
for n in('plouf','rame','rire','toux','coin','verre','bouchon','craque','splat','vibre','notif','jingle','alarme','tele','magie','goutte','trous','scie','soupir'):reg(n,getattr(F,n)())
reg('rire2',F.rire(118,5,.17));reg('rire3',F.rire(250,6,.13));reg('aide1',F.aide());reg('aide2',F.aide(250))
reg('piece',F.piece(6));reg('bourdon',F.bourdon(11));reg('eau',F.eau(7));reg('ruisseau',F.eau(8,800));reg('oiseaux',F.oiseaux(9));reg('foule_parle',F.foule_parle(5));reg('claps',F.claps(2.6,150));reg('clap1',F.claps(.03,1))
E=json.load(open('audio/evenements.json'));P=[e for e in E['ev'] if e[0]=='plan'];T0=[e[1] for e in P]+[D]
# --- ambiances par lieu
AMB={'cave':('bourdon',-37),'fontaine':('eau',-33),'riviere':('ruisseau',-35),'hall':('piece',-44),'ministere':('piece',-43),'conseil':('piece',-43),'cuisine':('piece',-46),'appart':('piece',-46),'palier':('piece',-45),'concert':('piece',-42),'blanche':('piece',-47)}
i=0
while i<len(P):
    sc=P[i][2].split('|')[0];j=i
    while j<len(P) and P[j][2].split('|')[0]==sc:j+=1
    if sc in AMB:fond(AMB[sc][0],T0[i],T0[j],AMB[sc][1])
    i=j
fond('oiseaux',534.1,D,-41);fond('oiseaux',199.9,209.8,-43)
# --- automatismes : camera, pas, textes
r=np.random.default_rng(3);v=lambda:float(.92+.16*r.random())
for k,t,x in E['ev']:
    if k=='plan' and t>.1:
        q=x.split('|')[1]
        if q=='whip':s('swish',t-.12,-12,ton=v());s('whoosh',t-.16,-15,ton=v()*1.1)
        elif q=='push':s('whoosh',t-.17,-14,ton=v())
        elif q=='pull':s('whoosh',t-.2,-13,ton=.8*v())
    elif k=='go' and min(abs(t-u) for u in T0)>.4:s('whoosh',t-.12,-18,ton=.85*v())
    elif k=='choc':s('coup',t,-7,ton=v())
    elif k=='prix':s('pop',t,-12,ton=v());s('papier',t,-20)
    elif k=='pilule':s('popg',t,-12,ton=v()*1.1);s('inter',t+.03,-16)
    elif k=='bulle':s('pop',t,-13,ton=.85*v())
    elif k=='pensee':[s('goutte',t+.09*i,-15,ton=1+.18*i) for i in range(3)]
    elif k=='jour':s('papier2',t,-9,ton=v());s('ting',t+.22,-13)
    elif k=='journal':s('jingle',t+.02,-13);s('tele',t,-19)
    elif k=='sms':s('notif',t,-11)
    elif k=='smsmoi':s('swish',t,-13,ton=1.3);s('goutte',t+.05,-16)
TP={'toi':1,'ines':1.12,'basile':.85,'quartz':1.25}
for i,(t,w) in enumerate(E['pas']):s('talon',t,-15,ton=TP.get(w,1)*(1.05 if i%2 else .95))
# --- Partie 1
s('bois',.05,-12,d=.2);s('toc',m('rien',2.3),-13);s('caisse',3.3,-8);s('billets',3.45,-11)
for i in range(3):s('caisse',7.5+i*.16,-11,ton=1+.06*i)
s('toc',m('chaise',6.8),-13,ton=.9);s('ting',m('facile',9.3),-13);s('ressort',m('défaut',11.4),-13)
s('bourdon',12.3,-19,a=1,d=2.3,fi=.2,fo=.4);s('grave',12.35,-9);s('drame',m('servir',14.0),-11);s('verre',15.6,-9);s('ting',16.1,-9,ton=1.2)
s('etire',17.65,-14,ton=1.4);s('triste',19.95,-10);s('caisse',19.95,-17)
s('fs_gond',21.65,-15,a=1.0,d=.5,ton=1.2);s('verre',22.1,-12);s('toc',22.8,-10);s('grillon',22.9,-22,d=1.0)
s('pop',m('citron',24),-10,ton=1.3);s('ronfle',24.5,-18);s('fs_grunt2',25.15,-15);s('fs_clunk',26.4,-10)
s('papier2',26.95,-11);s('papier',28.0,-11);s('papier',28.7,-11);s('gribou',29.4,-16);s('papier2',30.35,-11);s('gribou',31.6,-16);s('papier2',33.05,-9);s('ting',33.6,-10)
s('toc',34.45,-12);s('caisse',m('euros',37.4),-9);s('drame',37.6,-16)
for i in range(3):s('papier',38.7+.3*i,-13,ton=1+.1*i);s('bip',38.75+.3*i,-15,ton=1+.12*i)
s('verre',40.6,-13,ton=1.3)
for i in range(6):s('goutte',41.4+i*.5,-18,ton=.7)
s('drame',42.85,-10);s('grillon',43.0,-20,d=1.4)
for i in range(6):s('touche',44.75+i*.13,-13,ton=(1,1.13,.94,1.2,.88,1.05)[i])
s('sonnerie',45.6,-15)
# --- Partie 2
s('fs_gond',46.6,-17,a=1,d=.5);s('ting',47.6,-14);s('ting',48.3,-14,ton=1.3);s('swish',49.3,-15);s('ting',49.35,-10,ton=1.5);s('scie',49.7,-20,d=.4)
s('talon',m('demande-t-elle',53.4),-14);s('ressort',54.5,-15);s('caisse',m('magnifique',55.8),-14);s('claps',55.95,-19,d=.7)
s('papier2',57.35,-9);s('gribou',58.6,-15);s('ting',m('ligne',58.7),-14)
for w,t in(('téléphone',61.8),('livre',63.0),('collègue',63.9)):s('claque',m(w,t),-11);s('fs_slam',m(w,t),-17)
s('gribou',64.6,-12);s('gribou',65.2,-12,ton=1.1);s('fs_run',65.9,-15,d=2.0,fo=.2);s('soupir',66.7,-16,ton=1.4)
s('verre',68.3,-10);s('verre',69.1,-13,ton=1.1);s('frein',m("s'arrête",71.3,-.25),-13,d=.35);s('popg',70.75,-11);s('ting',72.9,-10,ton=1.3)
s('ressort',74.05,-16);s('caisse',76.1,-10);s('triste',m('triste',77.6),-11);s('soupir',78.6,-15)
s('soupir',80.4,-14,ton=.9);s('fs_run',81.4,-14,a=.2,d=1.6,fo=.4);s('verre',81.8,-14);s('fs_slam',84.45,-10);s('grave',84.45,-13)
s('grillon',87.4,-23,d=1.4);s('fs_gond',88.0,-17,a=1,d=.7,ton=.85)
# --- Partie 3
s('bois',90.6,-11,d=.2);s('toc',m('horloge',91.8),-12);s('etire',92.3,-17);s('verre',93.7,-8);s('verre',94.4,-13,ton=1.15)
s('ressort',95.45,-13);s('bois',95.5,-13,d=.18);s('magie',97.2,-15);s('soupir',97.7,-17)
for i in range(8):s('et%d'%(i%5),99.2+i*.2,-14)
for i in range(8):s('bip',102.6+i*.13,-19,ton=.8+.05*i)
s('popg',m('huit',104.3),-12)
for i in range(4):s('pop',105.05+i*.28,-13,ton=1+.13*i)
s('fs_gond',107.0,-13,a=1,d=.7);s('fs_clunk',106.95,-13);s('vibre',108.55,-9);s('notif',109.2,-9);s('caisse',109.95,-7);s('billets',110.2,-11)
s('fs_hourra',111.6,-14,a=1.0,d=1.6,fi=.05,fo=.5);s('ressort',112.1,-13);s('grave',112.3,-12)
for i in range(7):s('toc',113.3+i*.13,-24,ton=1.7+.1*(i%2))
# --- Partie 4 : la chanson du canard
s('soupir',117.6,-14);s('grillon',117.0,-22,d=1.0)
reg('fred',F.air(F.voix,.17,-12,0,9));s('fred',118.75,-13)
reg('fred_i',F.air(F.voix,.2,0,bouche='ou'));s('fred_i',120.6,-20);s('rire3',123.2,-16)
s('gribou',122.0,-19);s('coin',m('coin',126.6),-8);s('coin',m('coin',127.0),-8,ton=1.06);s('croc',125.6,-12);s('verrou',126.1,-13);s('ronfle',128.0,-14)
s('coin',128.9,-14,ton=.8)
s('inter',129.8,-10);s('tele',129.85,-12);s('foule_parle',131.6,-25,d=2.8,fo=.1)
s('papier',133.0,-13);s('frein',m("s'arrête",135.6),-18,d=.3);s('grillon',135.5,-20,d=.8)
reg('ministre',F.air(F.voix,.19,-19,bouche='la'));s('ministre',136.5,-11);s('coin',138.8,-13);s('foule_parle',138.6,-19,d=1.1)
s('fs_clunk',140.2,-10);s('metal',140.25,-15);s('grave',141.5,-10);s('goutte',142.4,-13);s('pop',144.7,-12);s('pop',145.25,-12,ton=1.3)
s('fs_slam',147.5,-9);s('papier2',147.4,-11);s('ting',148.6,-16);s('coup',m('un',150.2),-11);s('claque',151.2,-9);s('coin',151.75,-14,ton=.7)
s('ressort',154.8,-14);s('goutte',156.0,-15)
for i in range(3):s('caisse',158.45+i*.2,-12,ton=1+.06*i)
s('billets',158.6,-12)
# --- Partie 5
s('soupir',161.4,-14);s('ronfle',162.9,-8);s('ronfle',163.75,-8,ton=.93);s('ronfle',164.9,-11);s('goutte',165.7,-14)
s('inter',166.45,-10);s('tele',166.5,-13);s('foule_parle',167.0,-24,d=2.2)
reg('orch',F.orchestre(7.2,2.0));s('orch',169.45,-14,fi=.15,d=7.4,fo=1.0);s('ronfle',171.6,-11,ton=.9);s('ronfle',172.9,-11,ton=.88);s('toc',171.0,-12)
s('ronfle',175.6,-14,ton=.9);s('claps',176.3,-20,d=.7)
s('fs_slam',178.35,-9);s('papier2',178.2,-11);s('coup',m('deux',179.8),-11);s('claque',181.2,-9);s('alarme',181.5,-15)
s('grillon',184.0,-22,d=1.6);s('soupir',185.6,-15);s('magie',187.0,-13);s('caisse',188.6,-15);s('plouf',m('canoë',190.6),-12);s('rame',191.3,-13);s('ting',192.0,-9);s('plouf',193.0,-16,ton=1.2)
s('etire',194.6,-15,ton=.7);s('eau',195.8,-21,d=1.6,fi=.2,fo=.3)
for i in range(3):s('rame',197.0+i*.85,-14,ton=v())
s('plouf',200.2,-11)
for i,t in enumerate((200.9,201.8,203.35,204.05,205.4,206.4,208.3)):s('rame',t,-10,ton=v())
s('foule_parle',201.0,-25,d=2.5);s('coin',204.6,-14,ton=1.3);s('magie',208.4,-16)
s('fs_slam',210.35,-9);s('papier2',210.2,-11);s('coup',m('trois',210.7),-11);s('claque',212.2,-9)
s('perce',213.9,-16,d=.5);s('verrou',214.8,-10);s('inter',215.6,-9);s('neon',215.7,-15)
s('magie',217.7,-15);s('alarme',m('rouge',219.9),-10);s('alarme',220.45,-13);s('neon',219.9,-16)
for i in range(4):s('toc',221.3+i*.22,-15,ton=1.4)
s('inter',222.7,-12);s('grillon',223.2,-22,d=1.8);s('ting',226.0,-14)
# --- Partie 6
for i in range(4):s('billets',228.6+i*.15,-14,ton=1+.05*i)
s('caisse',229.0,-11);s('verrou',230.0,-13);s('fs_clunk',230.5,-14);s('ressort',231.7,-15,ton=.8);s('soupir',232.0,-15);s('grillon',233.0,-20,d=2.2)
s('triste',235.3,-12);s('goutte',236.6,-19);s('goutte',237.6,-19);s('vibre',238.75,-13);s('vibre',240.95,-15);s('vibre',242.35,-15);s('papier',243.4,-15)
s('claps',244.8,-19,d=1.4);s('foule_parle',244.6,-26,d=3)
NT=((55,.36),(53,.3),(58,.34),(50,.44),(55,.3),(60,.5),(49,.6),(56,.4),(51,.55))
def mauvais(t,db,k0=0,k1=9,faux=1.0,nom='tb'):
    L=[];a=0
    for n,d in NT[k0:k1]:L.append((a,F.cuivre(F.hz(n),d,faux)));a+=d+.06
    reg(nom,F.colle(L));s(nom,t,db)
mauvais(248.85,-11);s('aide1',250.4,-15)
s('fs_grunt2',251.2,-15)
for i in range(8):s('clap1',252.15+i*.21,-13,ton=v())
s('soupir',253.3,-13);s('ting',255.0,-10);s('papier',255.3,-13);s('bois',255.9,-15,d=.2)
s('toc',257.9,-14);s('talon',260.2,-13);s('ting',261.0,-15);s('ressort',262.4,-15);s('caisse',263.25,-7);s('drame',263.4,-11)
for i in range(6):s('touche',265.0+i*.16,-14,ton=1+.04*i)
s('caisse',266.45,-9);s('grave',266.5,-10);s('bourdon',267.0,-23,a=1,d=4,fi=.3,fo=.4)
s('notif',272.1,-14)
for i in range(7):s('inter',272.4+i*.11,-17,ton=1.4+.1*(i%3))
s('triste',274.2,-10);s('grave',274.6,-15)
s('bois',276.7,-12,d=.2);s('bois',277.3,-12,d=.2,ton=1.1);s('grillon',278.8,-21,d=1.8)
mauvais(280.9,-15,3,6,.7,'tb2');s('soupir',282.2,-13)
s('soupir',284.4,-13);s('vibre',286.2,-14);s('etire',287.8,-16,ton=.8);s('verre',291.3,-8);s('ting',291.9,-10);s('verre',293.3,-13);s('magie',294.7,-12);s('ting',294.75,-9)
s('fs_gond',296.0,-12,a=1.0,d=.7);s('trous',296.4,-8);s('etire',297.3,-14,ton=.6);s('verre',298.0,-13)
for i in range(6):s('talon',298.9+i*.31,-12,ton=.8)
s('fs_gond',298.7,-15,a=1,d=.9,ton=.8)
# --- Partie 7 : la cave
s('drame',301.0,-9);s('grand',301.6,-12)
for i in range(9):s('verre',302.2+i*.28,-19,ton=.8+.07*(i%5))
s('verre',305.3,-9);s('goutte',306.2,-14);s('ting',m('nom',307.6),-9);s('grave',307.9,-12);s('coup',m('ministre',312.4),-10);reg('min2',F.air(F.voix,.13,-19,0,6,bouche='la'));s('min2',312.8,-17)
s('verre',313.4,-9);s('coup',m("d'orchestre",316.7),-11);s('ronfle',317.0,-13);s('verre',318.1,-9);s('coup',m('banquier',320.8),-11);s('rame',321.2,-10)
s('gribou',322.8,-11);s('gribou',323.4,-12,ton=1.1);s('triste',324.5,-13);s('plouf',325.9,-14)
s('drame',327.3,-10);s('caisse',328.6,-14);s('verre',329.6,-12);s('verre',330.4,-13,ton=1.1);s('swish',331.5,-13);s('ting',331.55,-9,ton=1.4);s('bouchon',332.6,-10);s('goutte',333.4,-13)
s('coin',m('chanter',336.4),-14);s('ronfle',m('dormir',337.1),-15);s('magie',m('rêver',337.9),-17);s('gribou',338.7,-13)
s('fs_grunt2',339.8,-14);s('inter',339.9,-10);s('talon',340.8,-12);s('talon',341.3,-12)
s('claque',342.5,-13);s('ressort',343.9,-14);s('caisse',345.95,-8);s('billets',346.2,-12);s('papier',347.8,-14);s('coin',348.9,-20)
s('goutte',351.5,-11);s('soupir',352.0,-18,ton=1.6);s('verre',352.5,-12,ton=1.4)
for i in range(5):s('caisse',353.0+i*.14,-12,ton=1+.07*i)
s('toux',357.35,-8);s('toux',357.8,-8,ton=.95);s('grave',356.0,-14)
for i in range(7):s('billets',358.9+i*.33,-14,ton=v())
for i in range(8):s('cran',361.8+i*.1,-18,d=.12,ton=1+.04*i)
s('popg',363.2,-12);s('caisse',364.4,-7);s('billets',364.7,-11);s('grave',364.45,-13)
s('fs_run',366.2,-19,d=1.2,fo=.3);s('triste',369.0,-11);s('verre',369.3,-13)
for i in range(6):s('touche',370.3+i*.17,-15,ton=1+.05*i)
for i in range(10):s('verre',372.0+i*.12,-19,ton=.8+.05*i)
s('caisse',374.0,-12);s('grand',375.3,-12);s('fs_slam',376.45,-9);s('triste',376.7,-10)
s('soupir',380.6,-13);s('fs_run',381.7,-13,d=2.4,fo=.2);s('verre',382.6,-14);s('soupir',383.6,-13,ton=1.4);s('triste',384.1,-14)
s('goutte',385.8,-14);s('swish',387.4,-14);s('notif',388.3,-14);mauvais(388.9,-21,0,3,.8,'tb3')
s('bois',390.0,-14,d=.2);s('claque',391.3,-13);s('caisse',394.4,-14);s('billets',394.6,-12)
s('grave',396.8,-9);s('bourdon',396.0,-20,a=1,d=3.2,fi=.3,fo=.4);s('verre',400.0,-12);s('ting',401.5,-13);s('soupir',403.8,-14)
for i in range(4):s('coup',405.4+i*.95,-17,ton=.7)
s('inter',407.3,-11);s('triste',408.0,-14,ton=.85);s('soupir',408.8,-13)
# --- Partie 8 : la revanche
s('fs_gond',410.8,-14,a=1,d=.6);s('bois',412.5,-10,d=.2);s('talon',413.7,-13);s('talon',414.1,-13);s('caisse',415.6,-13);s('claps',415.8,-20,d=.6)
s('claque',m('condition',417.4),-13);s('fs_run',418.4,-17,d=1.0,fo=.2);s('ressort',419.3,-11);s('bois',419.9,-10,d=.2,ton=.9);s('verre',420.4,-11)
s('caisse',421.4,-8);s('caisse',421.65,-9,ton=1.12);s('billets',422.8,-12);s('coup',424.3,-13);s('gribou',424.6,-15)
for i in range(4):s('ting',426.0+i*.6,-15,ton=.9+.06*i)
s('fs_slam',430.75,-8);s('verrou',431.15,-9);s('ting',431.9,-13);s('neon',432.9,-14);s('inter',433.4,-13);s('ting',435.0,-11);s('goutte',435.9,-14);s('rire',436.9,-15)
reg('duoa',F.air(F.voix,.17,-12,0,14,bouche='la'));reg('duob',F.air(F.voix,.17,-19,0,14,bouche='la'));s('duoa',437.85,-12,pan=-.4);s('duob',437.9,-12,pan=.4);s('alarme',438.8,-17);s('coin',439.6,-13);s('coin',439.85,-13)
s('claque',442.1,-15);[s('toc',441.9+i*.17,-12) for i in range(3)];s('fs_gond',442.4,-14,a=1,d=.4);s('magie',442.75,-15);s('frein',444.1,-17,d=.35);s('popg',444.15,-10);s('ting',445.9,-9);s('rire3',446.1,-13)
for i,t in enumerate((446.7,447.6,448.4)):s('rire',t,-11,ton=v(),pan=-.3);s('rire2',t+.25,-11,ton=v(),pan=.3)
s('fs_rires',446.9,-19,a=.4,d=2.4,fi=.1,fo=.5);s('metal',447.32,-9);s('neon',447.5,-17);s('vitre',447.35,-13,d=.2);s('craque',449.3,-9);s('coup',449.75,-9)
s('grand',451.2,-11);s('eau',451.4,-24,d=1.6,fi=.2,fo=.3);s('rame',452.0,-12);s('foule_parle',453.2,-22,d=1.7)
for i,t in enumerate((455.2,455.7,456.2,456.7)):s('rire',t,-12,ton=v());s('rire2',t+.1,-12,ton=v());s('rire3',t+.2,-13,ton=v())
s('fs_rires',455.2,-15,a=.4,d=2.0,fi=.05,fo=.3)
reg('ministre2',F.air(F.voix,.155,-17,0,10,bouche='la'));s('ministre2',457.7,-9);s('claps',458.8,-18,d=.9)
s('plouf',460.0,-11)
for i in range(9):s('rame',460.8+i*.58,-15,ton=.85+.05*(i%4));s('fs_grunt2',461.0+i*1.16,-26,ton=v()) if i<5 else 0
s('popg',463.2,-11)
for i,t in enumerate((466.9,468.0)):s('sonnerie',t,-9)
s('fs_clunk',468.9,-12);s('foule_parle',469.0,-22,d=.6);s('sonnerie',469.55,-7);s('sonnerie',470.1,-7,ton=1.1);s('sonnerie',470.6,-7,ton=1.2)
reg('bureau',F.air(F.voix,.13,-7,0,9,bouche='la'));s('bureau',470.95,-14);s('foule_parle',470.95,-15,d=1.0,ton=1.2)
s('sonnerie',472.2,-8,ton=1.3);s('sonnerie',472.8,-8,ton=1.4);s('splat',473.65,-5);s('plouf',473.7,-14,ton=.8);s('sonnerie',474.1,-22,ton=.55);s('goutte',474.6,-14,ton=.6)
s('verre',475.6,-10);s('fs_rires',476.4,-22,a=.4,d=.8);s('magie',478.2,-12);s('ting',478.25,-10);s('claque',480.2,-12);s('triste',480.5,-14)
s('fs_slam',482.7,-10);s('fs_gond',482.4,-16,a=1,d=.5);s('claque',m('renvoyés',484.2),-14);s('grave',484.3,-17);s('coup',m('deux',485.9),-11)
s('fs_hourra',486.95,-12,a=1.0,d=2.2,fi=.05,fo=.5);s('claps',487.1,-17);s('ressort',487.7,-13);s('ressort',488.4,-13,ton=1.1);s('flash',487.0,-13)
for i in range(6):s('cran',490.6+i*.2,-17,d=.12,ton=1+.05*i)
s('caisse',493.0,-7);s('billets',493.2,-10);s('magie',493.1,-15)
s('verre',496.7,-9);s('ting',498.15,-10);s('caisse',499.2,-8);s('billets',499.5,-11);s('fs_clunk',500.2,-12);s('ressort',501.9,-15);s('verre',503.0,-11);s('rire',503.7,-13)
# --- Partie 9
[s('toc',504.0+i*.15,-13) for i in range(2)];s('fs_gond',504.9,-13,a=1,d=.7);s('grave',506.0,-14);s('soupir',507.1,-14);s('verre',508.5,-13);s('grillon',508.9,-22,d=1.2);s('goutte',511.0,-14)
s('verre',512.3,-10);s('bouchon',512.75,-6);s('air',512.8,-13,d=1.2,fo=.6);s('magie',512.9,-9);s('magie',513.3,-17,ton=1.2);s('magie',515.0,-25,ton=.8)
for i in range(3):s('goutte',514.4+i*(.35+.1*i),-23,ton=1.2-.1*i)
s('grave',516.6,-15);s('etire',516.4,-21,ton=.5)
mauvais(517.6,-15,0,7,1.0,'tb4');s('aide1',519.4,-19);mauvais(520.2,-28,4,7,1.0,'tb5');s('aide2',520.5,-16);s('aboi',521.0,-16);s('aide1',521.95,-15)
s('claps',522.95,-16,d=1.6);s('rire3',523.3,-13);s('rire',524.1,-13);s('magie',525.8,-15);s('ting',m('souviendras',527.2),-11)
s('billets',528.4,-11);s('claque',530.0,-13);[s('toc',530.1+i*.2,-13) for i in range(3)];mauvais(530.6,-18,1,4,.75,'tb6');s('alarme',532.3,-17);s('aide2',532.9,-14)
for i in range(3):s('toc',533.1+i*.17,-13,ton=.7)
s('plouf',534.9,-13);s('ting',535.55,-9);s('rame',536.0,-11)
for i in range(14):s('rame',537.0+i*1.17,-14,ton=v())
s('ting',537.6,-13);s('sonnerie',539.75,-13);s('drame',540.0,-17);s('claque',m('aucun',544.0),-14);s('magie',545.1,-14);s('plouf',543.3,-15)
for i in range(9):s('inter',546.1+i*.12,-18,ton=1.3+.1*(i%3))
s('goutte',547.3,-13);s('inter',550.4,-8);s('ting',550.45,-8,ton=1.25);s('caisse',550.5,-17);s('fs_hourra',550.6,-20,a=1.0,d=1.0,fo=.4);s('pop',551.1,-10);s('toc',551.3,-14)
# la chanson revient, enfin presque juste : trombone, sifflet et voix dans le canoe
reg('fin1',F.air(F.cuivre,.19,-12,faux=.18));reg('fin2',F.air(F.sifle,.19,12));reg('fin3',F.air(F.voix,.19,-12,bouche='la'))
s('fin1',535.9,-23);s('fin2',541.6,-21);s('fin1',547.7,-23);s('fin3',547.72,-23);s('coin',552.75,-9);s('coin',552.98,-9,ton=1.06)
# --- voix devant : bruitages baisses quand elle parle
V=np.zeros((N,2),np.float32);y=L('../voix/narration-complete.mp3');V[:min(N,len(y))]=y[:N]
e=np.abs(V).max(1);k=2400;e=np.convolve(e,np.ones(k)/k,'same');g=1-.52*np.clip(e/.04,0,1)
rv=np.sqrt((V[np.abs(V).max(1)>.02]**2).mean());V*=10**(-16.5/20)/rv*.98
gain=float(sys.argv[1]) if len(sys.argv)>1 else 1.13;SFX=X*g[:,None].astype(np.float32);Y=gain*(V+SFX)
A=.89;a=np.abs(Y);Y=np.where(a>.6,np.sign(Y)*(.6+(A-.6)*np.tanh((a-.6)/(A-.6))),Y);k=int(.15*S);Y[-k:]*=np.linspace(1,0,k)[:,None]
w=wave.open('audio/mix.wav','wb');w.setparams((2,3,S,0,'NONE',''));q=(Y*8388607).astype('<i4');w.writeframes(q.reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3].tobytes());w.close()
d=lambda x:20*np.log10(np.sqrt((x.astype(float)**2).mean())+1e-9)
print(nb,'sons ; crete',round(20*np.log10(abs(Y).max()),1))
# rapport voix / bruitages quand elle parle, et plus long passage sans aucun bruitage
B=int(.5*S);n=N//B;v_=np.sqrt((V[:n*B]**2).reshape(n,-1).mean(1));x_=np.sqrt((SFX[:n*B]**2).reshape(n,-1).mean(1));par=v_>.03
rap=20*np.log10(v_[par]/(x_[par]+1e-6));print('voix au-dessus des bruitages : mediane',round(np.median(rap),1),'dB ; pire',round(rap.min(),1),'dB ; moments <3 dB :',[float(t) for t in (np.where(par)[0][rap<3]*.5)])
