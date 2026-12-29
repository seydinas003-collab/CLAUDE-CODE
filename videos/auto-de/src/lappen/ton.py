"""Neue Musik (Uhr-Ticken, 92 BPM, dunkles Klavier und Streicher in d-Moll) + Effekte -> bg.wav. python3 ton.py <sound.py-Ordner>"""
import sys,json,numpy as np
sys.path.insert(0,sys.argv[1]);from sound import *
D=63.0;N=int(D*SR);mus=np.zeros((N+5*SR,2));fx=np.zeros((N+5*SR,2));r=np.random.default_rng(92)
def put(b,s,at,g=1,pan=0):
    i=int(max(0,at)*SR);s=s[:max(0,len(b)-i)];b[i:i+len(s),0]+=s*g*(1-pan);b[i:i+len(s),1]+=s*g*(1+pan)
T=lambda d:np.arange(int(d*SR))/SR;nz=lambda n:r.normal(size=n);f=lambda m:440*2**((m-69)/12)
def uhr(h):t=T(.09);return (np.sin(2*np.pi*h*t)*np.exp(-t*90)+.6*hp(nz(len(t)),4000)*np.exp(-t*160))
def klav(m,d=2.4):t=T(d);return sum(np.sin(2*np.pi*f(m)*k*(1+.0004*k*k)*t)*np.exp(-t*(1.6+.9*k))/k**1.5 for k in range(1,8))*np.minimum(1,t*400)
def streich(ms,d):t=T(d);e=np.minimum(1,t/.8)*np.minimum(1,(d-t)/.7);return lp(sum(np.sin(2*np.pi*f(m)*k*(1+q)*t+q*900)/k for m in ms for k in range(1,6) for q in(-.003,0,.003)),1900)*e
t=T(.6);kick=np.sin(2*np.pi*(41*t+6*(1-np.exp(-t*34))))*np.exp(-t*6)
t=T(.25);clap=lp(hp(nz(len(t)),900),7000)*np.exp(-t*22)
t=T(3);boom=np.sin(2*np.pi*(30*t+15*(1-np.exp(-t*8))))*np.exp(-t*1.6)+.3*lp(nz(len(t)),600)*np.exp(-t*5)
B=60/92;CH=[(50,57,62,65),(46,53,58,65),(43,55,58,62),(45,52,57,61)];HE=[(50,57,62,66),(47,54,59,62),(43,55,59,62),(45,52,57,64)]
for b in range(int(D/B)):
    at=b*B;bar=(b//4)%4;hell=34.9<=at<43.4;c=(HE if hell else CH)[bar];still=18.6<at<20.4
    put(mus,uhr(2400 if b%2 else 1900),at,.5,.35*(-1)**b);put(mus,uhr(2400),at+B/2,.16)
    if b%4==0:put(mus,streich(c[1:],4*B+.6),at,.045)
    if still:continue
    for k in range(2):put(mus,klav(c[(b*2+k)%4]+12),at+k*B/2,.2,.25*(-1)**k)
    if at>6.2:
        if b%4 in(0,2):put(mus,kick,at,.75);put(mus,klav(c[0]-12,1.6),at,.5)
        if b%4==3:put(mus,clap,at,.3)
        if b%4==1 and at>22:put(mus,kick,at+B/2,.5)
C=[s[2] for s in json.load(open('schnitt.json'))][:-1]
t=T(.5);wh=lp(hp(nz(len(t)),500),5000)*np.exp(-((t-.25)/.08)**2);wh/=np.abs(wh).max()
for c in C:put(fx,wh,c-.25,.22)
for a,g in((0,1.1),(3.92,.9),(15.9,1.1),(27.86,1),(43.68,.7),(48.4,.7)):put(fx,boom,a,g)
t=T(.18);st=lp(nz(len(t)),1800)*np.exp(-t*40);st/=np.abs(st).max()
for a in(3.92,17.04,33.54):put(fx,st,a,.9)
t=T(.5);pt=np.sin(2*np.pi*880*t)*np.exp(-t*9)+np.sin(2*np.pi*1318*np.maximum(0,t-.09))*np.exp(-np.maximum(0,t-.09)*9)*(t>.09)
for a in(9.68,11.12,12.56,25.22,36.18,37.14,38.26,38.98,39.78,42.42):put(fx,pt,a,.2)
t=T(1.5);ri=hp(nz(len(t)),700)*(t/1.5)**3;ri/=np.abs(ri).max();put(fx,ri,14.4,.3)
m=mus[:N];m/=np.abs(m).max();save('bg.wav',m*.5+fx[:N]*.55)
