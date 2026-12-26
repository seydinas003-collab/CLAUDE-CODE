# Mixe la voix, des bruitages synthétisés et une nappe discrète. Usage: mix.py fr|de
import numpy as np, soundfile as sf, json, sys
from scipy.signal import butter, sosfilt
L=sys.argv[1]; v,sr=sf.read(f'audio/voice_{L}.wav',dtype='float32'); n=len(v); fx=np.zeros(n); rg=np.random.default_rng(3)
T=lambda d:np.arange(int(d*sr))/sr
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def whoosh():
    t=T(.34); return bp(rg.normal(size=len(t)),350,2600)*np.sin(np.pi*t/.34)**2*.16
def pop():
    t=T(.09); return np.sin(2*np.pi*(420*t+1900*t**2))*np.exp(-t*45)*np.minimum(1,t*600)*.20
def tap():
    t=T(.06); return (np.sin(2*np.pi*1150*t)*.5+bp(rg.normal(size=len(t)),1500,6000)*.7)*np.exp(-t*110)*.28
def tick():
    t=T(.05); return np.sin(2*np.pi*1650*t)*np.exp(-t*120)*np.minimum(1,t*900)*.13
def key(): 
    t=T(.03); return bp(rg.normal(size=len(t)),1800,7000)*np.exp(-t*170)*.22
def ding():
    t=T(.7); return sum(np.sin(2*np.pi*f*t)*a for f,a in((1046.5,.6),(1568,.4),(2093,.2)))*np.exp(-t*6)*np.minimum(1,t*400)*.11
def buzz():
    t=T(.3); return np.tanh(3*np.sin(2*np.pi*150*t))*np.minimum(1,(.3-t)*25)*(np.sin(2*np.pi*7*t)>-.3)*.07
for k,t in json.load(open(f'audio/sfx_{L}.json')):
    y=globals()[k](); i=int(t*sr); m=min(len(y),n-i)
    if m>0: fx[i:i+m]+=y[:m]
# musique de fond originale, douce : accords, basse, petite mélodie, batterie légère (96 BPM)
t=np.arange(n)/sr; bed=np.zeros(n); bt=60/96; Fq=lambda k:440*2**((k-69)/12)
def put(y,s):
    i=int(s*sr); m=min(len(y),n-i)
    if m>0: bed[i:i+m]+=y[:m]
CH=[(57,60,64,67),(53,57,60,64),(48,55,60,64),(55,59,62,67)]; MEL=[0,None,2,3,None,2,1,None]
for b in range(int(n/sr/bt)+1):
    ch=CH[(b//4)%4]
    if b%4==0:
        q=T(bt*4.1); put(sum(np.sin(2*np.pi*Fq(k)*q)+.25*np.sin(4*np.pi*Fq(k)*q) for k in ch)*np.minimum(1,q*6)*np.minimum(1,(q[-1]-q)*6)*.010,b*bt)
    q=T(.35); put(np.sin(2*np.pi*Fq(ch[0]-12)*q)*np.exp(-q*6)*np.minimum(1,q*200)*.055,b*bt)
    if b%2==0: q=T(.22); put(np.sin(2*np.pi*(48*q+4*(1-np.exp(-q*30))))*np.exp(-q*16)*.14,b*bt)
    else: q=T(.12); put(bp(rg.normal(size=len(q)),900,5000)*np.exp(-q*32)*.05,b*bt)
    for h in(0,.5):
        q=T(.04); put(bp(rg.normal(size=len(q)),6000,14000)*np.exp(-q*110)*.03,(b+h)*bt); k=MEL[int(2*(b%4)+2*h)]
        if k is not None: q=T(.5); put(np.sin(2*np.pi*Fq(ch[k]+12)*q)*np.exp(-q*9)*np.minimum(1,q*300)*.022,(b+h)*bt)
bed*=np.minimum(1,t/.3)*np.minimum(1,(t[-1]-t)/.8); pad=bed
st=np.stack([v*1.3+fx+pad,v*1.3+fx+np.roll(pad,500)],1); sf.write(f'audio/mix_{L}.wav',np.tanh(st*.9),sr)
