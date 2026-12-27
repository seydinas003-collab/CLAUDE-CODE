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
M={'rot':rot(),'foule':foule(),'aboi':aboi(),'marteau':marteau(),'sirene':sirene(),'ronfle':ronfle(),'grince':lp(grince(),2600),'toc':col((0,ton(310,190,.13,34)),(0,clic(1900,.05,110)*.8)),'bisou':col((0,ton(700,1900,.09,6)*.7),(.085,clic(4200,.06,70)),(.09,ton(900,420,.08,30))),'whoosh':whoosh(.34,700,3600),'swish':whoosh(.2,1800,7000),'grand':whoosh(.62,350,2400),'pop':ton(360,1050,.1,16),'popg':ton(190,420,.14,14),
'papier':papier(.2,40,1),'papier2':papier(.34,70,2),'coup':col((0,ton(130,48,.4,10)),(0,clic(2500,.06,70)*.8)),'claque':col((0,clic(6500,.14,34)),(0,ton(210,75,.22,16)),(.004,clic(1500,.1,40))),
'flash':col((0,clic(7000,.05,120)),(.035,clic(9000,.35,11)),(.06,ton(3200,9000,.5,5)*.12)),'bip':ton(1850,1850,.12,3),'touche':col((0,ton(1336,1336,.09,2)),(0,ton(770,770,.09,2))),'sonnerie':sonnerie,
'metal':col((0,cloche(1870,.7,1.4)),(.012,cloche(2630,.5,2)),(.09,cloche(2210,.6,1.6)),(.1,clic(7000,.05,90))),'cran':col(*[(i*.028,clic(6000,.02,300)) for i in range(7)],(.2,cloche(2400,.25,4))),
'caisse':col((0,clic(5000,.05,80)),(.05,cloche(2093,.7)),(.13,cloche(2637,.9))),'billets':papier(.3,26,4),'frein':frein,'grave':col((0,ton(95,34,1.3,3)),(0,lp(nz(.5),300)*np.exp(-T(.5)*9)*.9)),
'croc':col((0,clic(3800,.05,70)),(.07,clic(2600,.05,70)),(.15,clic(3200,.05,80)),(.25,clic(2200,.05,80))),'imprime':imprim,'triste':col((0,ton(330,300,.26,4)),(.24,ton(277,250,.5,3.4))),'verrou':col((0,clic(4200,.03,150)),(.05,ton(240,150,.12,26))),'etire':ton(240,760,.34,3),
'drame':col((0,ton(110,41,1.1,3)),(0,cloche(147,1.1,.7)*.5),(0,clic(1200,.2,18))),'air':lp(nz(6),260)*(.8+.2*np.sin(2*np.pi*.9*T(6)))}
M={k:np.repeat((x/abs(x).max()*.8)[:,None],2,1).astype(np.float32) for k,x in M.items()}
