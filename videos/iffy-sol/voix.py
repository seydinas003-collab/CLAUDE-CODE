# Assemble audio/<lang>/voix.mp3 + minutages Fish -> audio/<lang>/voix.wav, mots.json, temps.json (debut de chaque groupe)
import json,re,subprocess,sys
for l in('en','fr','de'):
    seg=json.load(open(f'audio/{l}/segments.json'));txt=open(f'script-{l}.txt',encoding='utf8').read()
    i=0;mots=[];temps=[]
    for g in txt.replace('\n',' ').split('|')[1:]:
        first=True
        for w in g.split():
            n=len(re.findall(r"[\w'’]+",w))
            if n==0:mots[-1][0]+=('' if w in('.',',') else '\u00a0')+w;continue
            p=[s['text'] for s in seg[i:i+n]];assert ''.join(p).lower()==re.sub(r"[^\w'’]",'',w).lower(),(l,w,p)
            mots.append([w,round(seg[i]['start'],3),round(seg[i+n-1]['end'],3)])
            if first:temps.append(max(.04,mots[-1][1]));first=False
            i+=n
    assert i==len(seg),(l,i,len(seg))
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/{l}/voix.mp3']))
    json.dump(mots,open(f'audio/{l}/mots.json','w'),ensure_ascii=False);json.dump(temps+[mots[-1][2]],open(f'audio/{l}/temps.json','w'))
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'audio/{l}/voix.mp3','-ac','1','-ar','48000',f'audio/{l}/voix.wav'],check=True)
    print(l,len(mots),len(temps),round(d,2),temps)
