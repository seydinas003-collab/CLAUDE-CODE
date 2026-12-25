"""Mots minutés (relevés Fish Audio) -> timing.js. Une phrase par ligne : repère: mot@début[#repère] ... =fin"""
import json,pathlib
S={'fr':"""hook: Et@0 si@.16 tu@.4 tombais@.48 dans@.8 un@1.04 trou@1.12 qui@1.36 traverse@1.52 toute@2 la@2.24 Terre_?@2.32 =2.9
s10: 10@3.12 secondes@3.36 =4.05
air: Sans@4.16 air@4.56 pour@4.64 te@4.8 freiner@4.88 =5.4
files: tu@5.44 files@5.6 déjà@5.76 à@6.1 350@6.16#v350 km/h_!@7.28 =8.2
s60: 1@8.48 minute@8.64 =9.3
kola: Tu@9.44 viens@9.6 de@9.76 dépasser@9.84 le@10.24 trou@10.4 le@10.56 plus@10.64 profond@10.8 jamais@11.36 creusé@11.76 par@12.08 l'homme@12.24 =12.8
s5: 5@13.04 minutes@13.44 =14
mant: Tu@14.16 fonces@14.24 dans@14.64 le@14.72 manteau@14.8 =15.35
roche: Autour@15.52 de@15.76 toi@15.84 la@16.24 roche@16.4 est@16.72 à@16.8 1500@16.88#temp degrés@17.68 =18.3
centre: 21@18.56 minutes@19.28 =19.8
core: Le@19.92 centre@20.08 de@20.56 la@20.64 Terre@20.72 =21.35
chaud: Il@21.58 fait@21.66 5000@21.82#deg5 degrés@22.54 =23.02
zero: et@23.1 ici@23.18 la@23.82 gravité@23.9 tombe@24.38 à@24.62 zéro@24.7#nul =25.5
sauf: Sauf@25.82 que@26.14 toi@26.22 tu@26.78 ne@26.86 t'arrêtes@26.94 pas_!@27.34 =27.8
vite: Tu@27.9 passes@28.06 à@28.3 28_000@28.38#v28 km/h_!@29.34 =30.4
monte: Alors@30.54 tu@30.78 remontes@30.86 de@31.26 l'autre@31.34 côté@31.66 de@32.18 plus@32.3 en@32.78 plus@32.86 lentement@33.02 =33.8
s42: 42@34.06 minutes@34.54 =35.15
tete: Ta@35.34 tête@35.42 sort@35.66 enfin@36.06 du@36.38 trou@36.46 à@36.94 l'autre@37.02 bout@37.5 du@37.66 monde@37.74 =38.3
main: Tu@38.46 tends@38.62 la@38.86 main@38.94 vers@39.1 le@39.18 bord...@39.34 =40.05
rate: Raté_!@40.22 =40.95
retombe: Et@41.02 tu@41.1 retombes@41.26 =41.85
enc1: Encore@41.98 =42.6
enc2: Et@42.7 encore@42.86 =43.45
touj: Pour@43.58 toujours@43.74 =44.45
cta: Alors@44.7 abonne-toi@45.02#sub avant@45.5 le@45.66 prochain@45.74 passage@46.06 =46.65
loop: et@46.78 demande-toi...@46.86 =47.5""",
'en':"""hook: What@0 if@.24 you@.32 fell@.4 into@.72 a@.88 hole@.96 that@1.28 goes@1.44 all@1.68 the@1.92 way@2 through@2.16 the@2.4 Earth?@2.56 =3.1
s10: 10@3.52 seconds@3.68 =4.35
air: With@4.48 no@4.64 air@4.88 to@5.1 slow@5.12 you@5.36 down@5.52 =6
files: you're@6.08 already@6.24 going@6.56 220@6.88#v350 mph!@7.92 =8.9
s60: 1@9.36 minute@9.6 =10.1
kola: You@10.32 just@10.48 passed@10.72 the@11.04 deepest@11.2 hole@11.52 humans@11.84 ever@12.32 dug@12.56 =13.1
s5: 5@13.44 minutes@13.84 =14.35
mant: You're@14.48 flying@14.64 through@15.04 the@15.18 mantle@15.22 =15.9
roche: The@16.08 rock@16.16 around@16.48 you@16.72 is@16.8 1500@16.96#temp degrees@17.84 Celsius@18.24 =19.05
centre: 21@19.52 minutes@20 =20.6
core: The@20.72 center@20.8 of@21.28 the@21.36 Earth@21.52 =21.95
chaud: It's@22.19 5000@22.43#deg5 degrees@23.23 =23.9
zero: and@24.03 here@24.11 gravity@24.75 drops@25.15 to@25.55 zero@25.63#nul =26.45
sauf: But@26.83 you@26.99 don't@27.07 stop!@27.31 =27.95
vite: You@28.11 hit@28.27 17,000@28.43#v28 mph!@29.55 =30.5
monte: So@30.67 you@30.75 shoot@30.83 up@31.15 the@31.31 other@31.39 side@31.55 slower@32.03 and@32.59 slower@32.75 =33.5
s42: 42@33.79 minutes@34.27 =34.95
tete: Your@35.07 head@35.15 finally@35.55 pops@35.87 out@36.27 on@36.67 the@36.83 other@36.91 side@37.15 of@37.39 the@37.47 world@37.55 =38.2
main: You@38.35 reach@38.51 for@38.83 the@38.91 edge...@39.07 =39.7
rate: Missed!@39.95 =40.7
retombe: And@40.83 you@40.91 fall@40.99 again@41.31 =41.85
enc1: And@42.03 again@42.19 =42.8
enc2: And@42.91 again@43.07 =43.7
touj: Forever@43.79 =44.6
cta: So@44.83 subscribe@44.91#sub before@45.47 the@45.71 next@45.79 pass@46.03 =46.5
loop: and@46.59 ask@46.75 yourself...@46.99 =47.55""",
'de':"""hook: Was@0 wäre,@.4 wenn@.64 du@.8 in@.88 ein@.96 Loch@1.12 fällst,@1.44 das@2 durch@2.16 die@2.32 ganze@2.48 Erde@2.8 geht?@3.12 =3.65
s10: 10@4 Sekunden@4.24 =4.9
air: Ohne@5.12 Luft,@5.36 die@5.68 dich@5.76 bremst,@5.92 =6.3
files: bist@6.4 du@6.56 schon@6.64 350@6.88#v350 km/h@7.84 schnell!@8.8 =9.3
s60: 1@9.6 Minute@9.92 =10.5
kola: Du@10.72 bist@10.8 gerade@11.04 am@11.28 tiefsten@11.44 Loch@11.92 vorbei,@12.08 das@12.4 Menschen@12.64 je@12.96 gebohrt@13.2 haben@13.6 =14.05
s5: 5@14.32 Minuten@14.72 =15.3
mant: Du@15.44 rast@15.52 durch@15.92 den@16.08 Erdmantel@16.24 =16.95
roche: Das@17.04 Gestein@17.2 um@17.6 dich@17.68 herum@17.84 ist@18.08 1500@18.4#temp Grad@19.28 heiß@19.52 =20
centre: 21@20.4 Minuten@21.04 =21.6
core: Der@21.76 Mittelpunkt@21.92 der@22.48 Erde@22.64 =23.15
chaud: 5000@23.51#deg5 Grad@24.23 =24.75
zero: und@24.87 hier@24.95 fällt@25.19 die@25.43 Schwerkraft@25.51 auf@26.15 null@26.31#nul =26.85
sauf: Aber@27.35 du@27.51 bleibst@27.59 nicht@27.91 stehen!@28.07 =28.6
vite: Du@28.71 erreichst@28.87 28.000@29.27#v28 km/h!@30.47 =31.65
monte: Also@31.99 fliegst@32.23 du@32.5 auf@32.55 der@32.71 anderen@32.87 Seite@33.19 hoch,@33.51 immer@33.99 langsamer@34.23 =34.95
s42: 42@35.27 Minuten@36.07 =36.65
tete: Dein@36.87 Kopf@37.03 kommt@37.35 endlich@37.59 raus,@37.99 am@38.47 anderen@38.63 Ende@39.03 der@39.27 Welt@39.43 =39.95
main: Du@40.15 greifst@40.31 nach@40.63 dem@40.79 Rand...@40.95 =41.6
rate: Daneben!@41.99 =42.6
retombe: Und@42.79 du@42.95 fällst@43.03 wieder@43.35 =43.85
enc1: Nochmal@44.07 =44.65
enc2: Und@44.71 nochmal@44.95 =45.55
touj: Für@45.67 immer@45.91 =46.4
cta: Also@46.71 abonniere@47.03#sub vor@47.43 der@47.59 nächsten@47.67 Runde@47.99 =48.4
loop: und@48.47 frag@48.55 dich...@48.87 =49.25"""}
DUR={'fr':47.5,'en':47.6,'de':49.3};out={}
for lang,txt in S.items():
    b={};caps=[]
    for l in txt.splitlines():
        k,r=l.split(': ',1);*w,e=r.split(' ');cur=[];q=[]
        for x in w:
            m,_,z=x.rpartition('@');z,_,key=z.partition('#');q.append((m.replace('_',' '),float(z)))
            if key:b[key]=float(z)
        b[k]=q[0][1];st=[a for _,a in q]+[float(e[1:])];assert st==sorted(st),(lang,k)
        for i,(x,_) in enumerate(q):
            if cur and (len(' '.join(c[0] for c in cur)+' '+x)>15 or len(cur)>=3):caps.append(cur);cur=[]
            cur.append([x,st[i],st[i+1]])
        caps.append(cur)
    out[lang]={'b':b,'caps':caps,'dur':DUR[lang]}
(pathlib.Path(__file__).parent/'timing.js').write_text('const TIMING='+json.dumps(out,ensure_ascii=False)+';')
