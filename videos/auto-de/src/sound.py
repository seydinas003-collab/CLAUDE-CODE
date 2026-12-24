"""Musik (120 BPM) und V8-Motor, komplett synthetisch. python3 sound.py <ordner>"""
import sys,wave,numpy as np
SR=44100;rng=np.random.default_rng(7)
def save(p,x):
    x=np.tanh(x/np.abs(x).max()*1.3)/np.tanh(1.3)*.89
    if x.ndim==1:x=np.stack([x,x],1)
    w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def fft(x,f):
    X=np.fft.rfft(x);return np.fft.irfft(X*f(np.fft.rfftfreq(len(x),1/SR)),len(x))
lp=lambda x,c:fft(x,lambda f:1/(1+(f/c)**4));hp=lambda x,c:fft(x,lambda f:1-1/(1+(f/c)**4))
def engine(dur,pts):
    t=np.arange(int(dur*SR))/SR;rpm=np.interp(t,*zip(*pts))*(1+.006*lp(rng.normal(size=len(t)),6)*60)
    ph=np.cumsum(rpm/60/2)/SR;y=np.zeros_like(t)   # ph = Arbeitsspiele
    for i,(o,a) in enumerate(zip([0,.115,.25,.385,.5,.615,.75,.885],[1,.8,.95,.75,1,.85,.9,.8])):
        p=(ph+o)%1;y+=a*np.exp(-p*38)*np.sin(2*np.pi*p*9)
    n=rng.normal(size=len(t));y=np.tanh(2.2*y+.16*n*np.abs(y))
    y=fft(y,lambda f:.5/(1+(f/110)**2)+1.0*np.exp(-((f-190)/90)**2)+.7*np.exp(-((f-520)/220)**2)+.35*np.exp(-((f-1500)/800)**2))
    return hp(y,35)*(.35+.65*np.clip(rpm/6000,0,1))
def music(dur):
    N=int(dur*SR);out=np.zeros((N+SR*3,2))
    def put(s,at,g=1,pan=0):
        i=int(at*SR);
        if i>=N:return
        s=s[:len(out)-i];out[i:i+len(s),0]+=s*g*(1-pan);out[i:i+len(s),1]+=s*g*(1+pan)
    T=lambda d:np.arange(int(d*SR))/SR
    t=T(.45);kick=np.sin(2*np.pi*(46*t+ 9*(1-np.exp(-t*32))))*np.exp(-t*8)
    t=T(.3);clap=hp(rng.normal(size=len(t)),1100)*np.exp(-t*17)
    t=T(.06);hat=hp(rng.normal(size=len(t)),7000)*np.exp(-t*75)
    t=T(2.6);boom=np.sin(2*np.pi*(34*t+14*(1-np.exp(-t*7))))*np.exp(-t*1.7)+.25*lp(rng.normal(size=len(t)),500)*np.exp(-t*4)
    roots=[36.71,36.71,29.14,32.70] # D D B C
    for b in range(int(dur*2)+1):
        at=b*.5;bar=b//4;f=roots[bar%4]*2;full=b>=8
        if b%16==0:put(boom,at,.9)
        if full:
            if b%4 in(0,2) :put(kick,at,.95)
            if b%4==2:put(clap,at,.28)
            for k in range(4):put(hat,at+k*.125,.10 if k%2 else .16,.25*(-1)**k)
        for k in range(4):
            t=T(.13);s=sum(np.sin(2*np.pi*f*h*t)/h for h in range(1,9))*np.exp(-t*13)*np.minimum(1,t*300)
            put(lp(s,300+ (900 if full else 150)*((b%16)/16+.2)),at+k*.125,.26)
        if b%4==0:
            t=T(2.3);e=np.minimum(1,t/.5)*np.minimum(1,(2.3-t)/.4)
            for r,p in((2,-.5),(3,.5),(4 if bar%2 else 4.757,0)):
                s=sum(np.sin(2*np.pi*f*r*(1+d)*h*t)/h**1.4 for h in(1,2,3) for d in(-.003,.003));put(s*e,at,.035,p)
    x=out[:N];x[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;return x
if __name__=='__main__':
    o=sys.argv[1];save(o+'/musik.wav',music(40))
    save(o+'/anlassen.wav',engine(6,[(0,250),(.7,280),(.9,2100),(1.7,1000),(6,820)]))
    save(o+'/zug.wav',engine(9,[(0,2200),(2.6,6900),(2.7,4600),(5.2,7100),(5.3,5000),(7.2,6800),(9,3000)]))
    t=np.arange(int(.7*SR))/SR;save(o+'/wusch.wav',lp(hp(rng.normal(size=len(t)),350),3500)*np.exp(-((t-.35)/.12)**2))
