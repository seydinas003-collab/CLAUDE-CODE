"""Musik (neu, 100 BPM, halbzeitiger Trap/Synth in f-Moll), Motoren, Reifenquietschen, Einschläge -> bg.wav. python3 ton.py <sound.py-Ordner>"""
import sys,numpy as np
sys.path.insert(0,sys.argv[1]);from sound import *
D=64.4;N=int(D*SR);mus=np.zeros((N+4*SR,2));fx=np.zeros((N+4*SR,2));r=np.random.default_rng(41)
def put(b,s,at,g=1,pan=0):
    i=int(at*SR);s=s[:max(0,len(b)-i)];b[i:i+len(s),0]+=s*g*(1-pan);b[i:i+len(s),1]+=s*g*(1+pan)
T=lambda d:np.arange(int(d*SR))/SR;nz=lambda n:r.normal(size=n)
t=T(.55);kick=np.sin(2*np.pi*(44*t+7*(1-np.exp(-t*38))))*np.exp(-t*6.5)
t=T(.28);snare=hp(nz(len(t)),1500)*np.exp(-t*19)+.7*np.sin(2*np.pi*190*t)*np.exp(-t*26)
t=T(.05);hat=hp(nz(len(t)),8500)*np.exp(-t*95)
t=T(.05);tick=np.sin(2*np.pi*2100*t)*np.exp(-t*130)
t=T(3.2);boom=np.sin(2*np.pi*(31*t+16*(1-np.exp(-t*8))))*np.exp(-t*1.5)+.35*lp(nz(len(t)),700)*np.exp(-t*5)
def bass(f,d):t=T(d);return np.tanh(2.2*np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.minimum(1,t*200)*np.minimum(1,(d-t)*30)*np.exp(-t*.9)
def pluck(f,d=.5):t=T(d);return lp(sum(np.sin(2*np.pi*f*h*t+h)/h for h in range(1,7)),2600)*np.exp(-t*9)
def pad(fs,d):
    t=T(d);e=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.5);return lp(sum(np.sin(2*np.pi*f*(1+q)*h*t)/h**1.3 for f in fs for h in(1,2,3) for q in(-.004,.004)),1500)*e
B=.6;R=[43.65,34.65,51.91,38.89];CH=[(174.6,207.7,261.6),(138.6,174.6,207.7),(207.7,261.6,311.1),(155.6,196,233.1)];ARP=[0,2,1,2,0,2,1,2]
still=lambda t:39.4<t<42.55
for b in range(int(D/B)+1):
    at=b*B;bar=(b//4)%4;ruhe=still(at);span=17.3<at<23 or 35.8<at<39.4
    if b%4==0:put(mus,pad(CH[bar],2.7),at,.05)
    if ruhe or at>D-1.2:continue
    if span:
        for k in(0,.5):put(mus,tick,at+k*B,.35,.3 if k else -.3)
        if b%2==0:put(mus,kick,at,.8);put(mus,kick,at+.18,.5)
        continue
    if b%4 in(0,):put(mus,kick,at,1);put(mus,bass(R[bar],1.1),at,.5)
    if b%4==1:put(mus,kick,at+B/2,.8);put(mus,bass(R[bar],.5),at+B/2,.45)
    if b%4==2:put(mus,snare,at,.5)
    if b%4==3 and bar%2:put(mus,kick,at,.7)
    for k in range(4 if b%8<6 else 6):q=4 if b%8<6 else 6;put(mus,hat,at+k*B/q,.13 if k%2 else .2,.3*(-1)**k)
    for k in range(2):put(mus,pluck(CH[bar][ARP[(b*2+k)%8]]*2),at+k*B/2,.1,.4*(-1)**k)
CUT=[1.9,3.4,5.65,9.65,11.5,13.3,15.5,17.25,20.45,22.95,28,29.1,30.4,32.3,35.85,43.45,46.45,49.05,50.8,54.45,56.15,57.7,60.8]
t=T(.6);wh=lp(hp(nz(len(t)),400),4200)*np.exp(-((t-.3)/.1)**2);wh/=np.abs(wh).max()
for c in CUT:put(fx,wh,c-.3,.3)
eng=lambda d,p:(lambda e:e/np.abs(e).max())(engine(d,p))
put(fx,eng(5.6,[(0,4200),(1.8,6900),(1.9,4800),(5.6,6900)])*np.linspace(1,.35,int(5.6*SR)),0,.42)
put(fx,eng(5.7,[(0,3000),(2.6,6600),(2.7,4600),(5.7,6900)]),11.5,.24);put(fx,eng(3,[(0,3600),(3,5200)]),17.3,.2);put(fx,eng(2,[(0,4500),(2,5200)]),30.4,.28);put(fx,eng(1.7,[(0,4200),(1.7,6900)]),54.45,.34);put(fx,eng(3.6,[(0,4000),(1.6,6700),(1.7,4700),(3.6,6600)]),60.8,.3)
def quietsch(d,f0,f1):
    t=T(d);f=np.linspace(f0,f1,len(t))*(1+.02*lp(nz(len(t)),25)*40/6);p=2*np.pi*np.cumsum(f)/SR
    y=np.sin(p+1.5*np.sin(p*.5))+.5*np.sin(2.02*p)+.8*hp(lp(nz(len(t)),3500),900)*.6;y*=np.minimum(1,t/.05)*np.minimum(1,(d-t)/.12)*(1+.4*np.sin(2*np.pi*23*t));return y/np.abs(y).max()
put(fx,quietsch(1.5,1150,900),6.4,.13);put(fx,quietsch(2.3,1250,780),33.0,.24);put(fx,lp(quietsch(2.9,620,430),1800),39.7,.16)
for a,g in((0,.7),(9.7,.8),(17.35,.8),(30.45,.8),(42.6,1.25),(35.3,.5)):put(fx,boom,a,g)
t=T(1.6);ris=hp(nz(len(t)),600)*(t/1.6)**3;ris/=np.abs(ris).max()
for a in(8.1,40.95):put(fx,ris,a,.3)
t=T(.5);pt=np.sin(2*np.pi*880*t)*np.exp(-t*9)+np.sin(2*np.pi*1318*np.maximum(0,t-.09))*np.exp(-np.maximum(0,t-.09)*9)*(t>.09)
for a in(15.65,29.2,43.42):put(fx,pt,a,.22)
for a in(20.6,21.3,22.0):put(fx,tick,a,.8)
m=mus[:N];m=m/np.abs(m).max();f=fx[:N];save('bg.wav',m*.5+f*.62)
