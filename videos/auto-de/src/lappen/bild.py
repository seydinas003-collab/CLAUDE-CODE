"""Reale Aufnahmen schneiden: python3 bild.py <clips-Ordner> -> bild.mp4
schnitt.json: [quelle, ab Sekunde, Schnittende im Video, Bildmitte x, Tempo]"""
import sys,json,subprocess as sp,os
from concurrent.futures import ThreadPoolExecutor
C=sys.argv[1];S=json.load(open('schnitt.json'));F=30;c=[0]+[round(s[2]*F) for s in S];os.makedirs('seg',exist_ok=True)
G={'mg':'eq=contrast=1.1:saturation=.95','fos':'eq=contrast=1.12:saturation=1.05:gamma=.95','aston':'eq=contrast=1.12:saturation=1.05','night':'eq=contrast=1.1:brightness=.03:saturation=1.2'}
def seg(i):
    q,a,_,x,v=S[i];n=c[i+1]-c[i];p=.09;z=f"1.02+{p}*on/{n}" if i%2==0 else f"1.02+{p}-{p}*on/{n}";o=f'seg/{i:02}.mp4'
    vf=f"setpts=(PTS-STARTPTS)/{v},"+(f"minterpolate=fps={F}:mi_mode=blend" if v<.75 else f"fps={F}")+f",crop=ih*9/16:ih:(iw-ow)*{x}:0,scale=1440:2560:flags=lanczos,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps={F},{G[q]},unsharp=5:5:.5,vignette=PI/6,format=yuv420p,setsar=1"
    sp.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(n/F*v+1),'-i',f'{C}/{q}.webm','-an','-vf',vf,'-frames:v',str(n),'-c:v','libx264','-preset','veryfast','-crf','13','-threads','2',o],check=True)
    g=int(sp.check_output(['ffprobe','-v','error','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',o]).decode().strip().strip(','));g!=n and print('ZU KURZ',i,q,g,n)
with ThreadPoolExecutor(4) as e:list(e.map(seg,range(len(S))))
open('seg/l.txt','w').write(''.join(f"file '{i:02}.mp4'\n" for i in range(len(S))))
sp.run('ffmpeg -v error -y -f concat -safe 0 -i seg/l.txt -c copy bild.mp4',shell=True,check=True)
