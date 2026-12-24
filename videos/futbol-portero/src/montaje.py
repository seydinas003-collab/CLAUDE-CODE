"""python3 montaje.py carpeta_clips salida.mp4 : monte les plans Mixkit (licence libre) sur la voix, sous-titres, musique et bruitages originaux."""
import sys,subprocess as sp,pathlib,wave,tempfile,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
from palabras import G
H=pathlib.Path(__file__).parent;CL,OUT=sys.argv[1:3];W,HT,FPS,DUR=1080,1920,30,52.0
# début dans la vidéo, id Mixkit, début dans le plan, centre horizontal début->fin (0-1), zoom, vitesse
P=[(0,43496,0,.48,.48,1,1),(2.0,42525,3.2,.62,.66,1,.7),(3.85,4567,0,.52,.52,1,1),(6.6,4587,2.5,.5,.5,1,1),(8.85,2912,3.6,.45,.5,1,1),(10.2,2912,6,.62,.64,1,1),
(12.0,43479,0,.52,.52,1,.65),(14.3,43499,0,.58,.55,1,1),(15.65,43482,0,.6,.4,1,1.1),(17.75,43481,0,.36,.6,1,1.2),(19.0,43484,.3,.4,.48,1,1),(19.95,43483,2.5,.35,.6,1,1),(20.85,43499,5.6,.6,.62,1.2,1),
(21.8,43496,2.1,.42,.48,1,1),(22.85,43495,0,.8,.8,1,1),(25.4,43493,0,.5,.52,1,.8),(27.6,43492,0,.5,.5,1,1),(28.6,43493,1.7,.5,.5,1,1),(30.35,43496,3.2,.49,.5,1.35,.85),(32.3,43493,5.2,.55,.58,1.2,1),(34.1,43492,3.4,.47,.5,1,1),
(36.4,43494,1.3,.45,.45,1,1),(37.2,42525,2.0,.55,.66,1,1),(39.25,42525,3.45,.63,.68,1.35,.6),(40.4,43496,4.75,.5,.5,1,.55),(42.9,42531,0,.55,.6,1,1),(44.4,42526,5,.6,.65,1,1),(45.85,4567,18,.5,.5,1,1),(48.1,43494,.1,.45,.45,1,.9),(49.85,43496,.9,.47,.47,1,1)]
def shot(a):
    i,d=a;t0,c,ss,x0,x1,z,v=P[i];n=round((P[i+1][0] if i+1<len(P) else DUR)*FPS)-round(t0*FPS);D=n/FPS
    w=int(607/z)//2*2;h=int(1080/z)//2*2;x=f"clip((({x0}+({x1}-{x0})*min(t/{D},1))*1920-{w/2}),0,{1920-w})"
    f=f"trim=start={ss},setpts=(PTS-STARTPTS)/{v},fps=30,crop={w}:{h}:'{x}':{(1080-h)//2},scale={W}:{HT}:flags=lanczos,unsharp=5:5:0.6,eq=contrast=1.07:saturation=1.12,vignette=PI/8,setsar=1,tpad=stop_mode=clone:stop_duration=3,format=yuv420p"
    o=f'{d}/{i:02d}.mp4';sp.run(['ffmpeg','-v','error','-y','-i',f'{CL}/{c}.mp4','-vf',f,'-frames:v',str(n),'-an','-c:v','libx264','-preset','ultrafast','-crf','12',o],check=True);return o
F=lambda s:ImageFont.truetype(str(H/'fonts/Rubik_800ExtraBold.ttf'),s)
F1,F2,F3=F(104),F(230),F(120)
def yuv(im):
    a=np.asarray(im).astype(np.float32);al=a[...,3]/255;r,g,b=a[...,0],a[...,1],a[...,2];Y=16+.183*r+.614*g+.062*b;U=128-.101*r-.339*g+.439*b;V=128+.439*r-.399*g-.040*b
    return al,Y,al[::2,::2],U[::2,::2],V[::2,::2]
def caption(g,on,k):
    ws=[w[0].upper() for w in g];d=ImageDraw.Draw(Image.new('L',(1,1)));L=[d.textlength(w,F1) for w in ws];e=26;tot=sum(L)+e*(len(L)-1);im=Image.new('RGBA',(W,220),(0,0,0,0));d=ImageDraw.Draw(im)
    for p in(0,1):
        x=(W-tot)/2
        for i,w in enumerate(ws):
            d.text((x,112),w,font=F1,anchor='lm',fill=(0,0,0) if not p else (255,214,0) if i==on else (255,255,255),stroke_width=2 if p else 14,stroke_fill=(0,0,0));x+=L[i]+e
    s=min(1,990/(tot+30))*k
    if s<1:q=im.resize((int(W*s),int(220*s)),Image.LANCZOS);im=Image.new('RGBA',(W,220),(0,0,0,0));im.paste(q,((W-q.width)//2,(220-q.height)//2))
    return im
def big(s,f,col,h=300):
    im=Image.new('RGBA',(W,h),(0,0,0,0));d=ImageDraw.Draw(im)
    while d.textlength(s,f)>1000:f=F(f.size-6)
    d.text((W/2,h/2),s,font=f,anchor='mm',fill=col,stroke_width=14,stroke_fill=(0,0,0));return im
C={}
def layer(k,f):
    if k not in C:C[k]=yuv(f())
    return C[k]
def layers(t):
    L=[]
    for j,g in enumerate(G):
        if g[0][1]-.02<=t<min(g[-1][2]+.25,G[j+1][0][1]-.02 if j+1<len(G) else 99):
            on=max(i for i,w in enumerate(g) if t>=w[1]-.03);k=[.82,.93,1][min(2,int((t-g[0][1]+.02)*30))];L.append((1330,layer((j,on,k),lambda:caption(g,on,k))))
    if 15.76<=t<21.8:m=max(1,min(89,int(89*((t-15.76)/5.4)**1.3)));L.append((230,layer(('m',m),lambda:big(f"{m}'",F3,(255,255,255),220))))
    if 26.4<=t<28.6:L.append((1520,layer('90',lambda:big("90'",F2,(255,70,60)))))
    if 38.59<=t<40.3:L.append((1520,layer('par',lambda:big('¡PARADÓN!',F2,(255,214,0)))))
    return L
def audio(out):
    SR=44100;N=int(DUR*SR);m=np.zeros(N+SR*6);x=np.zeros(N+SR*6);rng=np.random.default_rng(4);T=lambda d:np.arange(int(d*SR))/SR;hz=lambda n:440*2**((n-69)/12)
    def put(b,s,at,g):i=max(0,int(at*SR));s=s[:len(b)-i];b[i:i+len(s)]+=s*g
    def band(n,lo,hi):X=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);return np.fft.irfft(X*((f>lo)&(f<hi)),len(n))
    def pad(f,d):t=T(d);return sum(np.sin(2*np.pi*f*q*t)+.3*np.sin(4*np.pi*f*q*t) for q in(.996,1,1.004))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
    def pl(f):t=T(.5);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+3*h))/h for h in range(1,6))
    def kick():t=T(.35);return np.sin(2*np.pi*(46*t+7*(1-np.exp(-t*35))))*np.exp(-t*10)
    def cl():t=T(.18);return band(rng.normal(size=len(t)),900,6000)*np.exp(-t*28)
    b=60/110;prog=[(45,57,60,64),(41,53,57,60),(48,55,60,64),(43,55,59,62)];i=0
    while i*b/2<DUR:
        t=i*b/2;ch=prog[i//16%4];q=30.3<=t<38.5;drum=15.65<=t<25.4 or t>=38.6
        if i%16==0:
            for n in ch[1:]:put(m,pad(hz(n-(12 if q else 0)),b*8+.5),t,.07)
            put(m,pad(hz(ch[0]-12),b*8+.5),t,.12)
        if not q:put(m,pl(hz(ch[1+i%3]+(12 if i%4==3 else 0))),t,.22)
        if drum:
            if i%4==0:put(m,kick(),t,.8)
            if i%4==2:put(m,cl(),t,.35)
            if i%2:put(m,cl()[:2200]*np.linspace(1,0,2200),t,.07)
        i+=1
    for t in np.arange(30.4,37.2,.78):put(x,kick(),t,.8);put(x,kick(),t+.2,.45)
    for s in P[1:]:
        k=T(.3);put(x,band(rng.normal(size=len(k)),600,4000)*np.exp(-((k-.15)/.05)**2),s[0]-.15,.12)
    k=T(.75);w=np.sin(2*np.pi*2350*k+4*np.sin(2*np.pi*28*k))*np.minimum(1,k*60)*np.minimum(1,(.75-k)*20);put(x,w,27.35,.13)
    put(x,kick()+cl().repeat(1)[:0].sum(),37.75,1.1);put(x,cl(),37.75,.5);put(x,kick(),38.6,1.2)
    k=T(5);cr=sum(band(rng.normal(size=len(k)),lo,hi)*(1+.3*np.sin(2*np.pi*r*k)) for lo,hi,r in((350,900,3.1),(900,1800,4.3),(1800,3200,5.2)));put(x,cr*np.minimum(1,k/.25)*np.exp(-k*.8),38.55,.5)
    y=np.tanh(m/np.abs(m).max()*1.5)*.5+np.tanh(x*.8)*.45;y=y[:N];y[-SR:]*=np.linspace(1,0,SR);w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
with tempfile.TemporaryDirectory() as d:
    with ThreadPoolExecutor(4) as ex:o=list(ex.map(shot,[(i,d) for i in range(len(P))]))
    pathlib.Path(d,'l').write_text(''.join(f"file '{q}'\n" for q in o));audio(d+'/m.wav')
    r=sp.Popen(['ffmpeg','-v','error','-f','concat','-safe','0','-i',d+'/l','-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=sp.PIPE)
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{HT}','-r','30','-i','-','-i',str(H.parent/'audio/es.mp3'),'-i',d+'/m.wav','-filter_complex','[1:a]aresample=44100,aformat=channel_layouts=mono,apad,asplit[v][k];[2:a]volume=-3dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=300[d];[v][d]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100[a]','-map','0:v','-map','[a]','-t',str(DUR),'-c:v','libx264','-preset','veryfast','-crf','21','-maxrate','8M','-bufsize','16M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT],stdin=sp.PIPE)
    n=W*HT;i=0
    while len(b:=r.stdout.read(n*3//2))==n*3//2:
        L=layers(i/FPS)
        if L:
            b=bytearray(b);a=np.frombuffer(b,np.uint8);Y=a[:n].reshape(HT,W);U=a[n:n+n//4].reshape(HT//2,W//2);V=a[n+n//4:].reshape(HT//2,W//2)
            for y,c in L:
                for Q,al,q,oy in((Y,c[0],c[1],y),(U,c[2],c[3],y//2),(V,c[2],c[4],y//2)):z=Q[oy:oy+al.shape[0]];z[:]=np.clip(z*(1-al)+q*al,0,255)
        p.stdin.write(b);i+=1
    p.stdin.close();p.wait();print(i,'images')
