"""python3 montaje.py carpeta_clips salida.mp4 [@cuenta] [carpeta_proyecto] : planos reales (Wikimedia Commons) + voz + subtítulos, sellos, música y efectos originales."""
import sys,subprocess as sp,pathlib,wave,tempfile,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
H=pathlib.Path(__file__).parent;PR=pathlib.Path(sys.argv[4]).resolve() if len(sys.argv)>4 else H.parent
sys.path.insert(0,str(PR/'src'))
from palabras import G
import planos
from planos import P,LUZ,COLOR,S,DUR,BOOM,CALMA
CTA=getattr(planos,'CTA',None) # (inicio, fin, texto) del botón final
BPM,ROOTS,MEL,BATERIA=getattr(planos,'MUSICA',(104,[40,40,45,47],[0,None,7,6,None,3,None,-2,0,None,3,None,7,None,8,7],((0,5),2))) # música propia de cada vídeo
CL,OUT=sys.argv[1:3];W,HT,FPS=1080,1920,30
MARCA=sys.argv[3] if len(sys.argv)>3 else '@expedientesalvaje'
def dims(f):
    a=sp.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',');return int(a[0]),int(a[1])
def shot(a):
    i,d=a;t0,c,ss,x0,x1,yc,z,v=P[i];n=round((P[i+1][0] if i+1<len(P) else DUR)*FPS)-round(t0*FPS);D=n/FPS;f=next(pathlib.Path(CL).glob(c+'.*'));w0,h0=dims(f)
    h=int(h0/z)//2*2;w=min(w0,int(h*9/16))//2*2;x=f"clip(({x0}+({x1}-{x0})*min(t/{D},1))*{w0}-{w/2},0,{w0-w})";y=int(min(max(yc*h0-h/2,0),h0-h))
    k=.05 if i%2 else -.05;zz=f"(1.06+{k}*(on/{n}-.5))"
    vf=f"setpts=(PTS-STARTPTS)/{v},fps=30,crop={w}:{h}:'{x}':{y},scale=1296:2304:flags=lanczos,zoompan=z='{zz}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s={W}x{HT}:fps=30,unsharp=5:5:0.7,eq=contrast={COLOR.get(c,(1.08,1.18))[0]}:saturation={COLOR.get(c,(1.08,1.18))[1]}:gamma={LUZ.get(c,1)},vignette=PI/8,setsar=1,tpad=stop_mode=clone:stop_duration=3,format=yuv420p"
    o=f'{d}/{i:02d}.mp4';sp.run(['ffmpeg','-v','error','-y','-ss',str(ss),'-i',str(f),'-vf',vf,'-frames:v',str(n),'-an','-c:v','libx264','-preset','ultrafast','-crf','12',o],check=True);return o
F=lambda s:ImageFont.truetype(str(H/'fonts/Rubik_800ExtraBold.ttf'),s)
F1=F(104)
def yuv(im):
    a=np.asarray(im).astype(np.float32);al=a[...,3]/255;r,g,b=a[...,0],a[...,1],a[...,2];Y=16+.183*r+.614*g+.062*b;U=128-.101*r-.339*g+.439*b;V=128+.439*r-.399*g-.040*b
    return al,Y,al[::2,::2],U[::2,::2],V[::2,::2]
def caption(g,on,k):
    ws=[w[0].upper() for w in g];d=ImageDraw.Draw(Image.new('L',(1,1)));L=[d.textlength(w,F1) for w in ws];e=26;tot=sum(L)+e*(len(L)-1);bw=int(max(W,tot+60))//2*2;im=Image.new('RGBA',(bw,220),(0,0,0,0));d=ImageDraw.Draw(im)
    for p in(0,1):
        x=(bw-tot)/2
        for i,w in enumerate(ws):
            d.text((x,112),w,font=F1,anchor='lm',fill=(0,0,0) if not p else (255,214,0) if i==on else (255,255,255),stroke_width=2 if p else 14,stroke_fill=(0,0,0));x+=L[i]+e
    s=min(1,980/(tot+30))*k;q=im.resize((int(bw*s),int(220*s)),Image.LANCZOS);im=Image.new('RGBA',(W,220),(0,0,0,0));im.paste(q,((W-q.width)//2,(220-q.height)//2));return im
def stamp(s,col,k):
    f=F(150)
    while f.getlength(s)>820:f=F(f.size-6)
    im=Image.new('RGBA',(W,420),(0,0,0,0));d=ImageDraw.Draw(im);w=f.getlength(s)/2+46;h=f.size*.62+22
    d.rounded_rectangle((W/2-w,210-h,W/2+w,210+h),24,fill=(0,0,0,150),outline=col+(255,),width=12);d.text((W/2,210),s,font=f,anchor='mm',fill=col+(255,))
    im=im.rotate(5,Image.BICUBIC)
    if k!=1:q=im.resize((int(W*k),int(420*k)),Image.LANCZOS);im=Image.new('RGBA',(W,420),(0,0,0,0));im.paste(q,((W-q.width)//2,(420-q.height)//2))
    return im
def marca():
    im=Image.new('RGBA',(W,70),(0,0,0,0));ImageDraw.Draw(im).text((W/2,35),MARCA,font=F(40),anchor='mm',fill=(255,255,255,185),stroke_width=3,stroke_fill=(0,0,0,150));return im
def boton(s,k,hecho):
    im=Image.new('RGBA',(W,300),(0,0,0,0));d=ImageDraw.Draw(im);f=F(78);w=f.getlength(s)/2+150
    d.rounded_rectangle((W/2-w,75,W/2+w,225),75,fill=(40,40,46,255) if hecho else (232,24,40,255),outline=(255,255,255,255),width=7);x=W/2-w+85
    if hecho:d.line([(x-28,152),(x-6,176),(x+32,126)],fill=(255,255,255,255),width=14,joint='curve')
    else:d.rounded_rectangle((x-30,143,x+30,157),5,fill=(255,255,255,255));d.rounded_rectangle((x-7,120,x+7,180),5,fill=(255,255,255,255))
    d.text((W/2+40,150),s,font=f,anchor='mm',fill=(255,255,255,255))
    if k!=1:q=im.resize((int(W*k),int(300*k)),Image.LANCZOS);im=Image.new('RGBA',(W,300),(0,0,0,0));im.paste(q,((W-q.width)//2,(300-q.height)//2))
    return im
C={}
def layer(k,f):
    if k not in C:C[k]=yuv(f())
    return C[k]
def layers(t):
    L=[(1420,layer('marca',marca))]
    for j,g in enumerate(G):
        if g[0][1]-.02<=t<min(g[-1][2]+.25,G[j+1][0][1]-.02 if j+1<len(G) else 99):
            on=max([i for i,w in enumerate(g) if t>=w[1]-.03] or [0]);k=[.82,.93,1][min(2,int((t-g[0][1]+.02)*30))];L.append((1190,layer((j,on,k),lambda:caption(g,on,k))))
    for j,(a,b,s,c,y) in enumerate(S):
        if a<=t<b:k=[1.35,1.18,1.06,.97,1][min(4,int((t-a)*30+.01))];L.append((y-60,layer(('s',j,k),lambda:stamp(s,c,k))))
    if CTA and CTA[0]<=t<CTA[1]:
        u=t-CTA[0];h=u>.95;v=u-.95 if h else u;k=[.4,.75,1.04,.98,1][min(4,int(v*30+.01))] if not h else [.88,.94,1][min(2,int(v*30+.01))];L.append((800,layer(('cta',h,k),lambda:boton('SIGUIENDO' if h else CTA[2],k,h))))
    return L
def audio(out):
    SR=44100;N=int(DUR*SR);m=np.zeros(N+SR*6);x=np.zeros(N+SR*6);rng=np.random.default_rng(7);T=lambda d:np.arange(int(d*SR))/SR;hz=lambda n:440*2**((n-69)/12)
    def put(b,s,at,g):i=max(0,int(at*SR));s=s[:len(b)-i];b[i:i+len(s)]+=s*g
    def band(n,lo,hi):X=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);return np.fft.irfft(X*((f>lo)&(f<hi)),len(n))
    def pizz(f):t=T(.35);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(9+4*h))/h for h in range(1,7))
    def bass(f):t=T(.42);return np.tanh(2*np.sin(2*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t*200)
    def kick():t=T(.35);return np.sin(2*np.pi*(46*t+7*(1-np.exp(-t*35))))*np.exp(-t*10)
    def snap():t=T(.14);return band(rng.normal(size=len(t)),1200,7000)*np.exp(-t*35)
    def boom():t=T(1.1);return np.sin(2*np.pi*(38*t+9*(1-np.exp(-t*18))))*np.exp(-t*3.6)
    b=60/BPM;roots=ROOTS;mel=MEL;i=0
    while i*b/2<DUR-.8:
        t=i*b/2;r=roots[i//16%4];q=any(a<=t<b for a,b in CALMA)
        if i%2==0 or i%8==7:put(m,bass(hz(r+(7 if i%8==6 else 0))),t,.34)
        if mel[i%16] is not None:put(m,pizz(hz(r+24+mel[i%16])),t,.25)
        if not q and t>1.6:
            if i%8 in BATERIA[0]:put(m,kick(),t,.8)
            if i%4==BATERIA[1]:put(m,snap(),t,.4)
            put(m,snap()[:1500]*np.linspace(1,0,1500),t+(b/6 if i%2 else 0),.07)
        i+=1
    for s in P[1:]:k=T(.28);put(x,band(rng.normal(size=len(k)),500,4000)*np.exp(-((k-.14)/.05)**2),s[0]-.14,.11)
    for j,s in enumerate(S):put(x,boom() if j in BOOM else kick(),s[0],.75);put(x,snap(),s[0],.3)
    if CTA:put(x,pizz(hz(76)),CTA[0],.35);put(x,pizz(hz(83)),CTA[0]+.95,.4)
    y=np.tanh(m/np.abs(m).max()*1.5)*.45+np.tanh(x*.8)*.5;y=y[:N];y[-SR:]*=np.linspace(1,0,SR);w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
if __name__=='__main__':
  with tempfile.TemporaryDirectory() as d:
    with ThreadPoolExecutor(4) as ex:o=list(ex.map(shot,[(i,d) for i in range(len(P))]))
    pathlib.Path(d,'l').write_text(''.join(f"file '{q}'\n" for q in o));audio(d+'/m.wav')
    r=sp.Popen(['ffmpeg','-v','error','-f','concat','-safe','0','-i',d+'/l','-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=sp.PIPE)
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{HT}','-r','30','-i','-','-i',str(PR/'audio/es.mp3'),'-i',d+'/m.wav','-filter_complex','[1:a]aresample=44100,aformat=channel_layouts=mono,apad,asplit[v][k];[2:a]volume=-4dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=300[d];[v][d]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100[a]','-map','0:v','-map','[a]','-t',str(DUR),'-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','9M','-bufsize','18M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT],stdin=sp.PIPE)
    n=W*HT;i=0
    while len(b:=r.stdout.read(n*3//2))==n*3//2:
        b=bytearray(b);a=np.frombuffer(b,np.uint8);Y=a[:n].reshape(HT,W);U=a[n:n+n//4].reshape(HT//2,W//2);V=a[n+n//4:].reshape(HT//2,W//2)
        for y,c in layers(i/FPS):
            for Q,al,q,oy in((Y,c[0],c[1],y),(U,c[2],c[3],y//2),(V,c[2],c[4],y//2)):z=Q[oy:oy+al.shape[0]];z[:]=np.clip(z*(1-al)+q*al,0,255)
        p.stdin.write(b);i+=1
    p.stdin.close();p.wait();print(i,'images')
