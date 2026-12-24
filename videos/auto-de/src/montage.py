"""Schnitt: python3 montage.py <n> <arbeitsordner> <ausgabe.mp4>
schnitt.json[n] = {"dauer":s,"clips":[{"src","in","bis","tempo","x","zoom","push","flash"}],"sfx":[[datei,zeit,dB]]}
"bis" = Schnittzeit im fertigen Video. Clips liegen in <arbeitsordner>/clips."""
import sys,json,subprocess as sp,pathlib,re
from concurrent.futures import ThreadPoolExecutor
H=pathlib.Path(__file__).parent;n,W,OUT=sys.argv[1],pathlib.Path(sys.argv[2]),sys.argv[3]
E=json.loads((H/'schnitt.json').read_text())[n];tmp=W/f'seg{n}';tmp.mkdir(exist_ok=True);FPS=30;MARKE='@psklartext'
GRADE="eq=contrast=1.14:saturation=.82:brightness=-.01:gamma=1.0,colorbalance=rs=-.05:bs=.07:rh=.06:bh=-.05"
cuts=[0]+[round(c['bis']*FPS) for c in E['clips']]
def seg(i):
    c=E['clips'][i];N=cuts[i+1]-cuts[i];sp_=c.get('tempo',1);z=c.get('zoom',1);p=c.get('push',.07);x=c.get('x',.5);y=c.get('y',.5)
    zz=f"{z}+{p}*on/{N}" if p>=0 else f"{z-p}+{p}*on/{N}"
    vf=(f"setpts=(PTS-STARTPTS)/{sp_},fps={FPS},"+c.get('vor','')+f"crop='min(iw,ih*9/16)':'min(ih,iw*16/9)':'(iw-ow)*{x}':'(ih-oh)*{y}',scale=1440:2560:flags=lanczos,"
        f"zoompan=z='{zz}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps={FPS},{c.get('grade',GRADE)},unsharp=5:5:.5,vignette=PI/5.6")
    if c.get('flash'):vf+=",fade=t=in:st=0:d=0.16:color=white"
    if i==len(E['clips'])-1:vf+=f",fade=t=out:st={N/FPS-.35}:d=0.35"
    f=tmp/f'{i:02}.mp4';mark=tmp/f'{i:02}.txt';src=W/'clips'/c['src'];sig=f"{src.stat().st_size}|{c['in']}|{N}|{vf}"
    if f.exists() and mark.exists() and mark.read_text()==sig:return
    sp.run(['ffmpeg','-v','error','-y','-ss',str(c['in']),'-t',str(N/FPS*sp_+1),'-i',str(W/'clips'/c['src']),'-an','-vf',vf+',format=yuv420p,setsar=1','-frames:v',str(N),'-c:v','libx264','-preset','veryfast','-crf','14',str(tmp/f'{i:02}.mp4')],check=True)
    got=int(sp.check_output(['ffprobe','-v','error','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',str(tmp/f'{i:02}.mp4')]).decode().strip().strip(','))
    if got!=N:print('ZU KURZ',i,c['src'],got,N)
    else:mark.write_text(sig)
with ThreadPoolExecutor(4) as ex:list(ex.map(seg,range(len(E['clips']))))
(tmp/'l.txt').write_text(''.join(f"file '{i:02}.mp4'\n" for i in range(len(E['clips']))))
# Untertitel: Wortgruppen, Schlüsselwörter farbig
ts=lambda t:f"{int(t//3600)}:{int(t%3600//60):02}:{t%60:05.2f}"
KEY={k.lower() for k in E['key']};ERS=E.get('ersetzen',{})
ev=[]
for a,b,s in json.loads((W/'vo'/f'v{n}.json').read_text()):
    for k,v in ERS.items():s=s.replace(k,v)
    w=s.split(' ');g=[];cur=[]
    for q in w:
        if cur and len(' '.join(cur+[q]))>15:g.append(cur);cur=[]
        cur.append(q)
    g.append(cur);tot=sum(len(' '.join(q))+2 for q in g);t=a
    for i,q in enumerate(g):
        d=(b-a)*(len(' '.join(q))+2)/tot;hit=any(re.sub(r'\W','',z.lower()) in KEY for z in q);txt=' '.join(q).upper();fs=min(190 if hit else 160,int(1600/max(6,len(txt))))
        col=r'\c&H3DC2FF&' if hit else r'\c&HFFFFFF&'
        ev.append(f"Dialogue: 0,{ts(t)},{ts(t+d+(.12 if i==len(g)-1 else 0))},K,,0,0,0,,{{\\pos(504,{430 if E.get('oben',[99,99])[0]<=t<E.get('oben',[99,99])[1] else 1090})\\fs{fs}{col}\\fscx82\\fscy82\\t(0,90,\\fscx104\\fscy104)\\t(90,160,\\fscx100\\fscy100)}}{txt}");t+=d
ev.append(f"Dialogue: 2,{ts(0)},{ts(cuts[-1]/FPS)},K,,0,0,0,,{{\\pos(504,1228)\\fs50\\fsp1\\bord2\\shad1\\alpha&H60&}}{MARKE}")
for a,b,o,m in E.get('titel',[]):
    ev.append(f"Dialogue: 1,{ts(a)},{ts(b)},K,,0,0,0,,{{\\pos(504,860)\\fs92\\c&H3DC2FF&\\fsp14\\fad(120,160)}}{o}")
    ev.append(f"Dialogue: 1,{ts(a+.18)},{ts(b)},K,,0,0,0,,{{\\pos(504,1000)\\fs{min(230,int(1650/len(m)))}\\fad(60,160)\\fscx135\\fscy135\\t(0,180,\\fscx100\\fscy100)\\t(180,3400,\\fscx106\\fscy106)}}{m}")
(tmp/'u.ass').write_text("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: K,Inter,104,&H00FFFFFF,&H00FFFFFF,&H00101010,&H90000000,-1,0,0,0,100,100,-2,0,1,5,3,5,0,0,0,1\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+'\n'.join(ev))
D=cuts[-1]/FPS;ins=['-f','concat','-safe','0','-i',str(tmp/'l.txt'),'-i',str(W/'vo'/f'v{n}.wav'),'-i',str(W/'snd'/E.get('musik','musik.wav'))]
fc=f"[0:v]ass={tmp/'u.ass'}:fontsdir={H/'fonts'},noise=alls=3:allf=t[v];[1:a]aresample=44100,highpass=f=80,equalizer=f=160:t=q:w=1:g=1.5,equalizer=f=3500:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=4:attack=4:release=90:makeup=2,apad,atrim=0:{D},aformat=channel_layouts=stereo,asplit[vo][sc];[2:a]atrim={E.get('musik_ab',0)}:{E.get('musik_ab',0)+D},asetpts=PTS-STARTPTS,volume=-11dB[m0];"
lab='[m0]';k=3
for f,t,db in E['sfx']:
    ins+=['-i',str(W/'snd'/f)];ms=int(t*1000);fc+=f"[{k}:a]volume={db}dB,adelay={ms}|{ms}[s{k}];";lab+=f'[s{k}]';k+=1
fc+=f"{lab}amix=inputs={k-2}:normalize=0:duration=first[bg];[bg][sc]sidechaincompress=threshold=.04:ratio=5:attack=8:release=220[bd];[bd][vo]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=8,aresample=44100,afade=t=out:st={D-.4}:d=0.4[a]"
sp.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart',OUT],check=True)
