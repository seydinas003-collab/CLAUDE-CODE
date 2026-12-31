# Musique et bruitages originaux, synthetises ici ; mixage avec la voix de la partie 1
import numpy as np,subprocess,json
from scipy.signal import butter,sosfilt
SR=44100;D=46.836;N=int(SR*D);rg=np.random.default_rng(4)
def T(d):return np.arange(int(SR*d))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,fs=SR,output='sos'),x)
def add(B,x,t,g=1,pan=0):
    i=int(t*SR);
    if i>=N:return
    x=x[:N-i];B[0,i:i+len(x)]+=x*g*np.sqrt((1-pan)/2)*1.41;B[1,i:i+len(x)]+=x*g*np.sqrt((1+pan)/2)*1.41
hz=lambda n:440*2**((n-69)/12)
def pizz(n,d=.5):t=T(d);f=hz(n);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in(1,2,3,4,5))*np.minimum(1,t/.003)
def mar(n,d=.6):t=T(d);f=hz(n);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22))*np.minimum(1,t/.002)
def bell(n,d=1.2):t=T(d);f=hz(n);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12))*np.exp(-t*4.5)
def sif(n,d):t=T(d);v=.012*np.sin(2*np.pi*5.5*t)*np.minimum(1,t/.15);ph=2*np.pi*np.cumsum(hz(n)*(1+v))/SR;e=np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06);return (np.sin(ph)+.12*np.sin(2*ph)+.03*bp(rg.normal(size=len(t)),1500,4000))*e
def clar(n,d):t=T(d);ph=2*np.pi*hz(n)*t+.05*np.sin(2*np.pi*5*t);e=np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06);return lp(sum(np.sin(k*ph)/k for k in(1,3,5,7)),2200)*e
def hat():t=T(.05);return bp(rg.normal(size=len(t)),6000,14000)*np.exp(-t*90)
# --- l'air du canard (temps en croches) : "Mon ca-nard a man-ge mes cles, coin coin, je dors sur le pa-lier"
AIR=[(67,1),(72,1),(72,1),(71,1),(72,1),(74,1),(76,1),(72,2),(0,1),(65,1),(65,1),(0,2),(67,1),(74,1),(74,1),(72,1),(71,1),(74,1),(72,2),(0,2)]
M=np.zeros((2,N));S=np.zeros((2,N))
def musique(a,b,bpm,inst,tr=0,mel=.2,rythme=True,ch=((48,(64,67)),(43,(62,65)),(45,(60,64)),(43,(59,65)))):
    q=60/bpm;k=0;t=a
    while rythme and t<b-.05:
        ba,ac=ch[(k//4)%4]
        if k%2==0:add(M,pizz(ba+tr+(7 if k%4==2 else 0)-0),t,.30,-.1)
        else:
            for n in ac:add(M,mar(n+tr),t,.10,.25)
            add(M,hat(),t,.05,.3)
        k+=1;t+=q
    t=a+2*q
    while t<b-.3:
        for n,l in AIR:
            d=l*q/2
            if n and t+d<b:add(M,inst(n+12+tr,d*.92 if inst in(sif,clar) else .6),t,mel,.12)
            t+=d
            if t>=b:break
        t+=q
musique(.0,10.5,116,mar,0,.14)
musique(17.9,33.0,104,clar,-3,.07)
musique(33.5,41.1,124,mar,2,.15)
musique(44.6,46.6,116,mar,0,.14)
# suspense
t=T(6.1);x=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*.4*t+i)) for i,f in enumerate((73.4,77.8,146.8)))*np.minimum(1,t/1.5)*np.minimum(1,(6.1-t)/.05);add(M,x,10.6,.07)
for i in range(7):add(M,pizz(50 if i%2 else 51,.7),12.3+i*.62,.22)
# duel : guitare et sifflet
def guit(n,d=1.6):t=T(d);f=hz(n);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.6+k*.9))/k for k in range(1,8))*(1+.35*np.sin(2*np.pi*6.5*t))*np.minimum(1,t/.004)
add(M,guit(40,3),41.15,.22);add(M,guit(52,2.5),41.17,.1)
for n,a,d in((76,41.3,.13),(81,41.45,.13),(76,41.6,.13),(81,41.75,.13),(76,41.9,.6)):add(M,sif(n,d),a,.13)
add(M,guit(38,2),42.72,.24)
for n,a,d in((72,43.3,.2),(74,43.52,.2),(69,43.75,.6)):add(M,sif(n,d),a,.11)
# --- bruitages
def ws(d=.35,a=400,b=4500):
    t=T(d);x=rg.normal(size=len(t));e=np.sin(np.pi*t/d)**2;k=t/d;return (bp(x,a,a*3)*(1-k)+bp(x,b/2,b)*k)*e
def tic(f=2300):t=T(.04);return np.sin(2*np.pi*f*t)*np.exp(-t*160)+.4*bp(rg.normal(size=len(t)),2000,6000)*np.exp(-t*200)
def plop(f=420):t=T(.12);return np.sin(2*np.pi*np.cumsum(f*(1+1.6*t/.12))/SR)*np.exp(-t*26)
def boing():t=T(.6);return np.sin(2*np.pi*np.cumsum(190+90*np.sin(2*np.pi*13*t)*np.exp(-t*4)+80*t)/SR)*np.exp(-t*6)
def caisse(t,g=.3):add(S,bp(rg.normal(size=2600),2500,9000)*np.exp(-np.arange(2600)/500),t,g*.8);add(S,bell(88),t+.07,g);add(S,bell(93),t+.13,g*.8)
def porte():t=T(.3);return lp(rg.normal(size=len(t)),260)*np.exp(-t*16)*5+.25*tic(700).sum()*0
for i in range(5):add(S,tic(2300 if i%2 else 1900),.15+i*.66,.22,-.4)
for i in range(16):add(S,tic(3000+i*60),3.36+i*.036,.07)
caisse(3.95,.32)
for a in(5.15,5.7,6.7,7.5):add(S,plop(380),a,.28);add(S,bell(90,.5),a+.24,.12)
for a in(5.0,8.25,26.65,32.9,17.7,21.6,30.35,39.9):add(S,ws(),a-.05,.45)
for a in(8.35,8.5,8.65,8.8):add(S,plop(500),a,.16)
for i,n in enumerate((72,76,79,84)):add(S,bell(n+7,.9),9.05+i*.07,.13)
for a in(12.35,12.72,13.1,13.5):add(S,lp(rg.normal(size=3500),500)*np.exp(-np.arange(3500)/600),a,.8,-.6) # pas
for i in range(7):add(S,bell(84+[0,4,7,12,16,19,24][i],1),15.5+i*.06,.07,.2)
# rembobinage
t=T(1.05);f=500+2600*np.sin(np.pi*t/1.05);x=np.sin(2*np.pi*np.cumsum(f*(1+.25*np.sign(np.sin(2*np.pi*23*t))))/SR);add(S,lp(x,4500)*np.sin(np.pi*t/1.05)*.6+bp(rg.normal(size=len(t)),900,5000)*.35,16.7,.17)
add(S,plop(300),17.82,.35)
p=bp(rg.normal(size=int(SR*3.8)),1200,7000)*np.minimum(1,T(3.8)/.3)*np.minimum(1,(3.8-T(3.8))/.2);add(S,p,17.8,.035)
for a,n in((19.8,60),(19.98,55)):add(S,clar(n,.28),a,.16)
for i in range(22):add(S,lp(rg.normal(size=500),2500)*np.hanning(500),20.2+i*.06,.16,i/30)
add(S,porte(),21.66,.35);t=T(4.9);add(S,(np.sin(2*np.pi*100*t)+.4*np.sin(2*np.pi*200*t))*np.minimum(1,t/.2)*np.minimum(1,(4.9-t)/.2),21.8,.025)
for i in range(4):add(S,bell(91+i*3,.7),22.65+i*.07,.08)
add(S,boing(),23.6,.22);add(S,ws(.2,1500,7000),24.35,.25);add(S,plop(350),25.45,.28)
for i in range(13):add(S,tic(1200+rg.integers(0,500)),26.95+i*.088+rg.random()*.02,.13,.2)
for a in(28.35,29.3,31.9):add(S,plop(420),a,.24)
add(S,porte(),33.45,.5)
for a in(34.36,34.76,35.18,35.44,35.56,35.8):add(S,plop(600),a,.12)
caisse(37.0,.26)
for i,a in enumerate((38.6,38.93,39.2)):add(S,plop(420+i*110),a,.28)
x=bp(rg.normal(size=int(SR*1.1)),300,1400)*np.sin(np.pi*T(1.1)/1.1)**1.5;add(S,x,43.45,.22) # vent
for a in(44.95,46.0):t=T(.75);add(S,(np.sin(2*np.pi*440*t))*np.minimum(1,t/.01)*np.minimum(1,(.75-t)/.02),a,.055)
# --- mixage : la musique baisse sous la voix
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','../voix/partie-1.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
V=np.zeros(N);V[:min(N,len(v))]=v[:N];V*=.12/np.sqrt(np.mean(V[np.abs(V)>.01]**2))
e=np.abs(V);h=int(SR*.12);e=np.convolve(e,np.ones(h)/h,'same');duck=1-.5*np.clip(e/.06,0,1)
out=V+M*.42*duck+S*.62;out=np.tanh(out*1.05)
r=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);print('voix',r(V),'musique',r(M*.42*duck),'bruitages',r(S*.62),'crete',np.abs(out).max())
out.T.astype(np.float32).tofile('build/mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','build/mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','build/son1.wav'],check=True)
