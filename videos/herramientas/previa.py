"""python3 herramientas/previa.py proyecto carpeta_clips salida.png : avisa de clips cortos y dibuja el encuadre de cada plano."""
import sys,pathlib,tempfile,subprocess as sp,json,importlib.util as iu
from concurrent.futures import ThreadPoolExecutor
n,CL,OUT=sys.argv[1:4];V=pathlib.Path(__file__).resolve().parent.parent;D=tempfile.mkdtemp()+'/'
s=iu.spec_from_file_location('p',V/n/'src/planos.py');m=iu.module_from_spec(s);s.loader.exec_module(m)
P=m.P;info={}
for c in {p[1] for p in P}:
    j=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',f'{CL}/{c}.mp4']))
    info[c]=(j['streams'][0]['width'],j['streams'][0]['height'],float(j['format']['duration']))
def f(i):
    t,c,ss,x0,x1,yc,z,v=P[i];e=P[i+1][0] if i+1<len(P) else m.DUR;w,h,d=info[c]
    if ss+(e-t)*v>d-.05: print('CORTO',n,i,c,ss+(e-t)*v,d)
    ch=min(h,w*16/9)/z;cw=ch*9/16;x=min(max((x0+x1)/2*w-cw/2,0),w-cw);y=min(max(yc*h-ch/2,0),h-ch)
    sp.run(['ffmpeg','-v','error','-y','-ss',str(ss+(e-t)*v/2),'-i',f'{CL}/{c}.mp4','-frames:v','1','-vf',f"crop={int(cw)}:{int(ch)}:{int(x)}:{int(y)},scale=160:284,setsar=1,drawtext=text='{i} {t}':fontcolor=yellow:fontsize=16:box=1:boxcolor=black",D+f'{n}_{i:02d}.png'],check=True)
with ThreadPoolExecutor(4) as ex:list(ex.map(f,range(len(P))))
sp.run(['ffmpeg','-v','error','-y','-i',D+f'{n}_%02d.png','-vf','tile=14x4','-frames:v','1',OUT],check=True)
assert all(a[0]<b[0] for a,b in zip(P,P[1:])),'orden'
