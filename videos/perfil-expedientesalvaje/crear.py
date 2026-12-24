"""python3 crear.py carpeta_fotogramas : foto de perfil y banner (fotogramas reales de Pexels: hip 6575129 a 40.2 s, leo 5446310 a 2 s, boca 29211766 a 1.75 s)."""
import sys,pathlib,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance as E
H=pathlib.Path(__file__).parent;D=pathlib.Path(sys.argv[1]);F=lambda s:ImageFont.truetype(str(H.parent/'hipopotamo/src/fonts/Rubik_800ExtraBold.ttf'),s)
ROJO=(255,60,50)
def crop(n,cx,cy,w,W,HT):
    im=Image.open(D/n).convert('RGB');h=w*HT/W;x=min(max(cx-w/2,0),im.width-w);y=min(max(cy-h/2,0),im.height-h)
    im=im.crop((int(x),int(y),int(x+w),int(y+h))).resize((W,HT),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,70,2));return E.Color(E.Contrast(im).enhance(1.12)).enhance(1.12)
def sello(s,t,ang=5):
    f=F(t);w=int(f.getlength(s)+t*.9);h=int(t*1.55);im=Image.new('RGBA',(w+80,h+80));d=ImageDraw.Draw(im);d.rounded_rectangle((40,40,40+w,40+h),t//5,fill=(10,8,8,215),outline=ROJO,width=max(6,t//11));d.text((40+w/2,40+h/2),s,font=f,anchor='mm',fill=ROJO)
    return im.rotate(ang,Image.BICUBIC,expand=True)
def pon(b,s,cx,cy):b.paste(s,(int(cx-s.width/2),int(cy-s.height/2)),s)
# perfil 1024 (se ve en círculo)
b=crop('boca.png',490,905,980,1024,1024);yy,xx=np.mgrid[:1024,:1024];r=np.hypot(xx-512,yy-512)
b=Image.fromarray((np.asarray(b)*np.clip(1.15-(r/620)**3*.6,0,1)[...,None]).clip(0,255).astype('u1'));m=Image.new('RGBA',(2048,2048));ImageDraw.Draw(m).ellipse((14,14,2034,2034),outline=ROJO+(255,),width=68);m=m.resize((1024,1024),Image.LANCZOS);b.paste(m,(0,0),m)
pon(b,sello('SALVAJE',112),512,868);b.save(H/'foto-perfil.png')
# banner YouTube 2560x1440, zona segura central 1546x423
W,T=2560,1440;x=np.linspace(0,1,W)[None,:,None]
b=np.zeros((T,W,3))+np.array([20,17,17])
rng=np.random.default_rng(3);b+=rng.normal(0,3,(T,W,1))
for y in range(0,T,72):b[y:y+3]+=16   # rayas de ficha policial
def lado(im,x0,izq):
    global b
    a=np.asarray(im).astype(float);n=a.shape[1];t=np.linspace(0,1,n);al=np.clip((1-t if izq else t)/.42,0,1);al=al*al*(3-2*al);al=al[None,:,None];b[:,x0:x0+n]=b[:,x0:x0+n]*(1-al)+a*al
lado(crop('leo.png',850,540,750,1000,T),0,True);lado(crop('hip.png',2055,1600,850,1000,T),W-1000,False)
b=Image.fromarray(b.clip(0,255).astype('u1'));d=ImageDraw.Draw(b)
for s,y,c in(('EXPEDIENTE',648,(255,255,255)),('SALVAJE',800,(255,214,0))):d.text((W/2,y),s,font=F(158),anchor='mm',fill=c,stroke_width=12,stroke_fill=(0,0,0))
d.text((W/2,900),'Los animales más peligrosos, caso por caso',font=F(38),anchor='mm',fill=(255,255,255),stroke_width=5,stroke_fill=(0,0,0))
pon(b,sello('SE BUSCA',46,8),W/2+545,790)
b.save(H/'banner-youtube.png')
