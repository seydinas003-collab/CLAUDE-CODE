# Bruitages fabriques par calcul (aucun droit d'auteur) : {nom: tableau stereo 48 kHz}
import numpy as np
S=48000;R=np.random.default_rng(5);T=lambda d:np.arange(int(d*S))/S;nz=lambda d:R.normal(size=int(d*S))
def fil(x,f):return np.fft.irfft(np.fft.rfft(x)*f(np.fft.rfftfreq(len(x),1/S)),len(x))
lp=lambda x,c:fil(x,lambda f:1/(1+(f/c)**4));hp=lambda x,c:fil(x,lambda f:1-1/(1+(f/c)**4))
def ton(a,b,d,sh):t=T(d);return np.sin(2*np.pi*np.cumsum(np.geomspace(a,b,len(t)))/S)*np.exp(-t*sh)*np.minimum(1,t*300)
def cloche(f,d,k=1):t=T(d);return sum(np.sin(2*np.pi*f*r*t+i)*a*np.exp(-t*q*k) for i,(r,a,q) in enumerate(((1,1,5),(2.76,.6,8),(5.4,.35,12),(8.9,.2,18))))
def whoosh(d,c0,c1):
    t=T(d);x=nz(d);a=hp(lp(x,c0),c0*.25);b=hp(lp(x,c1),c1*.25);k=np.sin(np.pi*t/d)**2;y=a/a.std()*(1-k)+b/b.std()*k;return y*np.exp(-((t-d*.55)/(d*.2))**2)
def clic(c,d,k):return hp(lp(nz(d),c),c*.2)*np.exp(-T(d)*k)
def col(*L):
    n=max(int(a*S)+len(x) for a,x in L);y=np.zeros(n)
    for a,x in L:i=int(a*S);y[i:i+len(x)]+=x/abs(x).max()
    return y
def papier(d,n,s):
    r=np.random.default_rng(s);y=np.zeros(int(d*S)+4000)
    for _ in range(n):
        i=int(r.random()**1.3*d*S);k=int(r.integers(120,1500));y[i:i+k]+=r.normal(size=k)*np.exp(-np.linspace(0,6,k))*r.random()
    return hp(lp(y,8500),900)
t=T(1.2);frein=(np.sin(2*np.pi*np.cumsum(1150-260*t+22*np.sin(2*np.pi*31*t))/S)+.6*np.sin(2*np.pi*np.cumsum(1730-330*t+30*np.sin(2*np.pi*27*t))/S))*(.7+.3*lp(nz(1.2),90)/.06)*.5+lp(hp(nz(1.2),900),3500)*.6
frein=np.nan_to_num(frein)*np.minimum(1,t*14)*np.minimum(1,(1.2-t)*9)
sonn=T(.42);sonnerie=(np.sin(2*np.pi*440*sonn)+np.sin(2*np.pi*480*sonn))*np.minimum(1,sonn*200)*np.minimum(1,(.42-sonn)*100)
crit=T(.5);imprim=(np.sign(np.sin(2*np.pi*46*crit))*.4+lp(nz(.5),3500)*.8)*(np.sin(2*np.pi*11*crit)>-.4)*np.sin(np.pi*crit/.5)**.4
def ronfle():
    t=T(.85);k=np.sin(np.pi*np.minimum(1,t/.5))**1.2*(t<.5);x=lp(nz(.85),420)*(.5+.5*np.sign(np.sin(2*np.pi*27*t)));y=hp(lp(nz(.85),2600),900)*np.where(t>.52,np.sin(np.pi*np.clip((t-.52)/.33,0,1)),0);return x/abs(x).max()*k+y/abs(y).max()*.25
def grince():
    t=T(.42);f=np.cumsum(420+260*t/.42+60*np.sin(2*np.pi*9*t))/S;return np.sign(np.sin(2*np.pi*f))*.3*np.sin(np.pi*t/.42)*(.6+.4*np.sin(2*np.pi*38*t))
def sirene():
    t=T(1.0);f=np.cumsum(760+240*np.sign(np.sin(2*np.pi*2.6*t)))/S;return lp(np.sign(np.sin(2*np.pi*f))*.4+np.sin(2*np.pi*f)*.6,3200)*np.minimum(1,np.minimum(t/.05,(1-t)/.3))
def rot():
    d=.72;t=T(d);f=np.cumsum(92+38*np.sin(np.pi*t/d)+9*np.sin(2*np.pi*13*t)+R.normal(size=len(t)).cumsum()*.0)/S;x=np.sign(np.sin(2*np.pi*f))*.5+np.sin(2*np.pi*f)*.6+lp(nz(d),900)*.5
    y=sum(lp(hp(x,a),b)*g for a,b,g in((90,420,1.),(420,760,.8),(950,1500,.3)));return y*(.55+.45*np.abs(np.sin(2*np.pi*17*t)))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.16)
def foule():
    d=1.7;t=T(d);y=np.zeros(len(t))
    for i in range(14):
        f0=170+R.random()*330;v=np.cumsum(f0*(1+.22*np.sin(np.pi*t/d*.9+R.random()))+f0*.02*np.sin(2*np.pi*(5+R.random()*2)*t))/S;q=sum(np.sin(2*np.pi*v*k+i)*g for k,g in((1,.5),(2,.8),(3,.6),(4,.35),(5,.2)));y+=q*np.minimum(1,np.maximum(0,t-R.random()*.12)/.08)
    y=y/abs(y).max()+lp(hp(nz(d),700),3000)*.35
    for _ in range(170):
        i=int(R.random()*(d-.03)*S);k=int(.012*S);y[i:i+k]+=R.normal(size=k)*np.exp(-np.linspace(0,7,k))*.55*R.random()
    return lp(y,5200)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.5)
def aboi():
    t=T(.17);f=np.cumsum(520-1500*(t-.05)**2*20-900*t)/S;return (np.sin(2*np.pi*f)+.6*np.sin(4*np.pi*f)+.4*np.sin(6*np.pi*f)+lp(nz(.17),2500)*.35)*np.sin(np.pi*np.minimum(1,t/.17))**.6
def marteau():return col((0,ton(420,150,.16,26)),(0,clic(3200,.05,95)),(.012,ton(190,95,.35,13)*.8),(.05,ton(260,120,.3,18)*.25))
def bzz(d=1.2,f0=560,n=1,graine=3):
    G=np.random.default_rng(graine);t=T(d);y=np.zeros(len(t))
    for i in range(n):
        f=f0*(1+(G.random()-.5)*.35*(n>1));w=f*(1+.05*np.sin(2*np.pi*(1.7+G.random())*t+G.random()*6)+.012*np.sin(2*np.pi*31*t));q=np.cumsum(w)/S+G.random();y+=sum(np.sin(2*np.pi*q*k)*g for k,g in((1,.8),(2,.7),(3,.5),(4,.35),(5,.22),(6,.12)))*(1+.25*np.sin(2*np.pi*(2.3+G.random()*2)*t+G.random()*6))
    return lp(hp(y,300),4200)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
def file_(d=.75):
    t=T(d);f=620*(1+.25*np.exp(-((t-.3)/.12)**2)-.22*(t/d));q=np.cumsum(f)/S;return lp(hp(sum(np.sin(2*np.pi*q*k)/k for k in range(1,7)),300),4500)*np.exp(-((t-.32)/.17)**2)
def inter():return col((0,clic(2600,.03,150)),(.004,ton(520,300,.05,60)*.5),(.045,clic(1700,.04,120)*.6))
def vitre():return col(*[(i*.17,ton(1250,820,.09,42)+clic(3400,.03,120)*.6+.25*ton(2480,2300,.12,30)[:int(.09*S)] if 0 else ton(1250,820,.09,42)) for i in range(3)],*[(i*.17,clic(3400,.03,120)*.6) for i in range(3)])
def ting():
    t=T(1.1);return sum(np.sin(2*np.pi*f*t)*g*np.exp(-t*k) for f,g,k in((1180,.8,3.2),(2360,.5,4.5),(3190,.4,6),(4720,.2,9)))
def etoile(k):
    t=T(.28);f=880*2**(k/12);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*13)
def neon():
    d=.75;t=T(d);g=((t<.06)|((t>.12)&(t<.2))|(t>.28)).astype(float);g=np.convolve(g,np.ones(90)/90,'same');return (np.sign(np.sin(2*np.pi*100*t))*.35+lp(hp(nz(d),1800),6500)*.8*np.exp(-((t%.14)*22)))*g*np.minimum(1,(d-t)/.3)
def grillon():
    d=2.4;t=T(d);return np.sin(2*np.pi*4300*t)*np.maximum(0,np.sin(2*np.pi*26*t))**2*((t%.62)<.3)*np.minimum(1,(d-t)/.2)
def gribou():
    d=.6;t=T(d);return lp(hp(nz(d),1500),5200)*np.abs(np.sin(2*np.pi*7.5*t))**1.5*np.minimum(1,(d-t)/.08)
def rugi(d=1.05,f0=95,graine=8):
    # rugissement : source glottale irreguliere (sous-harmoniques), formants qui s'ouvrent, souffle rauque
    G=np.random.default_rng(graine);t=T(d);e=np.minimum(1,t/.07)*np.minimum(1,((d-t)/.45))**1.3;j=np.interp(t,np.linspace(0,d,70),G.normal(0,.055,70));f=f0*(1+.55*np.sin(np.pi*np.minimum(1,t/d*1.15))**1.2+j);q=np.cumsum(f)/S
    y=sum(np.sin(2*np.pi*q*k+.6*np.sin(np.pi*q*k))/k**.65 for k in range(1,26));y*=1+.55*np.sin(np.pi*q)+.3*np.sin(2*np.pi*27*t)
    r=nz(d)*(.5+.5*np.abs(np.sin(np.pi*q)));y=np.tanh(y*.55)+.9*r;return (lp(hp(y,70),900)*1.0+lp(hp(y,900),2600)*.55)*e
def perce(d=.7):
    t=T(d);f=260*(1-np.exp(-t/.09))*(1-.06*np.sin(2*np.pi*3*t));q=np.cumsum(f)/S;y=sum(((q*k)%1-.5)*g for k,g in((1,.6),(2.01,.5),(5,.35),(9,.2)));return lp(hp(y+.18*nz(d),350),5200)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.1)
def bois():return col(*[(i*.18,ton(230,150,.12,34)+.0) for i in range(3)],*[(i*.18,clic(1500,.03,120)*.7) for i in range(3)])
def sable(d=.2):
    t=T(d);return lp(hp(nz(d),700),4200)*np.minimum(1,t/.02)*np.exp(-t*19)
def bouge():
    return col(*[(i*.09,clic(1900+(i%2)*500,.03,130)*(.6+.4*(i%3==0))) for i in range(5)],*[(i*.09,ton(420,300,.06,60)*.35) for i in range(5)])
def ressort(d=.5):
    t=T(d);f=np.cumsum(190+150*np.exp(-t*5)*np.abs(np.sin(2*np.pi*7*t))+70*t/d)/S;return (np.sin(2*np.pi*f)+.5*np.sin(4*np.pi*f+1)+.3*np.sin(6*np.pi*f))*np.exp(-t*7)*(.7+.3*np.sin(2*np.pi*24*t))
def talon():return col((0,clic(2600,.03,140)),(.002,ton(240,130,.09,42)*.7))
def coude():return col((0,lp(nz(.3),900)*np.exp(-T(.3)*16)),(0,ton(110,60,.22,16)*.8))
M={'ressort':ressort(),'talon':talon(),'moelle':coude(),'rugi':rugi(),'perce':perce(),'bois':bois(),'sable':sable(),'bouge':bouge(),'bzz':bzz(),'essaim':bzz(2.2,520,9,5),'passe':file_(),'inter':inter(),'vitre':vitre(),'ting':ting(),**{'et%d'%i:etoile(k) for i,k in enumerate((0,2,4,7,12))},'neon':neon(),'grillon':grillon(),'gribou':gribou(),'rot':rot(),'foule':foule(),'aboi':aboi(),'marteau':marteau(),'sirene':sirene(),'ronfle':ronfle(),'grince':lp(grince(),2600),'toc':col((0,ton(310,190,.13,34)),(0,clic(1900,.05,110)*.8)),'bisou':col((0,ton(700,1900,.09,6)*.7),(.085,clic(4200,.06,70)),(.09,ton(900,420,.08,30))),'whoosh':whoosh(.34,700,3600),'swish':whoosh(.2,1800,7000),'grand':whoosh(.62,350,2400),'pop':ton(360,1050,.1,16),'popg':ton(190,420,.14,14),
'papier':papier(.2,40,1),'papier2':papier(.34,70,2),'coup':col((0,ton(130,48,.4,10)),(0,clic(2500,.06,70)*.8)),'claque':col((0,clic(6500,.14,34)),(0,ton(210,75,.22,16)),(.004,clic(1500,.1,40))),
'flash':col((0,clic(7000,.05,120)),(.035,clic(9000,.35,11)),(.06,ton(3200,9000,.5,5)*.12)),'bip':ton(1850,1850,.12,3),'touche':col((0,ton(1336,1336,.09,2)),(0,ton(770,770,.09,2))),'sonnerie':sonnerie,
'metal':col((0,cloche(1870,.7,1.4)),(.012,cloche(2630,.5,2)),(.09,cloche(2210,.6,1.6)),(.1,clic(7000,.05,90))),'cran':col(*[(i*.028,clic(6000,.02,300)) for i in range(7)],(.2,cloche(2400,.25,4))),
'caisse':col((0,clic(5000,.05,80)),(.05,cloche(2093,.7)),(.13,cloche(2637,.9))),'billets':papier(.3,26,4),'frein':frein,'grave':col((0,ton(95,34,1.3,3)),(0,lp(nz(.5),300)*np.exp(-T(.5)*9)*.9)),
'croc':col((0,clic(3800,.05,70)),(.07,clic(2600,.05,70)),(.15,clic(3200,.05,80)),(.25,clic(2200,.05,80))),'imprime':imprim,'triste':col((0,ton(330,300,.26,4)),(.24,ton(277,250,.5,3.4))),'verrou':col((0,clic(4200,.03,150)),(.05,ton(240,150,.12,26))),'etire':ton(240,760,.34,3),
'drame':col((0,ton(110,41,1.1,3)),(0,cloche(147,1.1,.7)*.5),(0,clic(1200,.2,18))),'air':lp(nz(6),260)*(.8+.2*np.sin(2*np.pi*.9*T(6)))}
M={k:np.repeat((x/abs(x).max()*.8)[:,None],2,1).astype(np.float32) for k,x in M.items()}
