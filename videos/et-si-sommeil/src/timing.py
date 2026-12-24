"""Mots minutés (start/end relevés par Fish Audio) -> timing.js : repères de scènes + sous-titres."""
import json,re,pathlib
H=pathlib.Path(__file__).parent
RAW={
'en':"""What .08|if .24|you .32|stopped .4|sleeping .8|for 1.44|11 1.6|days 2.08 2.7;Day 3.36|1 3.52 3.95;Easy 4.32 4.85;Snacks 5.04|video 5.68|games 6|zero 6.56|regrets 6.96 7.6;But 8|after 8.08|24 8.32|hours 8.8|your 9.52|brain 9.68|performs 10|like 10.56|you're 10.72|drunk 10.8 11.45;And 11.68|you 11.84|haven't 11.92|had 12.16|a 12.3|single 12.36|drop 12.8 13.5;Day 14.08|2 14.24 14.7;Your 15.04|eyes 15.2|refuse 15.52|to 16.1|focus 16.16 16.8;Everything 17.04|turns 17.44|blurry 17.76 18.4;Day 18.88|3 19.04 19.6;Nausea 19.84 20.5;And 20.8|your 20.88|memory 20.96|starts 21.36|to 21.72|vanish 21.76 22.5;Why 22.8|did 22.96|you 23.12|even 23.2|open 23.44|the 23.76|fridge 23.84 24.6;Day 25.04|4 25.2 25.7;You 25.92|snap 26.08|at 26.56|everyone 26.72 27.4;Even 27.52|the 27.68|toaster 27.76 28.55;Without 28.8|sleep 29.04|your 29.68|brain's 29.84|alarm 30.16|center 30.56|can 30.88|react 31.04|60% 31.36|harder 32.16 32.75;Day 33.12|5 33.28 33.85;You 34.24|see 34.4|things 34.72|that 35.04|aren't 35.2|there 35.52 36;That 36.32|coat? 36.48 37;It 37.2|just 37.28|waved 37.6|at 38|you 38.08 38.45;Day 38.58|8 38.82 39.3;Your 39.54|brain 39.62|starts 39.94|to 40.3|cheat 40.34 40.95;It 41.14|shuts 41.22|down 41.54|for 41.78|a 41.92|few 41.95|seconds 42.18|with 42.66|your 42.82|eyes 42.9|wide 43.22|open 43.54 44.1;Day 44.5|11 44.66 45.2;You're 45.38|standing 45.46 46.15;You're 46.26|talking 46.34 47;But 47.22|nobody's 47.3|home 47.86 48.4;And 48.58|here's 48.74|the 48.98|crazy 49.06|part 49.54 50;This 50.18|really 50.42|happened 50.82 51.4;In 51.7|1964 51.86|Randy 53.14|Gardner 53.54|17 54.02|years 54.58|old 54.82 55.1;stayed 55.3|awake 55.54|for 55.86|264 55.94|hours 57.62 58.2;For 58.34|a 58.48|school 58.5|science 58.82|project 59.22 59.9;Then 60.26|he 60.34|finally 60.42|went 60.9|to 61.06|bed 61.14 61.55;and 61.62|slept 61.7|just 62.42|14 62.58|hours 63.14 63.7;But 63.94|decades 64.1|later 64.58|he 65.06|suddenly 65.22|couldn't 65.62|sleep 65.94|anymore 66.26 66.85;For 66.98|years 67.14 67.9;Today 68.18|Guinness 68.9|refuses 69.3|to 69.84|track 69.86|this 70.18|record 70.42 70.8;Too 70.98|dangerous 71.14 71.95;So 72.18|put 72.26|the 72.5|phone 72.58|down 72.9 73.25;and 73.3|go 73.46|to 73.7|bed 73.78 74.25;Because... 74.42 75.1""",
'de':"""Was .08|wäre 0.4|wenn 0.64|du 0.8|11 0.96|Tage 1.28|lang 1.6|nicht 1.76|schläfst 2 2.65;Tag 2.88|1 3.2 3.65;Easy 3.84 4.3;Snacks 4.48|Videospiele 5.04|null 5.84|Reue 6.16 6.65;Aber 7.04|nach 7.2|24 7.36|Stunden 8|arbeitet 8.48|dein 8.96|Gehirn 9.12|als 9.52|wärst 9.76|du 9.96|betrunken 10 10.7;Dabei 10.88|hattest 11.12|du 11.36|keinen 11.44|einzigen 11.92|Tropfen 12.32 12.9;Tag 13.36|2 13.6 14.1;Deine 14.4|Augen 14.56|stellen 14.88|nicht 15.2|mehr 15.36|scharf 15.44 15.9;Alles 16|verschwimmt 16.32 16.9;Tag 17.36|3 17.6 18.05;Dir 18.24|wird 18.32|übel 18.5 18.95;Und 19.12|dein 19.28|Gedächtnis 19.36|löst 19.92|sich 20.16|auf 20.32 20.75;Warum 20.96|hast 21.28|du 21.42|noch 21.44|mal 21.6|den 21.68|Kühlschrank 21.84|aufgemacht? 22.32 22.95;Tag 23.14|4 23.38 23.8;Du 24.1|schnauzt 24.18|jeden 24.58|an 24.98 25.35;Sogar 25.46|den 25.7|Toaster 25.86 26.5;Ohne 26.74|Schlaf 27.06|kann 27.38|die 27.54|Alarmzentrale 27.62|im 28.42|Gehirn 28.5|60% 28.82|stärker 29.7|reagieren 30.18 30.8;Tag 31.22|5 31.46 31.95;Du 32.5|siehst 32.58|Dinge 32.98|die 33.38|gar 33.46|nicht 33.7|da 33.86|sind 34.1 34.6;Der 35.06|Mantel 35.14|da? 35.46 35.8;Der 36.02|hat 36.18|dir 36.26|gerade 36.34|zugewinkt 36.66 37.6;Tag 37.94|8 38.26 38.7;Dein 38.9|Gehirn 39.06|fängt 39.38|an 39.62|zu 39.78|schummeln 39.86 40.4;Es 40.66|schaltet 40.74|sich 41.14|für 41.3|ein 41.38|paar 41.46|Sekunden 41.78|ab 42.18 42.5;mit 42.58|weit 42.82|offenen 43.14|Augen 43.54 44;Tag 44.34|11 44.66 45.05;Du 45.3|stehst 45.38 45.95;Du 46.1|redest 46.18 46.8;Aber 46.9|es 47.14|ist 47.22|keiner 47.38|mehr 47.7|zu 47.86|Hause 48.02 48.5;Und 48.66|jetzt 48.82|das 49.14|Verrückte 49.22 49.85;Das 49.94|ist 50.1|wirklich 50.34|passiert 50.82 51.4;1964 51.7|blieb 53.38|Randy 53.62|Gardner 54.02|17 54.58|Jahre 55.06|alt 55.38 55.7;264 55.86|Stunden 57.38|lang 57.78|wach 58.02 58.4;Für 58.58|ein 58.74|Schulprojekt 58.82 59.7;Dann 60.02|ging 60.26|er 60.42|endlich 60.58|ins 60.9|Bett 61.06 61.4;und 61.46|schlief 61.62|nur 62.18|14 62.34|Stunden 62.74 63.3;Aber 63.62|Jahrzehnte 63.78|später 64.42|konnte 65.06|er 65.3|plötzlich 65.38|nicht 65.86|mehr 66.1|schlafen 66.18 66.75;Jahrelang 66.9 67.8;Heute 68.18|erkennt 68.42|Guinness 68.82|diesen 69.06|Rekord 69.3|nicht 69.7|mehr 69.94|an 70.1 70.4;Zu 70.5|gefährlich 70.74 71.45;Also 71.78|leg 72.02|das 72.18|Handy 72.34|weg 72.66 72.95;und 72.98|geh 73.14|ins 73.3|Bett 73.46 73.85;Denn... 74.02 74.4"""}
# phrase (index) -> repère ; les deux langues ont le même découpage sauf mention
N={'en':"hook d1 easy snacks drunk nodrop d2 eyes blurry d3 nausea memory fridge d4 snap toaster alarm d5 see coat wave d8 cheat off d11 stand talk nobody crazy real randy hours school bed slept decades years guin danger phone gobed because".split()}
N['de']=N['en'][:24]+['wide']+N['en'][24:]
# CTA enregistré à part, inséré dans le silence avant « So put the phone down » : (coupe, durée insérée)
CUT={'en':(72.02,4.6),'de':(71.5,5.5)}
CTA={'en':"What .08|should .24|Iffy .48|survive .64|next? 1.04 1.6;Tell 1.84|me 2|in 2.14|the 2.18|comments 2.24 2.8;and 2.82|follow 2.88|so 3.36|you 3.44|don't 3.52|miss 3.76|it 3.92 4.3",
'de':"Was .08|soll .32|Iffy .48|als .72|Nächstes .88|überleben? 1.28 1.9;Schreib's 2.08|in 2.4|die 2.48|Kommentare 2.56 3.25;und 3.36|folg 3.52|mir 3.84|damit 4|du 4.24|es 4.32|nicht 4.48|verpasst 4.64 5.3"}
out={}
for l,r in RAW.items():
    ph=[]
    for s in r.split(';'):
        w=[x.split(' ') for x in s.strip().split('|')];end=float(w[-1][2])
        ws=[[a[0],float(a[1]),float(w[i+1][1]) if i+1<len(w) else end] for i,a in enumerate(w)];ph.append(ws)
    cut,ins=CUT[l]
    ph=[[[w,a+ins,b+ins] if a>cut else [w,a,b] for w,a,b in p] for p in ph]
    cta=[]
    for q in CTA[l].split(';'):
        w=[x.split(' ') for x in q.split('|')];end=float(w[-1][2])
        cta.append([[a[0],cut+float(a[1]),cut+(float(w[i+1][1]) if i+1<len(w) else end)] for i,a in enumerate(w)])
    k=N[l].index('phone')
    if 'cta' not in N[l]:N[l][k:k]=['cta','comment','follow']
    ph[k:k]=cta
    assert len(ph)==len(N[l]),(l,len(ph),len(N[l]))
    caps=[]
    for p in ph:
        cur=[]
        for w in p:
            if cur and (len(' '.join(x[0] for x in cur)+' '+w[0])>15 or len(cur)>=3):caps.append(cur);cur=[]
            cur.append(w)
        caps.append(cur)
    out[l]={'b':{k:p[0][1] for k,p in zip(N[l],ph)},'caps':caps,'dur':round({'en':75.1,'de':74.45}[l]+ins,2),'cut':cut,'ins':ins}
    out[l]['b']['hook']=0
(H/'timing.js').write_text('const TIMING='+json.dumps(out,ensure_ascii=False)+';if(typeof module!=="undefined")module.exports=TIMING;')
