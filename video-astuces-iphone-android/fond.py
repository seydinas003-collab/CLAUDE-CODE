# Monte les plans filmés (recadrés 9:16, léger zoom) : fond.py <dossier des vidéos Mixkit> <sortie.mp4>
import json,subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
D,OUT=sys.argv[1:3]; tm=json.load(open('audio/timing_fr.json')); sh=json.load(open('shots.json')); b=tm['beats']; N=round(tm['dur']*30)
f=[0]+[round((t-.06)*30) for _,t in b[1:]]+[N]; tmp=OUT+'.d'; os.makedirs(tmp,exist_ok=True)
def one(i):
    k=b[i][0]; v,s,x=sh[k]; n=f[i+1]-f[i]; z='1+0.07*%s/%d'%('n' if i%2 else f'({n}-n)',n); o=f'{tmp}/{i:02}.mp4'
    vf=(f"fps=30,crop='min(iw,ih*9/16)':ih:'max(0,min(iw-ow,iw*{x}-ow/2))':0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6,eq=contrast=1.06:saturation=1.1,"
        f"scale=w='2*trunc(540*({z}))':h='2*trunc(960*({z}))':eval=frame:flags=bicubic,crop=1080:1920,setsar=1,format=yuv420p")
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s),'-i',f'{D}/{v}.mp4','-vf',vf,'-frames:v',str(n),'-an','-c:v','libx264','-preset','veryfast','-crf','14','-bf','0',o],check=True)
    g=int(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_entries','stream=nb_read_frames','-of','csv=p=0',o]).decode().strip().strip(',')); assert g==n,(k,g,n)
with ThreadPoolExecutor(4) as e: list(e.map(one,range(len(b))))
open(tmp+'/l.txt','w').write(''.join(f"file '{i:02}.mp4'\n" for i in range(len(b))))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',tmp+'/l.txt','-c','copy',OUT],check=True); print('fond',N,'images')
