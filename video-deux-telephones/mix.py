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
t=np.arange(n)/sr; pad=np.zeros(n)
for ci,ch in enumerate([(110,164.8,220,261.6),(87.3,174.6,220,261.6),(130.8,196,246.9,329.6),(98,196,246.9,293.7)]):
    p=(t/6)%4; w=np.clip(1.25-np.abs(((p-ci-.5+2)%4)-2)*2,0,1); pad+=w*sum(np.sin(2*np.pi*f*t+i)+.4*np.sin(2*np.pi*f*1.004*t) for i,f in enumerate(ch))
pad*=.0045*np.minimum(1,t/1.5)*np.minimum(1,(t[-1]-t)/1)
st=np.stack([v*1.3+fx+pad,v*1.3+fx+np.roll(pad,900)],1); sf.write(f'audio/mix_{L}.wav',np.tanh(st*.9),sr)
