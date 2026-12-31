# Bruitages et chants propres a ce film, fabriques par calcul (aucun droit d'auteur)
import numpy as np
from sons import S,T,nz,lp,hp,ton,cloche,clic,col
hz=lambda n:440*2**((n-69)/12);G=np.random.default_rng(11)
def env(n,a,r):e=np.ones(n);a=min(int(a*S),n//2);r=min(int(r*S),n//2);e[:a]=np.linspace(0,1,a);e[n-r:]*=np.linspace(1,0,r);return e
AIR=[(67,1),(72,1),(72,1),(71,1),(72,1),(74,1),(76,1),(72,2),(0,1),(65,1),(65,1),(0,2),(67,1),(74,1),(74,1),(72,1),(71,1),(74,1),(72,2),(0,2)]
def source(f,d,vib=.012,k=22,p=1.1):
    t=T(d);v=1+vib*np.sin(2*np.pi*5.3*t+G.random()*6)*np.minimum(1,t/.18);q=np.cumsum(f*v)/S+G.random()
    return sum(np.sin(2*np.pi*q*i)/i**p for i in range(1,k) if f*i<9000)
def voix(f,d,bouche='mm'):
    # chant par formants : 'mm' bouche fermee, 'la' bouche ouverte
    x=source(f,d);F={'mm':((280,90,1),(1100,200,.10),(2300,300,.03)),'la':((680,120,1),(1150,150,.7),(2600,250,.28)),'ou':((330,90,1),(800,130,.35),(2300,250,.05))}[bouche]
    y=np.fft.rfft(x);w=np.fft.rfftfreq(len(x),1/S);y=np.fft.irfft(y*sum(g/(1+((w-c)/b)**2) for c,b,g in F),len(x));return y*env(len(y),.03,.05)/abs(y).max()
def corde(f,d):return lp(source(f,d,.006,18,1.0),3400)*env(int(d*S),.09,.12)
def cuivre(f,d,faux=0):
    n=int(d*S);t=T(d);g=2**((faux*np.interp(t,np.linspace(0,d,9),G.normal(0,1,9))-faux*1.6*np.exp(-t*9))/12);q=np.cumsum(f*g*(1+.02*faux*np.sin(2*np.pi*4.1*t)))/S
    x=sum(np.sin(2*np.pi*q*i)*g2 for i,g2 in zip(range(1,16),(1,.95,.9,.8,.62,.5,.4,.3,.24,.18,.14,.1,.08,.06,.05)));x=np.tanh(x*.6)*(1-.25*min(1,faux)*np.abs(np.sin(2*np.pi*23*t)))
    return hp(lp(x+.05*nz(d)[:n],2600),90)*env(n,.05,.07)
def sifle(f,d):t=T(d);q=np.cumsum(f*(1+.01*np.sin(2*np.pi*5.5*t)*np.minimum(1,t/.15)))/S;return (np.sin(2*np.pi*q)+.1*np.sin(4*np.pi*q)+.03*nz(d)[:len(t)])*env(len(t),.03,.06)
def pizz(f,d=.5):t=T(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in(1,2,3,4,5))*np.minimum(1,t/.003)
def air(inst,q,tr=0,n0=0,n1=None,liaison=.94,**kw):
    L=[];t=0
    for n,l in AIR[n0:n1]:
        if n:L.append((t,inst(hz(n+tr),max(.09,l*q*liaison),**kw)))
        t+=l*q
    return colle(L)
def colle(L):
    y=np.zeros(max(int(a*S)+len(x) for a,x in L)+10)
    for a,x in L:i=int(a*S);y[i:i+len(x)]+=x/abs(x).max()
    return y
def orchestre(d,chute=None):
    # valse ; a "chute" l'orchestre se defait, un instrument apres l'autre
    q=.42;L=[];t=0;k=0;A=((48,(64,67,72)),(43,(62,65,71)),(45,(60,64,69)),(41,(60,65,69)))
    mel=(79,76,72,77,74,71,76,72,69,72,69,65)
    while t<d:
        b,ac=A[(k//3)%4];f=1 if not chute or t<chute else 2**(-(t-chute)*.09)
        if k%3==0:L.append((t,pizz(hz(b)*f,.7)))
        else:L+= [(t,corde(hz(n)*f,q*.7)*.5) for n in ac]
        if not chute or t<chute+.5:L.append((t,corde(hz(mel[k%12])*f,q*.98)))
        t+=q;k+=1
    y=np.zeros(int((d+1)*S))
    for a,x in L:
        i=int(a*S);x=x*.5/abs(x).max();x=x[:len(y)-i];y[i:i+len(x)]+=x
    return y
def eau(d,g=1200):
    y=lp(hp(nz(d),350),2600);y/=y.std();n=int(d*26)
    for _ in range(n):
        i=int(G.random()*(d-.09)*S);f=g*(.5+G.random());b=ton(f,f*1.7,.07,45)*G.random()*3;y[i:i+len(b)]+=b
    return y*env(len(y),.25,.4)
def plouf(k=1):return col((0,lp(nz(.7),1800/k)*np.exp(-T(.7)*8)),(.03,lp(hp(nz(.6),1500),6000)*np.exp(-T(.6)*9)*.5),(.12,ton(300/k,700/k,.12,22)*.5),(.24,ton(420/k,900/k,.09,28)*.4))
def rame():return col((0,lp(hp(nz(.5),300),1700)*np.sin(np.pi*T(.5)/.5)**2),(.34,ton(380,720,.08,35)*.35),(.43,ton(500,950,.07,35)*.3))
def oiseaux(d):
    y=np.zeros(int(d*S));t=.3
    while t<d-.5:
        f=2900+1500*G.random()
        for i in range(int(G.integers(2,6))):
            b=ton(f*(1+.2*G.random()),f*(.8+.5*G.random()),.07,16)*(.3+.7*G.random());a=int((t+i*.1)*S)
            if a+len(b)<len(y):y[a:a+len(b)]+=b
        t+=.7+1.8*G.random()
    return y
def claps(d,n,g=.9):
    y=np.zeros(int(d*S)+6000)
    for i in range(n):
        a=int(G.random()*d*S);c=hp(lp(nz(.05),2200+2500*G.random()),600)*np.exp(-T(.05)*95);y[a:a+len(c)]+=c/abs(c).max()*(.4+.6*G.random())
    return y
def rire(f=190,n=5,v=.15,b='la'):return colle([(i*v,voix(f*(1.18-.05*i),.1,b)*(1-.09*i)+.12*nz(.1)[:int(.1*S)]) for i in range(n)])
def toux():
    f=lambda:lp(hp(nz(.17),350),2600)*np.exp(-T(.17)*17)+ton(210,120,.17,18)*.8
    return colle([(0,f()),(.21,f()*.7)])
def coin():
    t=T(.19);f=np.cumsum(330+120*np.sin(np.pi*t/.19))/S;x=((f%1)-.5);return hp(lp(x,2600),650)*env(len(t),.01,.07)
def verre():return cloche(3100,.5,1.3)
def bouchon():return col((0,ton(380,1300,.07,20)),(0,clic(2500,.03,120)*.5))
def craque(d=.9):
    y=np.zeros(int(d*S)+3000)
    for _ in range(46):
        a=int(G.random()**1.7*d*S);c=clic(1500+4500*G.random(),.03,140)*G.random();y[a:a+len(c)]+=c
    return y
def splat():return col((0,lp(nz(.25),1300)*np.exp(-T(.25)*15)),(.02,ton(190,70,.25,14)*.9),(.1,lp(hp(nz(.3),500),2200)*np.exp(-T(.3)*12)*.6))
def vibre(d=.75):t=T(d);return lp(np.sign(np.sin(2*np.pi*155*t)),900)*((t%.42)<.3)*env(len(t),.01,.03)
def notif():return colle([(0,ton(1320,1320,.16,16)),(.09,ton(1760,1760,.28,11))])
def jingle():return colle([(i*.11,corde(hz(n),.13 if i<4 else .45)+pizz(hz(n),.13 if i<4 else .45)[:int((.13 if i<4 else .45)*S)]) for i,n in enumerate((67,67,72,71,76))])
def alarme():t=T(.5);return lp(np.sign(np.sin(2*np.pi*np.where(t%.25<.125,880,660)*t)),3000)*env(len(t),.01,.05)
def tele():return hp(lp(nz(.3),6000),500)*np.exp(-T(.3)*9)
def magie(n=9):return colle([(i*.07,ton(hz(84+(0,2,4,7,9,12,14,16,19)[i%9]),hz(84+(0,2,4,7,9,12,14,16,19)[i%9]),.6,6)) for i in range(n)])
def foule_parle(d):
    y=np.zeros(int(d*S))
    for _ in range(int(d*16)):
        l=.12+.16*G.random();a=int(G.random()*(d-l)*S);x=voix(110+150*G.random(),l,('la','ou','mm')[int(G.integers(3))]);y[a:a+len(x)]+=x*G.random()
    return lp(y,1500)*env(len(y),.3,.4)
def piece(d):return lp(nz(d),320)*env(int(d*S),.05,.05)
def bourdon(d):t=T(d);return (np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82.6*t+np.sin(2*np.pi*.13*t))+.25*np.sin(2*np.pi*110.4*t))*(1+.25*np.sin(2*np.pi*.21*t))*env(len(t),.6,.8)+lp(nz(d),240)*.5*env(len(t),.4,.5)
def aide(f0=430):t=T(.45);q=np.cumsum(f0*(1.6-.9*t/.45)*(1+.03*np.sin(2*np.pi*9*t)))/S;return (np.sin(2*np.pi*q)+.4*np.sin(4*np.pi*q))*env(len(t),.05,.15)
def trous():return col((0,lp(nz(.25),500)*np.exp(-T(.25)*13)),(.1,cloche(620,.3,3)*.4),(.02,clic(1800,.05,60)))
def goutte():return ton(700,1500,.09,30)
def soupir():return lp(hp(nz(.75),500),1900)*np.sin(np.pi*T(.75)/.75)**2
def scie():return lp(hp(nz(1.1),200),900)*np.sin(np.pi*T(1.1)/1.1)**1.5+.5*soupir_long()
def soupir_long():return ton(115,85,1.1,.2)*.25*np.sin(np.pi*T(1.1)/1.1)**2
