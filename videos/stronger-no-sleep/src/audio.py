"""python3 audio.py : musique (7 ambiances) + bruitages synthétiques calés sur timing.js, mixés sous audio/voice.wav -> audio/mix.wav"""
import json,re,pathlib,subprocess as sp,numpy as np,wave
H=pathlib.Path(__file__).parent;A=H.parent/'audio';SR=44100;rng=np.random.default_rng(3)
D=json.loads(re.match(r'const TL=(\{.*\});',(H/'timing.js').read_text(),re.S)[1]);dur=D['dur'];N=int(dur*SR)
B={s['id']:s['t'] for s in D['shots']}
for s in D['shots']:B|={f"{s['id']}.{k}":v for k,v in s['c'].items()}
B['title']=B['rewind']-3.4;B['end']=dur-6.2
T=lambda d:np.arange(int(d*SR))/SR
def fft(x,f):X=np.fft.rfft(x);return np.fft.irfft(X*f(np.fft.rfftfreq(len(x),1/SR)),len(x))
lp=lambda x,c:fft(x,lambda f:1/(1+(f/c)**4));hp=lambda x,c:fft(x,lambda f:1-1/(1+(f/c)**4))
nz=lambda d:rng.normal(size=int(d*SR));hz=lambda m:440*2**((m-69)/12)
mus=np.zeros(N+SR*6);fx=np.zeros(N+SR*6)
def put(b,s,at,g=1):i=max(0,int(at*SR));s=s[:max(0,len(b)-i)];b[i:i+len(s)]+=s*g
def pizz(f,d=.45):t=T(d);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+h*5))/h for h in range(1,7))*np.minimum(1,t*400)
def bell(f,d=1):t=T(d);return sum(np.sin(2*np.pi*f*r*t)*a*np.exp(-t*k) for r,a,k in((1,1,4),(2.76,.5,7),(5.4,.25,11)))
def piano(f,d=2.4):t=T(d);return sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.3+h*.9))/h**1.4 for h in range(1,8))*np.minimum(1,t*250)
def strg(f,d,at=.25):t=T(d);v=5.2;return sum(np.sin(2*np.pi*f*q*h*t+.12*h*np.sin(2*np.pi*v*t))/h**1.3 for q in(.997,1.004) for h in range(1,7))*.5*np.minimum(1,t/at)*np.minimum(1,(d-t)/.12)
def brass(f,d):t=T(d);return np.tanh(1.6*sum(np.sin(2*np.pi*f*h*t)/h for h in range(1,9)))*np.minimum(1,t*30)*np.exp(-t*1.6)
def gliss(a,b,d,sh=5):t=T(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR)*np.exp(-t*sh)*np.minimum(1,t*200)
def whoosh(d=.35):t=T(d);return lp(hp(nz(d),500),4500)*np.exp(-((t-d/2)/(d/5))**2)
def thud(d=.4):t=T(d);return np.sin(2*np.pi*(55*t+6*(1-np.exp(-t*30))))*np.exp(-t*10)
def boom(d=2.4):t=T(d);return np.sin(2*np.pi*(34*t+9*(1-np.exp(-t*12))))*np.exp(-t*2)+lp(nz(d),500)*np.exp(-t*3)*2.2
def taiko():t=T(.6);return np.sin(2*np.pi*(62*t+4*(1-np.exp(-t*22))))*np.exp(-t*7)+lp(nz(.6),900)*np.exp(-t*30)*.5
def crash(d=1.6):t=T(d);return hp(nz(d),3500)*np.exp(-t*3.2)
def riser(d):t=T(d);return (gliss(110,520,d,0)*.4+hp(nz(d),1800)*.35)*(t/d)**2
def creak(d):t=T(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(70+45*np.sin(t*7)+30*np.sin(t*17))/SR))*lp(nz(d),700)*np.sin(np.pi*t/d)
def murmur(d):t=T(d);return lp(hp(nz(d),350),1400)*(1+.5*np.sin(t*9)*np.sin(t*5.3))*np.minimum(1,t*2)*np.minimum(1,(d-t)*2)
def cheer(d):t=T(d);return lp(hp(nz(d),700),3200)*np.minimum(1,t*3)*np.exp(-t*.7)
pop=lambda:gliss(380,1100,.09,18);tick=lambda f=2600:bell(f,.05)*np.exp(-T(.05)*90)
zap=lambda:np.tanh(3*np.sin(2*np.pi*np.cumsum(120+900*rng.random(int(.35*SR)).round(1))/SR))*np.exp(-T(.35)*8)
# --- musique : (début, ambiance)
SEC=[(0,'epic'),(B['eye'],'dread'),(B['title'],'epic'),(B['rewind'],'comic'),(B['box'],'dread'),(B['n1'],'comic'),(B['phone'],'sad'),(B['n5'],'dread'),(B['rain'],'dread'),(B['tower'],'heroic'),(B['mirror'],'sad'),(B['cry'],'comic'),(B['micro'],'dread'),(B['n11'],'epic'),(B['steps'],'dread'),(B['lull'],'lull'),(B['black'],None),(B['hat'],None),(B['nanaw']+1.6,'warm'),(B['wake'],'epic'),(B['safe'],'warm'),(B['face'],'dread'),(B['note2.smile'],None),(B['sleep'],'warm'),(B['deliver'],'epic'),(B['tired.fall'],'comic'),(B['dust.stop'],None),(B['fourteen'],'warm'),(B['morning'],'comic'),(B['nanajar.ask3'],'warm'),(B['door2'],'dread'),(B['cta'],'comic'),(dur,None)]
AM=[(45,52,57,60),(45,52,57,60),(41,48,53,57),(40,47,52,56)];WM=[(48,55,60,64),(43,50,59,62),(45,52,60,64),(41,48,57,60)];EP=[(38,50,57,62,65),(34,50,58,62,65),(36,48,55,60,64),(33,49,57,61,64)]
for(a,m),(b,_)in zip(SEC,SEC[1:]):
    b=min(b,dur);L=b-a
    if m in('comic','heroic'):
        P_=AM if m=='comic' else WM;t=a;i=0
        while t<b-.1:
            ch=P_[(i//8)%4];k=i%8
            if k in(0,4):put(mus,pizz(hz(ch[0]-(0 if k==0 else 5)),.6),t,.9)
            if k in(2,6):[put(mus,pizz(hz(n+12),.25),t,.28) for n in ch[1:]]
            v=(i//32)%3;mel=([76,None,75,76,None,72,None,69],[None,72,71,None,69,None,68,71],[69,None,72,None,76,None,74,72])[v] if m=='comic' else ([72,None,76,79,None,76,None,72],[74,None,71,74,None,79,None,74],[72,None,76,81,None,76,None,72],[77,None,76,74,None,72,None,69])[(i//8)%4]
            if mel[k]:put(mus,(pizz if m=='comic' else lambda f,d:brass(f/2,.32)*.55)(hz(mel[k]),.4),t,.34)
            if k%2:put(mus,hp(nz(.04),6000)*np.exp(-T(.04)*110),t,.07)
            if k==4:put(mus,hp(nz(.09),1500)*np.exp(-T(.09)*40),t,.1)
            if m=='heroic' and k in(0,3,4):put(mus,taiko(),t,.45)
            t+=.25;i+=1
    if m=='epic':
        t=a;i=0;st=.2
        while t<b-.05:
            ch=EP[(i//16)%4];k=i%16;q=min(1,.75+.25*(t-a)/8)
            put(mus,pizz(hz(ch[1+(0,2,1,2)[i%4]]),.22)*q,t,.5)
            if k%8 in(0,3,6):put(mus,taiko(),t,.8*q)
            if k==0:
                d=min(st*16+.1,b-t);[put(mus,strg(hz(n),d),t,.13) for n in ch[1:]];put(mus,strg(hz(ch[0]),d),t,.3)
                put(mus,brass(hz(ch[0]),min(d,1.4)),t,.16)
            if k in(0,6,10):put(mus,strg(hz((74,77,81,76)[(i//16)%4]+(0,3,-1)[(0,6,10).index(k)]),min(.9,max(.3,b-t)),.06),t,.16)
            t+=st;i+=1
    if m=='dread':
        tt=T(L);e=np.minimum(1,tt/.8)*np.minimum(1,(L-tt)/.25)
        put(mus,sum(np.sin(2*np.pi*f*tt+.6*np.sin(tt*(1.1+j*.4))) for j,f in enumerate((55,82.4,87.3,123.5)))*e*(.75+.25*np.sin(tt*.9)),a,.13)
        t=a;i=0
        while t<b-.4:
            put(mus,thud(),t,.6);put(mus,thud(),t+.22,.38)
            if i%2==1:put(mus,bell(hz((76,75,71,72)[(i//2)%4]),1.8),t+.45,.09)
            t+=max(.72,1.05-.02*i);i+=1
    if m in('sad','warm'):
        t=a;i=0;P_=AM if m=='sad' else WM;st=.42 if m=='sad' else .36
        while t<b-.2:
            ch=P_[(i//8)%4];k=i%8;put(mus,piano(hz(ch[(0,1,2,3,2,1,2,3)[k]]+(0 if k==0 else 12)),min(2.4,b-t+.6)),t,.34 if k==0 else .2)
            if k==0:[put(mus,strg(hz(n+12),max(.4,min(st*8+.15,b-t)),.7),t,.05 if m=='sad' else .075) for n in ch[1:]]
            if k in(0,3,6):put(mus,piano(hz(((76,72,71),(74,71,67),(72,76,79),(77,76,72))[(i//8)%4][(0,3,6).index(k)]),2.2),t,.26)
            t+=st;i+=1
    if m=='lull':
        t=a;i=0
        while t<b-.05:
            ml=[76,72,67,72,74,71,67,None,72,69,64,69,71,67,62,None][i%16]
            if ml:put(mus,bell(hz(ml+12),1.8),t,.2)
            if i%4==0:put(mus,bell(hz((60,55,57,55)[(i//4)%4]+12),2),t,.12)
            t+=.36+.012*i;i+=1
    if m and a>1:put(mus,crash(1.2),a,.08)
P=lambda s,k,g,o=0:put(fx,s,(B[k] if isinstance(k,str) else k)+o,g)
# --- bruitages
soft={'black','nanaw','mem','bye','sleep','think','lull','mirror'}
for s in D['shots']:
    if s['t']>0:P(whoosh(),s['t'],.22 if s['id'] in soft else .45,-.17)
for i in range(1,12):
    k='n%d'%i if 'n%d'%i in B else None
    if k:
        P(boom(1.6),k,.7);P(brass(hz(38+i),.8),k,.3);P(bell(880,.8),k,.12,.05)
        for j in range(9):P(tick(1100+j*170),k,.3,.9+j*.09)
        P(bell(1568,.9),k,.22,1.75)
P(creak(3.5),'open',.8,.2);P(creak(3.5),'open',.7,5);P(crash(),'open',.25);P(boom(),'open',.9);P(pop(),'open.you',.6)
P(gliss(500,120,1.6,1),'eye.close',.25);P(boom(),'eye.drop',1.1);P(riser(1.2),'title',.5,-1.2)
P(boom(),'title',1.2);P(crash(2),'title',.4);P(brass(98,1.4)+brass(147,1.4)+brass(196,1.4),'title',.3,.15);P(thud(),'title',1.1,.4);P(thud(),'title',.9,.95)
for j in range(11):P(tick(2600-j*130),'rewind',.45,j*.08)
P(gliss(1400,200,.9,1),'rewind',.2)
for j in range(5):P(creak(.35),'pickle',.35,.1+j*.4);P(creak(.4),'morning.jar2',.4,j*.4)
P(gliss(500,240,.6,2),'pickle.jar',.3,.8)
for j in range(4):P(thud(),'gym',.5,.4+j*1.05)
for j in range(6):P(whoosh(.2),'gym.towel',.35,j*.17)
rg=lambda:sum(gliss(f,f,.4,1) for f in(660,880))*(1+np.sign(np.sin(T(.4)*2*np.pi*22)))*.25
for k,o in(('nana',.05),('nana',.6),('phone',.3),('phone',.9),('phone',1.9),('phone',2.5)):P(rg(),k,.22,o)
P(bell(988,1),'nana.lie',.2);[P(thud(.2),'box',.8,.7+j*.2) for j in range(3)];P(pop(),'box',.5,1.1)
[P(bell(f,1.4),'box.clock',.22,j*.09) for j,f in enumerate((523,659,784,1046,1318))]
P(bell(1318,1),'note',.25,1.6);P(boom(),'note.lose',.7);P(bell(311,2)+bell(330,2),'note.tiny',.25)
for k,n,sp_ in(('shelf.tick',5,.4545),('door2',10,.5),('clocks',14,.21),('photos',6,.45)):
    for j in range(n):P(tick(2600 if j%2 else 1900),k,.55,j*sp_)
P(crash(.7),'n1.rip',.5);P(thud(),'n1.rip',1.4);P(creak(.5),'n1.rip',.8,-.3)
for k in('n1.pop','nanajar.pop2'):P(pop(),k,1.2);P(thud(),k,.6);P(bell(1568,.9),k,.3,.08)
for j in range(6):P(gliss(300+j*30,420+j*30,.3,3),'drunk',.14,.2+j*.6)
P(bell(1760,.6),'drunk',.3,1.6);P(zap(),'drunk.toast',.3,.7);P(zap(),'drunk.toast',.25,1.1);P(pop(),'drunk.bread',.6)
P(thud(),'n3.hey',1);P(thud(),'bag.bench',.9);P(gliss(300,900,.35,3),'bag.brick',.3)
P(whoosh(.8),'bag.throw',1);P(gliss(1100,300,1.1,.6),'bag.throw',.28,.1)
P(sum(bell(f,2) for f in(211,317,523,811)),'bag.bin',.55,.05);P(boom(1.4),'bag.bin',1);P(crash(.8),'bag.bin',.35)
for j in range(14):P(tick(1500+j*90),'viral',.3,.3+j*.13)
P(bell(1568,1),'viral',.35,2.3);P(thud(),'viral',.8,3.8);P(pop(),'viral',.4,3.8)
P(gliss(1500,350,1.5,.3),'n4.catch',.3,-1.5);P(boom(1.6),'n4.catch',.9);P(sum(piano(hz(n),2.5) for n in(33,36,41,47,54,61,66)),'n4.catch',.4)
P(cheer(3.8),'crowd',.5,.1);P(gliss(400,150,1,2),'phone.who',.3);[P(gliss(900-j*60,500-j*50,.5,4),'phone.fade',.16,1+j*.75) for j in range(8)]
P(creak(.8),'n5',.6,2.5);P(gliss(200,500,1,1),'n5',.2,2.6);P(bell(311,2)+bell(330,2),'coat.talk',.4);P(gliss(250,700,.4,3),'coat.talk',.2,.1);P(pop(),'coat.know',.5);P(bell(233,2)+bell(247,2),'coat.warn',.3)
rn=lp(hp(nz(6.3),900),6000)*np.minimum(1,T(6.3)*2)*np.minimum(1,(6.3-T(6.3))*3);P(rn,'rain',.14);P(boom(3),'rain',.8,.6)
P(brass(82,1.4)+brass(87,1.4),'voss',.3);P(hp(nz(.5),3000)*np.exp(-T(.5)*8),'voss',.3,.9);P(boom(),'voss',.6,9)
P(cheer(2),'tower',.25);P(bell(1046,.7),'tower.check',.25);P(boom(1),'tower.check',.4)
for j in range(4):P(thud(),'n7',1.2,.6+j*1.05)
P(np.concatenate([gliss(330,620,.4,0),gliss(620,380,.6,1.5)])*(1+.4*np.sin(2*np.pi*38*T(1)[:int(.4*SR)+int(.6*SR)])),'n7',.25,1.9)
P(lp(nz(3),1400)*np.sin(np.pi*T(3)/3),'n8',.4,.4);P(creak(1.4),'n8',.5,.6)
P(gliss(300,700,1.2,-.5)*.4,'n9.sneeze',.3,-1.3);P(crash(2.2),'n9.sneeze',.7);P(boom(),'n9.sneeze',1.4)
for j in range(10):P(thud(.2),'n9.sneeze',.6*rng.random(),.3+j*.14)
P(cheer(3),'billboard',.35);P(gliss(400,180,1.2,1),'cry',.25,.3);P(boom(1),'cry.scream',.7)
for j in range(4):P(gliss(700,700,.25,2),'cry.scream',.2,2+j*.5);P(gliss(950,950,.25,2),'cry.scream',.2,2.25+j*.5)
for k in('micro.off',):P(gliss(900,60,.7,2),k,.4)
for j in range(5):P(zap(),'micro.flick',.3,j*1.0)
P(creak(1),'n10.wrong',.7,-.2);P(boom(),'n10.wrong',.5)
for j in range(6):P(whoosh(.14),'photos.cross',.9,j*.14);P(thud(.2),'photos.cross',.9,.05+j*.14)
for j in range(3):P(thud(),'photos',.7,.1+j*.75)
P(boom(3),'third.line',1);P(riser(2),'third.line',.5,-2);P(bell(1760,2.2),'key',.4);P(bell(2637,2),'key',.2,.12);P(boom(),'key',.6)
[P(bell(1318+j*200,.4),'truth.pig',.25,.2+j*.4) for j in range(3)];P(boom(3),'truth.sleep',1.2);P(brass(73,1.6)+brass(77,1.6),'truth.sleep',.35)
P(boom(3.2),'boom',2,.8);P(crash(2.5),'boom',.7,.8);P(creak(3),'n11',.8,3.2);P(whoosh(1),'jump',1.2);P(whoosh(1.2),'jump',.8,.8);P(thud(),'jump',1.4,2.15)
P(riser(1.6),'grab',.6,.1);P(boom(),'grab.hold',1.5);P(creak(1.2),'grab.hold',1)
for j in range(4):P(creak(1.6),'math',.4,j*2.3)
P(bell(1046,.8),'math',.25,2.9);[P(tick(900+j*50),'math.hours',.4,j*.1) for j in range(20)]
for j in range(4):P(thud(.25),'steps',.9,.3+j*.6);P(tick(500),'steps',.7,.3+j*.6)
P(creak(1),'lull.slip',1.1);P(boom(),'lull.slip',1.3);P(gliss(700,200,.6,2),'lull.slip',.25)
P(boom(1.5),'hat',.8);P(crash(.8),'hat',.3);P(bell(784,2),'nanaw.ask2',.3);[P(bell(f,1.4),'mem',.25,1+j*.75) for j,f in enumerate((784,988,1318))]
P(riser(1.8),'wake',.8,-1.8);P(boom(),'wake',1.5);P(crash(2),'wake',.5)
for k in('pull.one','pull.two'):P(creak(.8),k,1);P(boom(1.4),k,1.2,.55);P(bell(1318,1.2),k,.3,.6)
P(cheer(4.5),'safe',.6);P(bell(1760,1.4),'face',.25);P(boom(3),'note2.every',.8);[P(bell(f,1.4),'note2.smile',.25,j*.08) for j,f in enumerate((523,659,784,1046))]
P(thud(),'sleep',.7,1.9);[P(zap(),'deliver',.4,2.6+j*.35) for j in range(5)];P(riser(2.6),'deliver',.6);P(boom(),'deliver',1.3,2.6);P(brass(98,1.4)+brass(147,1.4),'deliver.lift',.3)
P(riser(2.4),'tired',.7,1.6);[P(tick(700+j*70),'tired',.4,1.6+j*.12) for j in range(20)];P(gliss(900,90,.9,.5),'tired.fall',.4);P(boom(1.6),'tired.fall',1.5,.85)
P(crash(1.6),'dust.crack',.5);P(bell(2093,1.6),'dust.crack',.4);[P(tick(2600-j*100),'dust.stop',.5,j*.13) for j in range(9)];P(bell(392,2.5),'dust.stop',.3,1.3)
sn=T(1.4);sno=lp(nz(1.4),420)*np.sin(np.pi*sn/1.4)**2*(1+.8*np.sign(np.sin(2*np.pi*30*sn)))
P(sno,'tired.fall',.7,2.2);P(sno,'tired.fall',.7,4.6);P(sno,'fourteen',.5,.5);P(sno,'fourteen',.5,2.6)
for o in(5.2,7.4,10.4,12.0):
    if B['fourteen']+o<B['fourteen.bad']:P(pop(),'fourteen',.5,o)
P(boom(1),'fourteen.bad',.7);P(bell(1046,1),'morning',.25,1.5);P(gliss(500,250,.5,3),'morning',.25,2.9);P(bell(1318,1.6),'nanajar.yes',.3)
P(boom(3),'door2.yours',1.2);P(brass(73,1.6)+brass(77,1.6),'door2.yours',.3);P(thud(),'cta',.8,.7);P(pop(),'cta',.7,2.6);P(pop(),'cta',.7,3.5)
P(pop(),'cta.sub',.8);P(tick(1800),'cta.sub',.9,1.15);[P(bell(f,.9),'cta.sub',.28,1.2+j*.08) for j,f in enumerate((784,988,1318))];P(crash(),'end',.2)
def save(p,x,pk):
    x=x[:N]/np.abs(x[:N]).max()*pk;w=wave.open(str(p),'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
save(A/'m.wav',np.tanh(mus*.55),.8);save(A/'f.wav',np.tanh(fx*.75),.9)
# Voss et Iffy un peu plus forts, pour rester clairs sur la musique
w=wave.open(str(A/'voice.wav'));vr,vc=w.getframerate(),w.getnchannels();vx=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,vc).astype('f8');g=np.ones(len(vx))
for s,a,b,_ in D['caps']:
    if s in 'VI':g[int((a-.05)*vr):int((b+.12)*vr)]=1.5
g=np.convolve(g,np.ones(441)/441,'same');w=wave.open(str(A/'v.wav'),'wb');w.setnchannels(vc);w.setsampwidth(2);w.setframerate(vr);w.writeframes(np.clip(vx*g[:,None],-32767,32767).astype('<i2').tobytes());w.close()
q=sp.run(['ffmpeg','-hide_banner','-i',str(A/'v.wav'),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;vl=float(re.findall(r'I:\s+(-[\d.]+) LUFS',q)[-1])
sp.run(['ffmpeg','-v','error','-y','-i',str(A/'v.wav'),'-i',str(A/'m.wav'),'-i',str(A/'f.wav'),'-filter_complex',
f"[0:a]aresample=44100,aformat=channel_layouts=mono,volume={-18-vl}dB,highpass=f=75,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2,apad,atrim=0:{dur},asplit=3[v][s1][s2];[1:a]volume=-12dB[m];[m][s1]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[md];[2:a]volume=-8dB[f];[f][s2]sidechaincompress=threshold=0.08:ratio=2.5:attack=5:release=140[fd];[v][md][fd]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100,aformat=channel_layouts=stereo,afade=t=out:st={dur-1}:d=1[a]",'-map','[a]','-t',str(dur),str(A/'mix.wav')],check=True)
for k in('m','f'):
    r=sp.run(['ffmpeg','-hide_banner','-i',str(A/f'{k}.wav'),'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr;print(k,re.findall(r'mean_volume.*',r))
    (A/f'{k}.wav').unlink()
(A/'v.wav').unlink();print('voix',vl)
