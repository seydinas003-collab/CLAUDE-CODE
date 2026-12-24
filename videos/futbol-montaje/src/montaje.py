"""python3 montaje.py fuente.mp4 salida.mp4 [--stills t1,t2 carpeta]
Remonte la vidéo source sur la voix espagnole : recalage des plans, effacement des sous-titres français, nouveaux sous-titres, musique."""
import sys,subprocess as sp,pathlib,wave,numpy as np
from PIL import Image,ImageDraw,ImageFont
from palabras import G
H=pathlib.Path(__file__).parent;SRC,OUT=sys.argv[1:3];W,HT,FPS,DUR=1080,1920,30,69.4
# (temps voix, temps source) : les plans tombent sur la phrase qui les raconte
K=[(0,0),(5.3,4.633),(11.45,9.967),(17.5,14.45),(18.8,16.133),(20.8,18.95),(24.3,21.633),(29.4,24.2),(30.7,25.75),(33.45,28.7),(36.95,32.7),(38.6,35.3),(41.5,39.05),(44.0,41.2),(46.35,42.85),(55.1,54.0),(56.5,56.07),(59.3,58.9),(61.0,61.6),(65.25,65.3)]
CUT=65.25;REC=[(1.0,0),(5.6,0),(20.2,0),(41.6,0),(62.2,0)]
def src(t):
    if t>=CUT:
        i=min(4,int((t-CUT)/.83));return REC[i][0]+(t-CUT-i*.83)
    a,b=zip(*K);return float(np.interp(t,a,b))
def zone(s):return 425 if 21.62<=s<42.83 else 752 if s>=42.83 else 686
S=1920/848
DL=lambda y,e,w=292:f"delogo=x=96:y={y-21}:w={w}:h=42:enable='{e}'"
vf=','.join([DL(686,'lt(t,21.62)'),DL(425,'between(t,21.62,42.83)'),DL(716,'gte(t,42.83)*not(between(t,46.3,47.25)+between(t,54.9,55.5))',246),DL(716,'between(t,46.3,47.25)+between(t,54.9,55.5)'),'fps=30',f'scale=-2:{HT}:flags=lanczos',f'crop={W}:{HT}','unsharp=5:5:0.5'])
def load():
    p=sp.Popen(['ffmpeg','-v','error','-i',SRC,'-t','65.9','-vf',vf,'-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=sp.PIPE);n=W*HT*3//2;fr=[]
    while len(b:=p.stdout.read(n))==n:fr.append(b)
    return fr
F=ImageFont.truetype(str(H/'fonts/Rubik_800ExtraBold.ttf'),92)
def caption(g,on,k):
    ws=[w[0].upper() for w in g];d=ImageDraw.Draw(Image.new('L',(1,1)));L=[d.textlength(w,F) for w in ws];sp_=24;tot=sum(L)+sp_*(len(L)-1)
    im=Image.new('RGBA',(W,190),(0,0,0,0));d=ImageDraw.Draw(im);x=(W-tot)/2
    for i,w in enumerate(ws):
        d.text((x,98),w,font=F,anchor='lm',fill=(0,0,0),stroke_width=12,stroke_fill=(0,0,0));x+=L[i]+sp_
    x=(W-tot)/2
    for i,w in enumerate(ws):
        d.text((x,98),w,font=F,anchor='lm',fill=(255,214,0) if i==on else (255,255,255),stroke_width=2,stroke_fill=(0,0,0));x+=L[i]+sp_
    s=min(1,1000/(tot+30))*k
    if s!=1:
        q=im.resize((int(W*s),int(190*s)),Image.LANCZOS);im=Image.new('RGBA',(W,190),(0,0,0,0));im.paste(q,((W-q.width)//2,(190-q.height)//2)) if s<=1 else None
    return im
cache={}
def cap(t):
    for j,g in enumerate(G):
        end=min(g[-1][2]+.25,G[j+1][0][1] if j+1<len(G) else 99)
        if g[0][1]-.02<=t<end:
            on=max(i for i,w in enumerate(g) if t>=w[1]-.03);k=[.82,.93,1][min(2,int((t-g[0][1]+.02)*30))];key=(j,on,k)
            if key not in cache:
                a=np.asarray(caption(g,on,k)).astype(np.float32);al=a[...,3]/255;r,gg,b=a[...,0],a[...,1],a[...,2]
                Y=16+.183*r+.614*gg+.062*b;U=128-.101*r-.339*gg+.439*b;V=128+.439*r-.399*gg-.040*b
                cache[key]=(al,Y,al[::2,::2],U[::2,::2],V[::2,::2])
            return cache[key]
def frame(fr,t):
    s=src(t);b=np.frombuffer(fr[min(len(fr)-1,int(s*30+.5))],np.uint8).copy();n=W*HT;Y=b[:n].reshape(HT,W);U=b[n:n+n//4].reshape(HT//2,W//2);V=b[n+n//4:].reshape(HT//2,W//2);c=cap(t)
    if c:
        y=int(zone(s)*S-98)//2*2
        for P,a,q,o,h in((Y,c[0],c[1],y,190),(U,c[2],c[3],y//2,95),(V,c[2],c[4],y//2,95)):
            z=P[o:o+h];z[:]=np.clip(z*(1-a)+q*a,0,255)
    return b.tobytes()
def audio(out):
    SR=44100;N=int(DUR*SR);m=np.zeros(N+SR*5);rng=np.random.default_rng(2);T=lambda d:np.arange(int(d*SR))/SR;hz=lambda n:440*2**((n-69)/12)
    def put(s,at,g):i=max(0,int(at*SR));s=s[:len(m)-i];m[i:i+len(s)]+=s*g
    def piano(f,d):t=T(d);return sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.6+h*.9))/h**1.5 for h in range(1,7))*np.minimum(1,t*300)
    def pad(f,d):t=T(d);return sum(np.sin(2*np.pi*f*q*t) for q in(.998,1,1.003))*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8)
    beat=60/96;prog=[(48,55,60,64),(43,55,59,62),(45,57,60,64),(41,53,57,60)];mel=[76,None,74,72,None,74,None,67,74,None,71,None,67,None,71,74,72,None,76,None,74,72,None,69,69,None,72,None,67,None,69,72]
    t=0;i=0
    while t<DUR:
        ch=prog[i//8%4]
        if i%8==0:
            put(piano(hz(ch[0]-12),3),t,.7)
            for n in ch[1:]:put(pad(hz(n),beat*4+.8),t,.05)
        put(piano(hz(ch[1:][i%3]),1.4),t,.28)
        if t>5.3 and mel[i%32]:put(piano(hz(mel[i%32]),1.8),t,.36)
        if t>18.8 and i%4==0:k=T(.3);put(np.sin(2*np.pi*(48*k+5*(1-np.exp(-k*35))))*np.exp(-k*12),t,.6)
        if t>18.8 and i%2:k=T(.05);put(np.diff(rng.normal(size=len(k)+1))*np.exp(-k*90),t,.05)
        t+=beat/2;i+=1
    for c in(5.3,11.45,18.8,24.3,46.35,CUT):
        k=T(.45);n=rng.normal(size=len(k));X=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);n=np.fft.irfft(X*np.exp(-((f-1800)/1500)**2),len(n));put(n*np.exp(-((k-.22)/.08)**2),c-.22,1.1)
    m=m[:N];m[-SR:]*=np.linspace(1,0,SR);m=np.tanh(m/np.abs(m).max()*1.6)*.8
    w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
fr=load();print(len(fr),'images source')
if '--stills' in sys.argv:
    for t in map(float,sys.argv[4].split(',')):
        sp.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{HT}','-i','-','-frames:v','1',f'{OUT}/{t:05.1f}.png'],input=frame(fr,t))
else:
    audio(OUT+'.wav')
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{HT}','-r','30','-i','-','-i',str(H.parent/'audio/es.mp3'),'-i',OUT+'.wav','-filter_complex','[1:a]aresample=44100,aformat=channel_layouts=mono,apad,asplit[v][k];[2:a]volume=-9dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v][d]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100[a]','-map','0:v','-map','[a]','-t',str(DUR),'-c:v','libx264','-preset','fast','-crf','20','-maxrate','8M','-bufsize','16M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT],stdin=sp.PIPE)
    for i in range(int(DUR*FPS)):p.stdin.write(frame(fr,i/FPS))
    p.stdin.close();p.wait();pathlib.Path(OUT+'.wav').unlink()
